"""What the herd loses to disease, in quantities taken from the farm's own records.

The server returns kilograms and heads only; the page turns them into tenge with prices the manager can
change (milk price, a replacement heifer, cull cows sold for meat). Only what the records show is counted:

* milk poured away — every treatment carries its milk-withdrawal days; the cow's yield is her nearest
  control milking (up to 45 days before the treatment or 10 after). Cows with no milking near the
  treatment (heifers, dry cows) lose no saleable milk and are not counted;
* cows culled for udder, leg or fertility problems (the reason written in the disposal act) — each has to
  be replaced by a heifer, minus what her carcass brings (live weight is in the act);
* repeat mastitis in the same quarter — the milk poured away on the second and later cases, part of the
  first item, shown separately because it is the loss a decision (treat again or cull) can stop.

Yield lost to the disease itself is NOT counted: milkings are monthly and cannot separate it from the
lactation curve."""

from __future__ import annotations

import bisect
from collections import defaultdict
from datetime import date, timedelta

from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import models as m
from ..domain.body import SITES, site_of
from .common import as_of, group_name

CULL_GROUPS: dict[str, tuple[str, tuple[str, ...]]] = {
    "udder": ("Вымя", ("мастит, атрофия четверти", "хронический мастит")),
    "legs": ("Ноги и копыта", ("болезни конечностей", "хромота")),
    "repro": ("Не стельная", ("яловость, повторные неудачные осеменения", "бесплодие", "яловость",
                              "гинекологические заболевания")),
}
CAT_LABEL = {"mastitis": "мастит", "hoof": "копыта", "metabolic": "обмен веществ", "reproductive": "матка, послед"}
KG_PER_L = 1.03  # milk density


def _periods(today: date, first_year: int) -> list[dict]:
    out = [{"key": "12m", "label": "Последние 12 месяцев", "from": today - timedelta(days=365), "to": today}]
    for y in range(today.year, first_year - 1, -1):
        out.append({"key": str(y), "label": f"{y}" + (f" (по {today:%d.%m})" if y == today.year else ""),
                    "from": date(y, 1, 1), "to": min(date(y, 12, 31), today)})
    return out


def losses(s: Session) -> dict:
    today = as_of(s)
    # control milkings per cow, sorted by date
    tests: dict[int, list[tuple[date, float]]] = defaultdict(list)
    for aid, d, kg in s.execute(select(m.MilkTest.animal_id, m.MilkTest.date, m.MilkTest.milk_kg)
                                .where(m.MilkTest.animal_id.is_not(None), m.MilkTest.milk_kg > 0,
                                       m.MilkTest.suspicious.is_(False))):
        tests[aid].append((d, kg))
    for v in tests.values():
        v.sort()

    def yield_near(aid: int, d: date) -> float | None:
        v = tests.get(aid)
        if not v:
            return None
        i = bisect.bisect_right(v, (d, float("inf")))
        before = v[i - 1] if i else None
        after = v[i] if i < len(v) else None
        if before and (d - before[0]).days <= 45:
            return before[1]
        if after and (after[0] - d).days <= 10:
            return after[1]
        return None

    who: dict[int, dict] = {}
    for aid, inv, name, g, st in s.execute(select(m.Animal.id, m.Animal.inv_no, m.Animal.name, m.Animal.group_code,
                                                  m.Animal.status)):
        who[aid] = {"id": aid, "inv_no": inv, "name": name, "group": group_name(g), "status": st}

    # treatments → kg poured away; the n-th case in one udder quarter
    seen_quarter: dict[tuple[int, str], int] = defaultdict(int)
    poured: list[dict] = []
    rows = s.execute(select(m.Treatment.animal_id, m.Treatment.date, m.Treatment.diagnosis_category,
                            m.Treatment.diagnosis_detail, m.Treatment.milk_withdrawal_days)
                     .where(m.Treatment.animal_id.is_not(None)).order_by(m.Treatment.date))
    for aid, d, cat, det, wd in rows:
        site = site_of(cat, det)
        nth = 0
        if site.startswith("udder_"):
            seen_quarter[(aid, site)] += 1
            nth = seen_quarter[(aid, site)]
        y = yield_near(aid, d) if wd else None
        poured.append({"aid": aid, "date": d, "cat": cat, "days": wd or 0, "kg": round(y * wd, 1) if y else 0.0,
                       "counted": bool(y), "repeat": nth >= 2})

    culls = []
    for aid, d, reason, w in s.execute(select(m.Disposal.animal_id, m.Disposal.date, m.Disposal.reason,
                                              m.Disposal.live_weight_kg).where(m.Disposal.kind != "death")):
        for key, (_, reasons) in CULL_GROUPS.items():
            if reason in reasons:
                culls.append({"aid": aid, "date": d, "reason": reason, "group": key, "weight": w})

    first = min([p["date"].year for p in poured] + [c["date"].year for c in culls] or [today.year])
    periods = []
    for p in _periods(today, first):
        lo, hi = p["from"], p["to"]
        tr = [x for x in poured if lo <= x["date"] <= hi]
        cu = [x for x in culls if lo <= x["date"] <= hi]
        by_cat: dict[str, float] = defaultdict(float)
        per_cow: dict[int, float] = defaultdict(float)
        for x in tr:
            by_cat[x["cat"]] += x["kg"]
            per_cow[x["aid"]] += x["kg"]
        groups = {}
        for key, (label, _) in CULL_GROUPS.items():
            g = [x for x in cu if x["group"] == key]
            weights = [x["weight"] for x in g if x["weight"]]
            avg = sum(weights) / len(weights) if weights else 570.0
            groups[key] = {"label": label, "heads": len(g),
                           "weight_kg": round(sum(x["weight"] or avg for x in g))}
        top = sorted(per_cow.items(), key=lambda kv: -kv[1])[:12]
        periods.append({
            "key": p["key"], "label": p["label"], "from": lo, "to": hi,
            "milk": {"kg": round(sum(x["kg"] for x in tr)), "days": sum(x["days"] for x in tr if x["counted"]),
                     "cases": sum(1 for x in tr if x["days"]), "counted": sum(1 for x in tr if x["counted"]),
                     "by_cat": [{"cat": c, "label": CAT_LABEL.get(c, c), "kg": round(v)}
                                for c, v in sorted(by_cat.items(), key=lambda kv: -kv[1]) if v],
                     "top": [{**who[a], "kg": round(kg)} for a, kg in top if kg]},
            "repeat": {"kg": round(sum(x["kg"] for x in tr if x["repeat"])),
                       "cases": sum(1 for x in tr if x["repeat"])},
            "culls": groups,
            "cull_list": [{**who.get(x["aid"], {"id": x["aid"]}), "date": x["date"], "reason": x["reason"],
                           "group": x["group"], "weight": x["weight"]}
                          for x in sorted(cu, key=lambda x: x["date"], reverse=True)],
        })

    # cows in the herd now with 2+ mastitis cases in one quarter: the "treat again or cull" list
    repeats = sorted(({**who[aid], "site": code, "label": SITES[code]["short"], "count": n}
                      for (aid, code), n in seen_quarter.items() if n >= 2 and who[aid]["status"] == "active"),
                     key=lambda x: -x["count"])
    return {"as_of": today, "periods": periods, "repeat_cows": repeats}

"""Medical record on the animal's body: where each treated condition sits.

Found in the farm's own vet journal: hoof cases never say which leg, and mastitis repeats in the same
quarter until the quarter is lost (cows culled for «мастит, атрофия четверти»). Every treatment is put
on a body site; new entries can name the exact quarter or leg, which the journal never had.
Positions are fractions of the model's box: x across (+x = the cow's left side), y up, z tail → head.
"""
from __future__ import annotations

from collections import defaultdict

SITES: dict[str, dict] = {
    "udder_fl": {"label": "Вымя: передняя левая четверть", "short": "ПЛ четверть", "pos": (0.58, 0.30, 0.31), "group": "udder"},
    "udder_fr": {"label": "Вымя: передняя правая четверть", "short": "ПП четверть", "pos": (0.42, 0.30, 0.31), "group": "udder"},
    "udder_rl": {"label": "Вымя: задняя левая четверть", "short": "ЗЛ четверть", "pos": (0.58, 0.31, 0.22), "group": "udder"},
    "udder_rr": {"label": "Вымя: задняя правая четверть", "short": "ЗП четверть", "pos": (0.42, 0.31, 0.22), "group": "udder"},
    "udder": {"label": "Вымя: четверть не записана", "short": "вымя, четверть?", "pos": (0.5, 0.27, 0.265), "group": "udder"},
    "hoof_fl": {"label": "Копыто: передняя левая", "short": "ПЛ нога", "pos": (0.62, 0.04, 0.74), "group": "hoof"},
    "hoof_fr": {"label": "Копыто: передняя правая", "short": "ПП нога", "pos": (0.38, 0.04, 0.74), "group": "hoof"},
    "hoof_rl": {"label": "Копыто: задняя левая", "short": "ЗЛ нога", "pos": (0.62, 0.04, 0.17), "group": "hoof"},
    "hoof_rr": {"label": "Копыто: задняя правая", "short": "ЗП нога", "pos": (0.38, 0.04, 0.17), "group": "hoof"},
    "hoof": {"label": "Копыта: нога не записана", "short": "нога?", "pos": (0.5, 0.06, 0.46), "group": "hoof"},
    "uterus": {"label": "Матка, послед, стельность", "short": "матка", "pos": (0.5, 0.62, 0.14), "group": "repro"},
    "metabolic": {"label": "Обмен веществ (кетоз, кальций)", "short": "обмен", "pos": (0.5, 0.55, 0.45), "group": "metabolic"},
    "other": {"label": "Другое", "short": "другое", "pos": (0.5, 0.75, 0.5), "group": "other"},
}

QUARTERS = {"передняя левая": "udder_fl", "передняя правая": "udder_fr", "задняя левая": "udder_rl", "задняя правая": "udder_rr"}
LEGS = {"передняя левая": "hoof_fl", "передняя правая": "hoof_fr", "задняя левая": "hoof_rl", "задняя правая": "hoof_rr"}
SIDE_OF = {v: k for k, v in {**QUARTERS, **LEGS}.items()}


def site_of(category: str | None, detail: str | None) -> str:
    d = (detail or "").lower()
    if category == "mastitis":
        return next((code for side, code in QUARTERS.items() if side in d), "udder")
    if category == "hoof":
        return next((code for side, code in LEGS.items() if side in d), "hoof")
    if category == "reproductive":
        return "uterus"
    if category == "metabolic":
        return "metabolic"
    return "other"


def detail_for(site: str) -> str | None:
    """What goes into diagnosis_detail when the vet taps a quarter or a leg."""
    side = SIDE_OF.get(site)
    if not side:
        return None
    return f"четверть: {side}" if site.startswith("udder") else f"нога: {side}"


def body_map(treatments: list[dict], active: bool = True) -> dict:
    """Treatments of one animal grouped by body site, with warnings worth acting on."""
    by: dict[str, list] = defaultdict(list)
    for t in treatments:
        by[site_of(t.get("category"), t.get("detail"))].append(t)
    sites = []
    for code, items in by.items():
        items = sorted(items, key=lambda t: str(t["date"]), reverse=True)
        sites.append({"code": code, **{k: SITES[code][k] for k in ("label", "short", "pos", "group")},
                      "count": len(items), "last": items[0]["date"],
                      "items": [{"date": t["date"], "diagnosis": t["diagnosis"], "drug": t.get("drug"),
                                 "vet": t.get("vet")} for t in items]})
    sites.sort(key=lambda x: (-x["count"], x["code"]))
    warnings = []
    for s in sites:
        if s["group"] == "udder" and s["code"] != "udder" and s["count"] >= 2:
            warnings.append({"site": s["code"], "level": "critical",
                             "text": f"Мастит {s['count']} раза в одной четверти ({s['short']}) — риск атрофии четверти. "
                                     f"Из-за атрофии четверти на комплексе уже выбыло 54 коровы."})
        if s["code"] == "hoof":
            warnings.append({"site": "hoof", "level": "info",
                             "text": f"Копыта: {s['count']} лечений без указания ноги — нельзя понять, повторяется ли одна и та же нога."})
    return {"sites": sites, "warnings": warnings, "total": len(treatments)}

"""Demo snapshot with a working journal.

Copies the database, makes a handful of entries through the real API as the demo users would
(treatments, transfers, a leukosis test, checked data questions), then exports the static demo
from that copy. The real database is not touched. Entries are marked «(демо)» in the author name.

    cd backend && PYTHONPATH=. python3 -m scripts.demo_snapshot ../frontend/dist-static/api
"""
from __future__ import annotations

import os
import shutil
import sqlite3
import sys
import tempfile
from pathlib import Path
from urllib.parse import quote

SRC = Path(__file__).resolve().parents[2] / "data" / "boviid.db"


def main(out: Path) -> None:
    tmp = Path(tempfile.mkdtemp()) / "boviid.db"
    shutil.copy(SRC, tmp)
    os.environ["DATABASE_URL"] = f"sqlite:///{tmp.as_posix()}"
    from fastapi.testclient import TestClient
    from app.main import app
    from scripts import export_static

    c = TestClient(app)
    db = sqlite3.connect(tmp)
    pick = lambda g, n, off=0: [r[0] for r in db.execute(
        "select id from animal where status='active' and group_code=? order by inv_no limit ? offset ?", (g, n, off))]
    from app.auth import PASSWORD

    def H(key: str, name: str) -> dict:
        tok = c.post("/api/login", json={"role": key, "surname": name, "password": PASSWORD}).json()["token"]
        return {"Authorization": f"Bearer {tok}"}
    vet, zoo, op, mgr = H("vet", "Нурланова Д."), H("zootech", "Ахметова А."), H("operator", "Оператор смены"), H("manager", "Руководитель")

    done = []
    def post(url, body, h):
        r = c.post(url, json=body, headers=h)
        done.append((url, r.status_code))

    for aid, (dx, drug, wd, d) in zip(pick("milking_1", 3, 10) + pick("peak", 1, 30), [
        ("мастит, четверть задняя левая", "Мастиет форте", 4, "2026-10-28"),
        ("эндометрит", "Метрицеф", 2, "2026-10-29"),
        ("пододерматит", "Окситетрациклин спрей", 0, "2026-10-30"),
        ("мастит, четверть передняя правая", "Кобактан", 5, "2026-10-31"),
    ]):
        post(f"/api/animals/{aid}/treatments", {"date": d, "diagnosis": dx, "drug": drug, "course_days": 3, "withdrawal_days": wd}, vet)
    for aid, (to, h, d, why) in zip(pick("fresh", 2) + pick("peak", 2, 5), [
        ("peak", zoo, "2026-10-27", "после раздоя"), ("hospital", op, "2026-10-29", "хромота"),
        ("milking_1", zoo, "2026-10-30", "снижение удоя"), ("dry", zoo, "2026-10-31", "запуск перед отёлом"),
    ]):
        post(f"/api/animals/{aid}/movements", {"date": d, "to_group": to, "reason": why}, h)
    for aid in pick("heifers_breeding", 2):
        post(f"/api/animals/{aid}/vet-actions", {"date": "2026-10-26", "action": "Исследование на лейкоз", "method": "РИД", "result": "negative"}, vet)
    for code, h in (("duplicate_row", mgr), ("milk_outlier", zoo), ("lactation_zero", zoo), ("group_mismatch", zoo), ("missing_inzh", mgr)):
        row = db.execute("select id from data_issue where status='open' and code=? order by id limit 1", (code,)).fetchone()
        if row:
            post(f"/api/issues/{row[0]}/resolve", {"note": "Сверено с журналом фермы"}, h)
    print("demo entries:", done)
    export_static.main(out)


if __name__ == "__main__":
    main(Path(sys.argv[1]) if len(sys.argv) > 1 else Path("../frontend/dist-static/api"))

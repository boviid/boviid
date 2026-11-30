import { useState } from "react";
import { AnimalLink, Loading, useApi } from "./ui";

type Site = { code: string; label: string; short: string; group: string; cases: number; animals: number };
type HM = {
  group: string | null; sites: Site[]; repeat_count: number; hoof_unknown: number; hoof_total: number; udder_unknown: number; udder_total: number;
  repeats: { id: number; inv_no: number | null; name: string | null; group: string | null; label: string; count: number }[];
};
type Herd = { groups: { code: string | null; name: string; total?: number }[] };

/** Where the herd is sick, on the body: the udder by quarter, the legs, and what the journal never recorded. */
export default function HealthMap() {
  const [group, setGroup] = useState<string>("");
  const herd = useApi<Herd>("/api/herd");
  const { data } = useApi<HM>(group ? `/api/health-map?group=${group}` : "/api/health-map", [group]);
  const by = (c: string) => data?.sites.find((s) => s.code === c);
  const quad = (codes: string[], unit: string) => {
    const max = Math.max(1, ...codes.map((c) => by(c)?.cases ?? 0));
    return (
      <div className="hm-quad">
        {codes.map((c) => {
          const s = by(c);
          return (
            <div key={c} className={`hm-cell ${s?.cases ? "" : "zero"}`}>
              <b className="num">{s?.cases ?? 0}</b>
              <span>{s?.label.split(": ")[1] ?? c}</span>
              <i style={{ width: `${((s?.cases ?? 0) / max) * 100}%` }} />
              <small>{s?.animals ?? 0} {unit}</small>
            </div>
          );
        })}
      </div>
    );
  };
  return (
    <section className="panel">
      <header><h2>Где болит стадо</h2><span className="faint">все лечения животных в стаде, по месту на теле</span></header>
      <div className="panel-pad stack" style={{ gap: 14 }}>
        <div className="chips">
          <button aria-pressed={!group} onClick={() => setGroup("")}>Всё стадо</button>
          {(herd.data?.groups ?? []).filter((g) => g.code && (g.total ?? 0) > 0).map((g) => (
            <button key={g.code} aria-pressed={group === g.code} onClick={() => setGroup(g.code!)}>{g.name}</button>
          ))}
        </div>
        {!data ? <Loading what="Раскладываем лечения по телу" /> : (
          <>
            <div className="hm-grid">
              <div>
                <h3>Вымя <span className="faint">вид сзади: сверху передние четверти</span></h3>
                {quad(["udder_fl", "udder_fr", "udder_rl", "udder_rr"], "коров")}
                <p className="hm-gap"><b className="num">{data.udder_unknown}</b> из {data.udder_total} маститов записаны без четверти.</p>
              </div>
              <div>
                <h3>Копыта <span className="faint">сверху передние ноги</span></h3>
                {quad(["hoof_fl", "hoof_fr", "hoof_rl", "hoof_rr"], "коров")}
                <p className="hm-gap"><b className="num">{data.hoof_unknown}</b> из {data.hoof_total} случаев — нога не записана ни разу. С BoviID врач отмечает ногу одним касанием.</p>
              </div>
            </div>
            <div className="figures">
              <div className="ov-fig"><b className="num">{by("uterus")?.cases ?? 0}</b><span>матка, послед, стельность</span></div>
              <div className="ov-fig"><b className="num">{by("metabolic")?.cases ?? 0}</b><span>обмен веществ: кетоз, кальций</span></div>
              <div className="ov-fig stop"><b className="num">{data.repeat_count}</b><span>коров с повторным маститом в той же четверти</span></div>
            </div>
            {data.repeats.length > 0 && (
              <table><thead><tr><th>Повтор в одной четверти — риск атрофии</th><th>Четверть</th><th className="r">Раз</th></tr></thead>
                <tbody>{data.repeats.slice(0, 10).map((x) => (
                  <tr key={`${x.id}-${x.label}`}><td><AnimalLink a={x} /><div className="faint">{x.group}</div></td><td>{x.label}</td><td className="r num">{x.count}</td></tr>
                ))}</tbody></table>
            )}
          </>
        )}
      </div>
    </section>
  );
}

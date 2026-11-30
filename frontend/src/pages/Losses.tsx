import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fmtDate } from "../api";
import { AnimalLink, ErrorBox, Loading, useApi } from "../components/ui";

type Cow = { id: number; inv_no: number | null; name: string | null; group: string; status: string };
type Period = {
  key: string; label: string; from: string; to: string;
  milk: { kg: number; days: number; cases: number; counted: number; by_cat: { cat: string; label: string; kg: number }[]; top: (Cow & { kg: number })[] };
  repeat: { kg: number; cases: number };
  culls: Record<string, { label: string; heads: number; weight_kg: number }>;
  cull_list: (Cow & { date: string; reason: string; group: string; weight: number | null })[];
};
export type LossData = { as_of: string; periods: Period[]; repeat_cows: (Cow & { site: string; label: string; count: number })[] };
export type Prices = { milk: number; heifer: number; meat: number };

/** Prices are the manager's to change; defaults are public figures (sources on the page). */
export const DEFAULT_PRICES: Prices = { milk: 220, heifer: 1_200_000, meat: 1_400 };
const KEY = "boviid.prices";
export function loadPrices(): Prices {
  try { return { ...DEFAULT_PRICES, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return DEFAULT_PRICES; }
}
function savePrices(p: Prices) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* private mode */ } }

export function money(p: Period, pr: Prices) {
  const milk = (p.milk.kg / 1.03) * pr.milk;
  const repeat = (p.repeat.kg / 1.03) * pr.milk;
  const culls = Object.fromEntries(Object.entries(p.culls).map(([k, c]) => [k, Math.max(0, c.heads * pr.heifer - c.weight_kg * pr.meat)]));
  const cull = Object.values(culls).reduce((a, b) => a + b, 0);
  return { milk, repeat, culls, cull, total: milk + cull };
}
export const tenge = (x: number) => x >= 1e6 ? `${(x / 1e6).toLocaleString("ru-RU", { maximumFractionDigits: 1 })} млн ₸` : `${Math.round(x).toLocaleString("ru-RU")} ₸`;
const n = (x: number) => Math.round(x).toLocaleString("ru-RU");

export default function Losses() {
  const { data, error } = useApi<LossData>("/api/losses");
  const [key, setKey] = useState("12m");
  const [pr, setPr] = useState<Prices>(loadPrices);
  const [open, setOpen] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  useEffect(() => savePrices(pr), [pr]);
  if (error) return <ErrorBox msg={error} />;
  if (!data) return <Loading what="Считаем потери" />;
  const p = data.periods.find((x) => x.key === key) ?? data.periods[0];
  const m = money(p, pr);
  const heads = Object.values(p.culls).reduce((a, c) => a + c.heads, 0);
  const share = (x: number) => (m.total ? Math.round((x / m.total) * 100) : 0);

  return (
    <div className="page ls">
      <header className="ls-head">
        <p className="muted">Доп. задание · на встрече 29.11 ментор не смог назвать, сколько ферма теряет на болезнях — в Excel это нигде не считается</p>
        <h1>Сколько стадо теряет</h1>
        <div className="row ls-periods">
          {data.periods.filter((x) => x.milk.cases || Object.values(x.culls).some((c) => c.heads)).map((x) => (
            <button key={x.key} className="btn sm" aria-pressed={x.key === key} onClick={() => setKey(x.key)}>{x.label}</button>
          ))}
        </div>
        <div className="ls-total">
          <b className="num">≈ {tenge(m.total)}</b>
          <span>{fmtDate(p.from)} — {fmtDate(p.to)}: вылитое молоко и коровы, выбывшие из-за вымени, ног и яловости. Посчитано по журналам фермы; цены ниже можно поменять.</span>
        </div>
      </header>

      <div className="ls-rows">
        <section className={`ls-row ${open === "milk" ? "open" : ""}`}>
          <button className="ls-sum" onClick={() => setOpen(open === "milk" ? null : "milk")} aria-expanded={open === "milk"}>
            <span className="ls-share" style={{ ["--w" as string]: `${share(m.milk)}%` }} />
            <b className="num">{tenge(m.milk)}</b>
            <span><b>Вылитое молоко</b> — {n(p.milk.kg / 1.03)} л за {n(p.milk.days)} дней ограничения после {p.milk.counted} лечений</span>
          </button>
          {open === "milk" && (
            <div className="ls-more">
              <p className="faint">Удой — ближайшая контрольная дойка коровы (до 45 дней до лечения), дни — срок ограничения из ветжурнала. {p.milk.cases - p.milk.counted ? `${p.milk.cases - p.milk.counted} лечений без дойки рядом (тёлки, сухостой) не считаются.` : ""}</p>
              <div className="ls-cats">{p.milk.by_cat.map((c) => <span key={c.cat}><b className="num">{n(c.kg / 1.03)} л</b> {c.label}</span>)}</div>
              <table><thead><tr><th>Больше всех</th><th>Группа</th><th className="r">Вылито</th></tr></thead><tbody>
                {p.milk.top.map((c) => <tr key={c.id}><td><AnimalLink a={c} /></td><td>{c.group}</td><td className="r num">{n(c.kg / 1.03)} л · {tenge((c.kg / 1.03) * pr.milk)}</td></tr>)}
              </tbody></table>
            </div>
          )}
        </section>

        <section className={`ls-row ${open === "cull" ? "open" : ""}`}>
          <button className="ls-sum" onClick={() => setOpen(open === "cull" ? null : "cull")} aria-expanded={open === "cull"}>
            <span className="ls-share" style={{ ["--w" as string]: `${share(m.cull)}%` }} />
            <b className="num">{tenge(m.cull)}</b>
            <span><b>Выбраковка</b> — {heads} {heads % 10 === 1 && heads % 100 !== 11 ? "корова" : "коров"}: {Object.values(p.culls).filter((c) => c.heads).map((c) => `${c.label.toLowerCase()} ${c.heads}`).join(", ")}. Замена нетелью минус мясо</span>
          </button>
          {open === "cull" && (
            <div className="ls-more">
              <p className="faint">Причина — из акта выбытия, живой вес — из акта (если не записан, 570 кг — средний вес выбракованной коровы на ферме). Каждую надо заменить нетелью; выручка за мясо вычтена.</p>
              <div className="ls-cats">{Object.entries(p.culls).filter(([, c]) => c.heads).map(([k, c]) => <span key={k}><b className="num">{tenge(m.culls[k])}</b> {c.label.toLowerCase()} · {c.heads} гол.</span>)}</div>
              <div className="scroll-x"><table><thead><tr><th>Корова</th><th>Дата</th><th>Причина</th><th className="r">Вес</th></tr></thead><tbody>
                {p.cull_list.slice(0, all ? 500 : 12).map((c) => <tr key={`${c.id}-${c.date}`}><td><AnimalLink a={c} /></td><td>{fmtDate(c.date)}</td><td>{c.reason}</td><td className="r num">{c.weight ? `${n(c.weight)} кг` : "—"}</td></tr>)}
              </tbody></table></div>
              {p.cull_list.length > 12 && !all && <button className="btn sm" onClick={() => setAll(true)}>Показать все {p.cull_list.length}</button>}
            </div>
          )}
        </section>

        <section className={`ls-row stop ${open === "rep" ? "open" : ""}`}>
          <button className="ls-sum" onClick={() => setOpen(open === "rep" ? null : "rep")} aria-expanded={open === "rep"}>
            <b className="num">{data.repeat_cows.length}</b>
            <span><b>Повторный мастит в той же четверти</b> — коровы в стаде, которых лечат по кругу. Из вылитого молока {tenge(m.repeat)} — на повторных случаях. Решение: лечить дальше или выбраковать</span>
          </button>
          {open === "rep" && (
            <div className="ls-more">
              <table><thead><tr><th>Корова</th><th>Группа</th><th>Четверть</th><th className="r">Случаев</th></tr></thead><tbody>
                {data.repeat_cows.map((c) => <tr key={`${c.id}${c.site}`}><td><AnimalLink a={c} /></td><td>{c.group}</td><td>{c.label}</td><td className="r num">{c.count}</td></tr>)}
              </tbody></table>
              <p className="faint">Медкарта коровы покажет, какие препараты уже не помогли.</p>
            </div>
          )}
        </section>
      </div>

      <section className="panel ls-prices">
        <header><h2>Цены</h2><button className="btn sm" onClick={() => setPr(DEFAULT_PRICES)}>Сбросить</button></header>
        <div className="ls-grid">
          <label className="field">Сырое молоко, ₸ за литр
            <input className="input num" inputMode="numeric" value={pr.milk} onChange={(e) => setPr({ ...pr, milk: +e.target.value.replace(/\D/g, "") || 0 })} />
            <small>≈ 220 ₸ — средняя закупочная цена в РК, начало 2026 (оценка правительства, dairynews.today)</small>
          </label>
          <label className="field">Нетель на замену, ₸
            <input className="input num" inputMode="numeric" value={pr.heifer} onChange={(e) => setPr({ ...pr, heifer: +e.target.value.replace(/\D/g, "") || 0 })} />
            <small>≈ 1,2 млн ₸ — 5 000 голштинов из Германии за ~6 млрд ₸ (lada.kz, 2026)</small>
          </label>
          <label className="field">Выбракованная корова на мясо, ₸ за кг живого веса
            <input className="input num" inputMode="numeric" value={pr.meat} onChange={(e) => setPr({ ...pr, meat: +e.target.value.replace(/\D/g, "") || 0 })} />
            <small>≈ 1 400 ₸ — около половины живого веса идёт в тушу; говядина с костями в рознице ≈ 3 700 ₸/кг (апрель 2026)</small>
          </label>
        </div>
        <p className="faint" style={{ padding: "0 16px 16px" }}>Не считаем недодой от самой болезни: контрольные дойки раз в месяц не отделяют его от обычного спада лактации. Поэтому сумма — нижняя граница. <Link to="/analytics">Где болит стадо →</Link></p>
      </section>
    </div>
  );
}

import { Link } from "react-router-dom";
import { loadPrices, money, tenge, type LossData } from "../pages/Losses";
import { useApi } from "./ui";

type IssueSum = { code: string; label: string; severity: string; open: number }[];
const DECIDE = ["duplicate_inzh", "calf_not_registered", "positive_test"];

/** Home: what disease cost the herd in the last 12 months, and the data questions only a person can settle. */
export default function LossCard() {
  const { data } = useApi<LossData>("/api/losses");
  const issues = useApi<IssueSum>("/api/issues/summary");
  if (!data) return null;
  const p = data.periods[0];
  const m = money(p, loadPrices());
  const heads = Object.values(p.culls).reduce((a, c) => a + c.heads, 0);
  const decide = (issues.data ?? []).filter((i) => DECIDE.includes(i.code) && i.open);
  return (
    <section className="lc" aria-labelledby="lc-h">
      <Link to="/losses" className="lc-main">
        <span className="lc-k" id="lc-h">Стадо потеряло за 12 месяцев</span>
        <b className="num">≈ {tenge(m.total)}</b>
        <span className="lc-parts">
          <span><b className="num">{tenge(m.milk)}</b> вылитое молоко</span>
          <span><b className="num">{tenge(m.cull)}</b> выбраковка, {heads} гол.</span>
          <span><b className="num">{data.repeat_cows.length}</b> коров лечат по кругу</span>
        </span>
        <span className="lc-go">Разобрать потери →</span>
      </Link>
      {decide.length > 0 && (
        <Link to={`/data?code=${decide[0].code}`} className="lc-decide">
          <b>Требует решения: {decide.reduce((a, i) => a + i.open, 0)}</b>
          <span>{decide.map((i) => `${i.label[0].toLowerCase()}${i.label.slice(1)} — ${i.open}`).join(" · ")}</span>
        </Link>
      )}
    </section>
  );
}

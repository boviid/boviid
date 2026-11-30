import { useEffect, useRef, useState } from "react";
import { fmtDate } from "../api";
import type { Stage, StageState } from "../stage/createStage";
import { coatFor } from "../stage/coat";
import { SITES, type BodyMap, type SiteCode } from "../lib/body";

type Rec = { date: string; title: string; detail: string | null; source: { sheet: string; row: number | null; method: string; by?: string } | null };

type Props = {
  hero?: boolean;
  /** the big word in the fog behind the cow (the animal's name, or the product name on the landing) */
  word?: string | null;
  inv: number | null;
  inzh: string | null;
  latest: Rec | null;
  /** passport data that shapes the illustration: coat by breed and ИНЖ, size by age */
  breed?: string | null;
  birth?: string | null;
  asOf?: string | null;
  /** medical record on the body (passport): marks on the cow, and «enter a treatment here» */
  body?: BodyMap | null;
  onTreat?: ((site: SiteCode) => void) | null;
};

// the serverless demo ships the same model as glTF JSON (see backend/scripts/export_static.py)
const MODEL = `${import.meta.env.BASE_URL}models/${import.meta.env.VITE_STATIC === "1" ? "cow.model.json" : "cow.glb"}`;
const CONFIG = `${import.meta.env.BASE_URL}models/cow.json`;
const POSTER = `${import.meta.env.BASE_URL}models/cow-poster.jpg`;

/** Left half of the passport: the animal in a dark room under one light, with the ear tag you can zoom to. */
export default function CowStage({ hero = false, word, inv, inzh, latest, breed = null, birth = null, asOf = null, body = null, onTreat = null }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<Stage | null>(null);
  const [state, setState] = useState<StageState>("loading");
  const [focused, setFocused] = useState(false);
  const [calib, setCalib] = useState<number[] | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [med, setMed] = useState(false);
  const [pick, setPick] = useState<SiteCode | null>(null);
  const reduced = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const calibrate = new URLSearchParams(location.search).has("calib") || location.hash.includes("calib");

  useEffect(() => {
    let cancelled = false;
    const el = box.current;
    if (!el) return;
    // the page's data comes first: the 3D (three.js + model, ~2 МБ) starts only when the stage is on
    // screen and the browser is idle; until then the still picture is shown
    const start = () => import("../stage/createStage").then(({ createStage }) => {
      if (cancelled) return;
      stage.current = createStage(el, {
        modelUrl: MODEL,
        configUrl: CONFIG,
        tagLines: { inv: inv ? String(inv) : "—", inzh: inzh ?? "без ИНЖ" },
        reducedMotion: reduced,
        calibrate,
        hero,
        coat: coatFor({ inzh, breed, birth_date: birth, as_of: asOf }),
        bg: getComputedStyle(el).getPropertyValue("--stage").trim(),
        onState: setState,
        onTag: setFocused,
        onCalib: setCalib,
      });
      if (!stage.current) setState("no-webgl");
    });
    const idle = (fn: () => void) => ("requestIdleCallback" in window ? (window as unknown as { requestIdleCallback: (f: () => void, o: { timeout: number }) => void }).requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 300));
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) {
        io.disconnect();
        idle(() => { if (!cancelled) start(); });
      }
    });
    io.observe(el);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && stage.current?.reset();
    window.addEventListener("keydown", esc);
    return () => {
      cancelled = true;
      io.disconnect();
      window.removeEventListener("keydown", esc);
      stage.current?.destroy();
      stage.current = null;
    };
    // the stage is rebuilt only when the animal changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inv, inzh, breed, birth, attempt]);

  // medcard marks follow the data and the selection
  useEffect(() => {
    const st = stage.current;
    if (!st || state !== "model") return;
    if (!med || !body) {
      st.setMarks(null);
      return;
    }
    const warn = new Set(body.warnings.map((w) => w.site));
    st.setMarks(body.sites.map((x) => ({ code: x.code, pos: x.pos, count: x.count, label: x.label, on: x.code === pick, warn: warn.has(x.code) })),
      (c) => setPick(c as SiteCode));
  }, [med, body, pick, state]);

  // a tapped place with no history yet still opens, so a treatment can be entered there
  const site = body?.sites.find((x) => x.code === pick) ?? (pick ? { code: pick, ...SITES[pick], count: 0, last: "", items: [] } : null);
  const siteWarn = body?.warnings.filter((w) => w.site === pick) ?? [];

  return (
    <>
      {/* a still of the same scene shows at once; the live 3D fades in over it */}
      <img className={`stage-poster ${state === "model" ? "gone" : ""}`} src={POSTER} alt="" aria-hidden
        onError={(e) => ((e.target as HTMLImageElement).style.display = "none")} />
      {word && (
        // the name stands behind the cow in the fog; it steps back during the close-up of the tag
        <div className={`stage-word ${focused || med ? "away" : ""} ${state === "model" ? "on" : ""}`} aria-hidden style={{ ["--n" as string]: Math.max(word.length, 4) }}>
          {word}
        </div>
      )}
      <div className="stage-fog" aria-hidden><i /><i /></div>
      <div ref={box} className={`stage ${state === "model" ? "ready" : ""}`} />
      {state === "loading" && <div className="stage-load" role="status"><span />Загружаем 3D-модель</div>}
      {state === "error" && (
        <div className="stage-msg">
          3D-модель не загрузилась — проверьте соединение.{" "}
          <button className="btn sm" onClick={() => setAttempt((x) => x + 1)}>Повторить</button>
        </div>
      )}
      {state === "no-webgl" && <p className="stage-msg">Браузер не показывает 3D. Данные паспорта справа доступны полностью.</p>}
      {calibrate && <div className="calib">{calib ? `tag: [${calib.join(", ")}] — сохранено, вставьте в cow.json` : "Разметка: кликните по уху с биркой"}</div>}

      {!hero && focused && (
        <div className="tagcard" role="dialog" aria-label="Ушная бирка">
          <div className="k">ИНЖ — индивидуальный номер животного</div>
          <div className="v">{inzh ?? "Нет записи"}</div>
          <div className="row" style={{ marginTop: 8, gap: 16 }}>
            <span><span className="k">Инв. № </span>{inv ?? "Нет записи"}</span>
          </div>
          {latest && (
            <div className="rec">
              <div className="k">Последняя запись в журнале · {fmtDate(latest.date)}</div>
              <div style={{ marginTop: 2 }}>{latest.title}</div>
              {latest.detail && <div className="faint">{latest.detail}</div>}
              {latest.source && (
                <div className="src" style={{ marginTop: 4 }}>
                  {latest.source.method === "entry"
                    ? `внесено в BoviID${latest.source.by ? `: ${latest.source.by}` : ""}`
                    : `${latest.source.sheet}${latest.source.row ? `, строка ${latest.source.row}` : ""}`}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {!hero && med && body && (
        <div className="medcard" role="dialog" aria-label="Медкарта на теле">
          {site ? (
            <>
              <div className="k"><button className="linkbtn" onClick={() => setPick(null)}>← вся медкарта</button></div>
              <h3>{site.label}</h3>
              <div className="k">{site.count ? `${site.count} ${site.count === 1 ? "лечение" : site.count < 5 ? "лечения" : "лечений"} · последнее ${fmtDate(site.last)}` : "Здесь лечений не было"}</div>
              {siteWarn.map((w) => <div key={w.text} className="warnbox">{w.text}</div>)}
              <ul>{site.items.slice(0, 8).map((t, i) => <li key={i}><b>{fmtDate(t.date)}</b> · {t.diagnosis}{t.drug ? `, ${t.drug}` : ""}{t.vet ? <div className="k">{t.vet}</div> : null}</li>)}</ul>
              {onTreat && <button className="btn sm" onClick={() => onTreat(site.code)}>Внести лечение сюда</button>}
            </>
          ) : (
            <>
              <h3>Медкарта на теле</h3>
              <div className="k">{body.total ? `${body.total} лечений за всю историю. Нажмите на точку или прямо на ногу, вымя.` : "Лечений не было. Нажмите на ногу или вымя, чтобы внести лечение."}</div>
              {body.warnings.map((w) => <div key={w.text} className="warnbox">{w.text}</div>)}
              <ul>{body.sites.map((x) => <li key={x.code}><button className="linkbtn" onClick={() => setPick(x.code)}>{x.label}</button> — {x.count}</li>)}</ul>
              {onTreat && (
                <div className="row" style={{ gap: 6, marginTop: 10, flexWrap: "wrap" }}>
                  <button className="btn sm" onClick={() => onTreat("udder")}>Внести мастит</button>
                  <button className="btn sm" onClick={() => onTreat("hoof")}>Внести копыта</button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {hero ? (
        state === "model" && <p className="stage-hint">Потяните, чтобы повернуть · нажмите на корову</p>
      ) : (
      <div className="stage-ui">
          <p className="stage-note">
            {state === "model" && "Иллюстрация по данным паспорта: окрас — по породе и ИНЖ, размер — по возрасту, номера на бирке — этого животного. Нажмите на корову — она отзовётся."}
          </p>
          {state === "model" && (
            <div className="stage-ctl">
              {body && !focused && (
                <button className="btn sm medbtn" aria-pressed={med} onClick={() => { if (med) stage.current?.reset(); setMed(!med); setPick(null); }}>
                  Медкарта{body.total ? ` · ${body.total}` : ""}
                </button>
              )}
              {focused ? (
                <button className="btn sm" onClick={() => stage.current?.reset()}>Общий вид</button>
              ) : (
                <button className="btn sm" onClick={() => { setMed(false); stage.current?.focusTag(); }}>Бирка</button>
              )}
              {!focused && (
                <button className="btn sm" aria-label="Сбросить вид" title="Сбросить вид" onClick={() => stage.current?.reset()}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" /></svg>
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
}

import { match } from "./lib/tagMatch";
import { parseVoice, type VoiceData } from "./lib/voice";
import { bodyMap, categoryOf, detailFor, type SiteCode } from "./lib/body";
/**
 * Serverless demo mode (VITE_STATIC=1): GET requests are answered from JSON exported by
 * backend/scripts/export_static.py, search runs here with the same rules as the server,
 * and writes are refused with a clear message. The real product always talks to the API.
 */
import { ApiError, storedUser } from "./api";

type Row = { id: number; inv_no: number | null; inzh: string | null; name: string | null; sex: string | null; status: string; group_code: string | null; tenure: number[] };
type Manifest = { chunk: number; urls: Record<string, string> };

const BASE = `${import.meta.env.BASE_URL}api/`;
const cache = new Map<string, Promise<unknown>>();
const load = <T,>(file: string): Promise<T> => {
  if (!cache.has(file)) {
    cache.set(file, fetch(BASE + file).then((r) => {
      if (!r.ok) throw new ApiError(r.status, "Данные не найдены");
      return r.json();
    }));
  }
  return cache.get(file) as Promise<T>;
};
const manifest = () => load<Manifest>("manifest.json");
const norm = (u: string) => {
  try {
    return decodeURIComponent(u);
  } catch {
    return u;
  }
};

export const DEMO_WRITE =
  "Эта запись сохраняется сервером фермы — в этой версии сайта он не подключён.";

export async function staticRequest<T>(method: string, url: string, body?: unknown): Promise<T> {
  const m = await manifest();
  const [path, qs = ""] = url.split("?");
  const q = new URLSearchParams(qs);

  if (method === "POST") {
    if (path === "/api/voice/parse") {
      const text = (body as { text?: string })?.text ?? "";
      const file = m.urls[`voice:${text}`];
      if (file) return load<T>(file);
      // any other phrase: the same rules as the server, run here
      const data = m.urls["voice:data"] ? await load<VoiceData>(m.urls["voice:data"]) : null;
      if (!data) throw new ApiError(503, "Не удалось разобрать фразу — нажмите на пример.");
      const { items } = await load<{ items: Row[] }>("animals.json");
      return parseVoice(text, data, items) as T;
    }
    return demoWrite(path, body) as Promise<T>;
  }

  if (path === "/api/issues" || path === "/api/issues/summary") {
    // the snapshot's queue, minus what was settled in this visit
    const file = Object.entries(m.urls).find(([k]) => norm(k) === norm(url))?.[1];
    if (!file) throw new ApiError(404, "Раздел недоступен");
    if (path === "/api/issues/summary") {
      const sum = await load<{ code: string; open: number; resolved: number }[]>(file);
      return sum.map((x) => {
        const n = [...memory.resolved.values()].filter((c) => c === x.code).length;
        return { ...x, open: Math.max(0, x.open - n), resolved: x.resolved + n };
      }) as T;
    }
    const r = await load<{ total: number; items: { id: number; code: string }[] }>(file);
    r.items.forEach((i) => memory.issueCode.set(i.id, i.code));
    if (q.get("status") === "resolved") return r as T;
    const items = r.items.filter((i) => !memory.resolved.has(i.id));
    return { ...r, total: r.total - (r.items.length - items.length), items } as T;
  }
  const special = path === "/api/withdrawal" || path === "/api/audit" || /^\/api\/animals\/\d+$/.test(path);
  const direct = special ? undefined : Object.entries(m.urls).find(([k]) => norm(k) === norm(url));
  if (direct) return load<T>(direct[1]);

  if (path === "/api/animals/by-tag") return byTag(q.get("text") ?? "") as Promise<T>;
  let mm = path.match(/^\/api\/animals\/(\d+)\/bull-check$/);
  if (mm) {
    const id = +mm[1];
    const chunk = await load<Record<string, unknown>>(`b${Math.floor(id / m.chunk)}.json`).catch(() => ({}));
    return ((chunk as Record<string, unknown>)[id] ?? []) as T;
  }
  mm = path.match(/^\/api\/animals\/(\d+)$/);
  if (mm) {
    const id = +mm[1];
    const chunk = await load<Record<string, unknown>>(`p${Math.floor(id / m.chunk)}.json`).catch(() => ({}));
    const p = (chunk as Record<string, unknown>)[id];
    if (!p) throw new ApiError(404, "Животное не найдено");
    return withDemo(id, p as Passport) as T;
  }
  if (path === "/api/withdrawal") {
    const w = await load<{ as_of: string; count: number; items: Record<string, unknown>[] }>(m.urls["/api/withdrawal"]);
    const extra = memory.treatments.filter((t) => t.release && t.release > w.as_of && !w.items.some((x) => x.id === t.animal_id))
      .map((t) => ({ id: t.animal_id, inv_no: t.inv_no, name: t.name, group: t.group, diagnosis: t.diagnosis, drug: t.drug,
                     treated: t.date, release: t.release, days_left: Math.round((+new Date(t.release!) - +new Date(w.as_of)) / 864e5), vet: t.vet }));
    return { ...w, count: w.count + extra.length, items: [...extra, ...w.items] } as T;
  }
  if (path === "/api/animals") return search(q) as Promise<T>;
  if (path === "/api/audit") {
    // the snapshot carries the demo journal (scripts/demo_snapshot.py); any limit is served from it
    const key = Object.keys(m.urls).find((k) => k.startsWith("/api/audit"));
    const rows = key ? await load<unknown[]>(m.urls[key]) : [];
    return [...memory.audit, ...rows].slice(0, +(q.get("limit") ?? 50)) as T;
  }
  if (path === "/api/me") return storedUser() as T;
  if (path === "/api/tasks") return load<T>(m.urls["/api/tasks?days=7"]);
  throw new ApiError(404, "Раздел недоступен");
}

// same as backend/app/services/herd.py: tag_match()
async function byTag(text: string) {
  const { items, flags } = await load<{ items: Row[]; flags: Record<string, number[]> }>("animals.json");
  const res = match(items, text);
  return {
    ...res,
    items: res.items.map((x) => ({
      ...x,
      warnings: [
        (flags.withdrawal ?? []).includes(x.id) && "Стоп-лист: молоко не сдавать",
        (flags.positive ?? []).includes(x.id) && "Лейкоз: РИД+ без подтверждения",
        (flags.issues ?? []).includes(x.id) && "Есть вопросы к данным",
      ].filter(Boolean),
    })),
  };
}

// same rules as backend/app/services/herd.py: search()
async function search(q: URLSearchParams) {
  const { items, flags } = await load<{ items: Row[]; flags: Record<string, number[]> }>("animals.json");
  const term = (q.get("q") ?? "").trim();
  const group = q.get("group") ?? "";
  const status = q.get("status") ?? "active";
  const sex = q.get("sex") ?? "";
  const flag = q.get("flag") ?? "";
  const offset = +(q.get("offset") ?? 0);
  const limit = +(q.get("limit") ?? 50);
  const digits = term.replace(/\D/g, "");
  const n = digits && digits.length <= 5 ? +digits : null;
  const low = term.toLowerCase();
  let rows = items.filter((a) => {
    if (term) {
      const hit = (a.name ?? "").toLowerCase().includes(low)
        || (!!digits && (a.inzh ?? "").includes(digits))
        || (n !== null && (a.inv_no === n || a.tenure.includes(n)));
      if (!hit) return false;
    }
    if (group && a.group_code !== group) return false;
    if (status === "active" && a.status !== "active") return false;
    if (status === "gone" && a.status === "active") return false;
    if (sex && a.sex !== sex) return false;
    if (flag && !(flags[flag] ?? []).includes(a.id)) return false;
    return true;
  });
  const key = (a: Row) => [
    n !== null && a.inv_no === n ? 0 : 1,
    term && (a.inzh ?? "") === term.toUpperCase() ? 0 : 1,
    a.status === "active" ? 0 : 1,
    a.inv_no ?? -1,
    a.id,
  ];
  rows = rows.sort((x, y) => {
    const a = key(x), b = key(y);
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return (a[i] as number) - (b[i] as number);
    return 0;
  });
  return { total: rows.length, items: rows.slice(offset, offset + limit) };
}

// ---------- demo writes: kept in this page's memory only (not saved), so «Внести» visibly works ----------
type Passport = {
  as_of: string; animal: { id: number; inv_no: number | null; name: string | null; group: string | null };
  health: { treatments: Record<string, unknown>[] } & Record<string, unknown>;
  timeline: Record<string, unknown>[]; flags: Record<string, unknown>[]; body?: unknown;
} & Record<string, unknown>;
type DemoTreatment = { animal_id: number; inv_no: number | null; name: string | null; group: string | null; date: string; diagnosis: string;
  category: string; detail: string | null; drug: string | null; dose: string | null; route: string | null; course_days: number;
  withdrawal_days: number; release: string | null; vet: string };
const memory: { treatments: DemoTreatment[]; audit: Record<string, unknown>[]; seen: Map<number, Passport>;
  resolved: Map<number, string>; issueCode: Map<number, string> } = { treatments: [], audit: [], seen: new Map(), resolved: new Map(), issueCode: new Map() };
const addDays = (d: string, n: number) => new Date(+new Date(d) + n * 864e5).toISOString().slice(0, 10);
const ru = (d: string) => d.split("-").reverse().join(".");

function withDemo(id: number, p: Passport): Passport {
  memory.seen.set(id, p);
  const mine = memory.treatments.filter((t) => t.animal_id === id);
  if (!mine.length) return p;
  const rows = mine.map((t, i) => ({
    id: -1 - i, date: t.date, diagnosis: t.diagnosis, detail: t.detail, category: t.category, drug: t.drug, dose: t.dose, route: t.route,
    course_days: t.course_days, withdrawal_days: t.withdrawal_days, milk_release: t.release, vet: t.vet,
    source: { sheet: "Внесено в BoviID", row: null, method: "entry", by: t.vet },
  }));
  const treatments = [...rows, ...p.health.treatments];
  const flags = [...p.flags];
  const until = mine.map((t) => t.release).filter((r): r is string => !!r && r > p.as_of).sort().at(-1);
  if (until && !flags.some((f) => f.code === "milk_withdrawal"))
    flags.unshift({ level: "critical", code: "milk_withdrawal", text: `Молоко НЕ сдавать в общий танк до ${ru(until)}` });
  return {
    ...p, flags,
    health: { ...p.health, treatments },
    body: bodyMap(treatments as never),
    timeline: [...rows.map((r) => ({ date: r.date, kind: "treatment", title: `Лечение: ${r.diagnosis}${r.detail ? ` (${r.detail})` : ""}`,
      detail: `${r.drug ?? ""}, ${r.course_days} дн. · ${r.vet}`, source: r.source })), ...p.timeline],
  };
}

async function demoWrite(path: string, body: unknown) {
  const user = storedUser();
  const who = user ? `${user.name} (${user.role_label})` : "сотрудник";
  const mm = path.match(/^\/api\/animals\/(\d+)\/treatments$/);
  if (mm) {
    const id = +mm[1];
    const b = body as { date: string; diagnosis: string; drug?: string; dose?: string; route?: string; course_days?: number; withdrawal_days?: number; site?: SiteCode };
    const p = memory.seen.get(id);
    const course = b.course_days ?? 1, wd = b.withdrawal_days ?? 0;
    const release = wd ? addDays(b.date, course + wd) : null;
    const category = categoryOf(b.diagnosis);
    const detail = detailFor(b.site) ?? null;
    memory.treatments.unshift({ animal_id: id, inv_no: p?.animal.inv_no ?? null, name: p?.animal.name ?? null, group: p?.animal.group ?? null,
      date: b.date, diagnosis: b.diagnosis, category, detail, drug: b.drug ?? null, dose: b.dose ?? null, route: b.route ?? null,
      course_days: course, withdrawal_days: wd, release, vet: who });
    memory.audit.unshift({ at: new Date().toISOString().slice(0, 19), user: who, role: user?.role_label ?? "", action: "лечение",
      animal_id: id, animal: `инв. ${p?.animal.inv_no ?? id}`, summary: `${b.diagnosis}${detail ? ` (${detail})` : ""}, ${b.drug ?? "препарат не указан"}` });
    return { id: -memory.treatments.length, milk_release: release,
      message: release ? `Молоко коровы инв. ${p?.animal.inv_no ?? id} не сдавать в общий танк до ${ru(release)}` : "Запись внесена" };
  }
  const iss = path.match(/^\/api\/issues\/(\d+)\/resolve$/);
  if (iss) memory.resolved.set(+iss[1], memory.issueCode.get(+iss[1]) ?? "");
  if (path.match(/^\/api\/(animals\/\d+\/|issues\/\d+\/|campaign)/)) {
    memory.audit.unshift({ at: new Date().toISOString().slice(0, 19), user: who, role: user?.role_label ?? "", action: "запись",
      animal_id: null, animal: "", summary: "Запись принята" });
    return { ok: true, message: "Запись принята" };
  }
  throw new ApiError(503, DEMO_WRITE);
}

/** Mirror of backend/app/domain/body.py (sites, mapping, per-animal map) — keep the two in step. */

export type SiteCode = "udder_fl" | "udder_fr" | "udder_rl" | "udder_rr" | "udder" | "hoof_fl" | "hoof_fr" | "hoof_rl" | "hoof_rr" | "hoof" | "uterus" | "metabolic" | "other";
export type BodySite = { code: SiteCode; label: string; short: string; pos: [number, number, number]; group: string; count: number; last: string; items: { date: string; diagnosis: string; drug: string | null; vet: string | null }[] };
export type BodyMap = { sites: BodySite[]; warnings: { site: string; level: "critical" | "info"; text: string }[]; total: number };

export const SITES: Record<SiteCode, { label: string; short: string; pos: [number, number, number]; group: string }> = {
  udder_fl: { label: "Вымя: передняя левая четверть", short: "ПЛ четверть", pos: [0.58, 0.3, 0.31], group: "udder" },
  udder_fr: { label: "Вымя: передняя правая четверть", short: "ПП четверть", pos: [0.42, 0.3, 0.31], group: "udder" },
  udder_rl: { label: "Вымя: задняя левая четверть", short: "ЗЛ четверть", pos: [0.58, 0.31, 0.22], group: "udder" },
  udder_rr: { label: "Вымя: задняя правая четверть", short: "ЗП четверть", pos: [0.42, 0.31, 0.22], group: "udder" },
  udder: { label: "Вымя: четверть не записана", short: "вымя, четверть?", pos: [0.5, 0.27, 0.265], group: "udder" },
  hoof_fl: { label: "Копыто: передняя левая", short: "ПЛ нога", pos: [0.62, 0.04, 0.74], group: "hoof" },
  hoof_fr: { label: "Копыто: передняя правая", short: "ПП нога", pos: [0.38, 0.04, 0.74], group: "hoof" },
  hoof_rl: { label: "Копыто: задняя левая", short: "ЗЛ нога", pos: [0.62, 0.04, 0.17], group: "hoof" },
  hoof_rr: { label: "Копыто: задняя правая", short: "ЗП нога", pos: [0.38, 0.04, 0.17], group: "hoof" },
  hoof: { label: "Копыта: нога не записана", short: "нога?", pos: [0.5, 0.06, 0.46], group: "hoof" },
  uterus: { label: "Матка, послед, стельность", short: "матка", pos: [0.5, 0.62, 0.14], group: "repro" },
  metabolic: { label: "Обмен веществ (кетоз, кальций)", short: "обмен", pos: [0.5, 0.55, 0.45], group: "metabolic" },
  other: { label: "Другое", short: "другое", pos: [0.5, 0.75, 0.5], group: "other" },
};

const SIDES: [string, SiteCode, SiteCode][] = [
  ["передняя левая", "udder_fl", "hoof_fl"], ["передняя правая", "udder_fr", "hoof_fr"],
  ["задняя левая", "udder_rl", "hoof_rl"], ["задняя правая", "udder_rr", "hoof_rr"],
];
export const QUARTER_SITES: SiteCode[] = ["udder_fl", "udder_fr", "udder_rl", "udder_rr"];
export const LEG_SITES: SiteCode[] = ["hoof_fl", "hoof_fr", "hoof_rl", "hoof_rr"];
export const HOOF_DIAG = ["Ламинит", "Пододерматит", "Язва подошвы", "Болезнь Мортелларо", "Хромота"];

export function categoryOf(diagnosis: string): string {
  const d = diagnosis.toLowerCase();
  if (d.includes("мастит")) return "mastitis";
  if (HOOF_DIAG.some((h) => d.includes(h.toLowerCase())) || d.includes("копыт")) return "hoof";
  if (["эндометрит", "послед", "стельн", "аборт"].some((x) => d.includes(x))) return "reproductive";
  if (["кетоз", "кальци", "парез"].some((x) => d.includes(x))) return "metabolic";
  return "other";
}

export function siteOf(category: string | null, detail: string | null): SiteCode {
  const d = (detail ?? "").toLowerCase();
  if (category === "mastitis") return SIDES.find(([s]) => d.includes(s))?.[1] ?? "udder";
  if (category === "hoof") return SIDES.find(([s]) => d.includes(s))?.[2] ?? "hoof";
  if (category === "reproductive") return "uterus";
  if (category === "metabolic") return "metabolic";
  return "other";
}

export function detailFor(site: SiteCode | null | undefined): string | null {
  const row = SIDES.find(([, u, h]) => u === site || h === site);
  if (!row) return null;
  return site!.startsWith("udder") ? `четверть: ${row[0]}` : `нога: ${row[0]}`;
}

type T = { date: string; diagnosis: string; category: string | null; detail: string | null; drug: string | null; vet: string | null };
export function bodyMap(treatments: T[]): BodyMap {
  const by = new Map<SiteCode, T[]>();
  for (const t of treatments) {
    const c = siteOf(t.category, t.detail);
    by.set(c, [...(by.get(c) ?? []), t]);
  }
  const sites: BodySite[] = [...by.entries()].map(([code, items]) => {
    const sorted = [...items].sort((a, b) => String(b.date).localeCompare(String(a.date)));
    return { code, ...SITES[code], count: items.length, last: sorted[0].date,
      items: sorted.map((t) => ({ date: t.date, diagnosis: t.diagnosis, drug: t.drug, vet: t.vet })) };
  }).sort((a, b) => b.count - a.count || a.code.localeCompare(b.code));
  const warnings: BodyMap["warnings"] = [];
  for (const s of sites) {
    if (s.group === "udder" && s.code !== "udder" && s.count >= 2)
      warnings.push({ site: s.code, level: "critical", text: `Мастит ${s.count} раза в одной четверти (${s.short}) — риск атрофии четверти. Из-за атрофии четверти на комплексе уже выбыло 54 коровы.` });
    if (s.code === "hoof")
      warnings.push({ site: "hoof", level: "info", text: `Копыта: ${s.count} лечений без указания ноги — нельзя понять, повторяется ли одна и та же нога.` });
  }
  return { sites, warnings, total: treatments.length };
}

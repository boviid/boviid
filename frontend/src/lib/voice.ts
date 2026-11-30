// The voice phrase parser for the serverless demo — the same rules as backend/app/services/voice.py,
// fed with the farm's drug usage, bulls and groups exported with the snapshot.

type Drug = { drug: string; dose: string | null; route: string | null; course_days: number | null; withdrawal_days: number; uses: number };
export type VoiceData = { as_of: string; catalogue: Record<string, Drug>; usual: Record<string, string>;
  bulls: { code: string; name: string }[]; groups: { code: string; name: string }[] };
type Row = { id: number; inv_no: number | null; name: string | null; inzh: string | null; status: string };

const HUNDREDS: Record<string, number> = { сто: 100, двести: 200, триста: 300, четыреста: 400, пятьсот: 500, шестьсот: 600, семьсот: 700, восемьсот: 800, девятьсот: 900 };
const TEENS: Record<string, number> = { одиннадцать: 11, двенадцать: 12, тринадцать: 13, четырнадцать: 14, пятнадцать: 15, шестнадцать: 16, семнадцать: 17, восемнадцать: 18, девятнадцать: 19 };
const TENS: Record<string, number> = { двадцать: 20, тридцать: 30, сорок: 40, пятьдесят: 50, шестьдесят: 60, семьдесят: 70, восемьдесят: 80, девяносто: 90 };
const UNITS: Record<string, number> = { один: 1, одна: 1, два: 2, две: 2, три: 3, четыре: 4, пять: 5, шесть: 6, семь: 7, восемь: 8, девять: 9, десять: 10 };
const DIAGNOSIS: [string, string][] = [["мастит", "Мастит"], ["эндометрит", "Эндометрит"], ["послед", "Задержание последа"], ["кетоз", "Кетоз"],
  ["ламинит", "Ламинит"], ["хромот", "Хромота"], ["мортелларо", "Болезнь Мортелларо"], ["язва", "Язва подошвы"], ["пододерматит", "Пододерматит"],
  ["гипокальц", "Гипокальциемия"], ["парез", "Родильный парез"], ["аборт", "Прерывание стельности"], ["прерывани", "Прерывание стельности"]];
const QUARTERS: [string, string, string][] = [["задн", "лев", "з/л"], ["задн", "прав", "з/п"], ["передн", "лев", "п/л"], ["передн", "прав", "п/п"]];
const DRUGS: [string, string][] = [["кобактан", "Кобактан 2,5%"], ["мастиет", "Мастиет форте"], ["мастиэт", "Мастиет форте"], ["окситоцин", "Окситоцин"],
  ["метромакс", "Метромакс"], ["пропиленгликол", "Пропиленгликоль"], ["глицерин", "Пропиленгликоль"], ["флунекс", "Флунекс + расчистка"],
  ["нитокс", "Расчистка копыт + Нитокс 200"], ["борглюконат", "Кальция борглюконат 20%"], ["кальци", "Кальция борглюконат 20%"], ["повязк", "Обработка копыта, повязка"]];
const VACCINES: [string, string][] = [["ящур", "Вакцинация против ящура"], ["сибирск", "Вакцинация против сибирской язвы"],
  ["ирт", "Вакцинация против ИРТ, ВД, ПГ-3"], ["бруцел", "Исследование на бруцеллёз"], ["туберкул", "Туберкулинизация"], ["лейкоз", "Исследование на лейкоз"]];

const clean = (t: string) => t.toLowerCase().replace(/^[,.]+|[,.]+$/g, "");
const key = (t: string) => t.toLowerCase().replace(/ё/g, "е").replace(/[^0-9a-zа-яәіңғүұқөһ]/g, "");

export function wordsToNumbers(text: string): string {
  const tok = text.split(/\s+/).filter(Boolean);
  const out: string[] = [];
  let i = 0;
  while (i < tok.length) {
    const t = clean(tok[i]);
    if (t === "тысяча" || t === "тысячи" || t === "две" || t in HUNDREDS || t in TENS || t in TEENS || t in UNITS) {
      let total = 0, j = i;
      if (clean(tok[j]) === "две" && j + 1 < tok.length && tok[j + 1].toLowerCase().startsWith("тысяч")) { total += 2000; j += 2; }
      else if (["тысяча", "тысячи"].includes(clean(tok[j]))) { total += 1000; j += 1; }
      for (const table of [HUNDREDS, TENS, TEENS, UNITS]) {
        if (j < tok.length && clean(tok[j]) in table) {
          total += table[clean(tok[j])];
          j += 1;
          if (table === TEENS) break;
        }
      }
      if (j > i) { out.push(String(total)); i = j; continue; }
    }
    out.push(tok[i]);
    i += 1;
  }
  return out.join(" ");
}

const addDays = (iso: string, n: number) => { const d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const ru = (iso: string) => iso.split("-").reverse().join(".");

export function parseVoice(text: string, data: VoiceData, animals: Row[]) {
  const raw = text.trim();
  const norm = wordsToNumbers(raw);
  const low = norm.toLowerCase().replace(/ё/g, "е");
  const rec: string[] = [];
  let animal: { id: number; inv_no: number | null; name: string | null; inzh: string | null } | null = null;
  let unknown: number | null = null;
  const mInv = low.match(/(?:инв\S*|номер|№|корова|тел\S*|нетел\S*|бычок)?\s*(\d{3,5})(?!\d)/);
  if (mInv) {
    const inv = +mInv[1];
    const a = animals.find((x) => x.inv_no === inv && x.status === "active");
    if (a) { animal = { id: a.id, inv_no: a.inv_no, name: a.name, inzh: a.inzh }; rec.push(`животное: инв. ${inv}`); }
    else unknown = inv;
  }
  let when = data.as_of;
  if (low.includes("позавчера")) when = addDays(when, -2);
  else if (low.includes("вчера")) when = addDays(when, -1);

  let kind = "treatment";
  if (/осемен/.test(low)) kind = "insemination";
  else if (/перев\S*|в групп/.test(low)) kind = "movement";
  else if (/вакцин|привив|исследован|туберкулин|взяли кровь/.test(low)) kind = "vet_action";

  const result: Record<string, unknown> = { text: raw, normalized: norm, kind, animal, date: when, unknown_inv: unknown };
  if (kind === "treatment") {
    const diag = DIAGNOSIS.find(([k]) => low.includes(k))?.[1] ?? null;
    const quarter = QUARTERS.find(([a, b]) => low.includes(a) && low.includes(b))?.[2] ?? null;
    const diagText = diag === "Мастит" && quarter ? `Мастит (${quarter} четв.)` : diag;
    const said = DRUGS.find(([k]) => low.includes(k))?.[1];
    let drug = said ? data.catalogue[said] ?? null : null;
    if (!drug && diag && data.usual[diag]) {
      drug = data.catalogue[data.usual[diag]] ?? null;
      if (drug) rec.push(`препарат не назван — подставлен обычный для диагноза: ${drug.drug}`);
    }
    const mDays = low.match(/(\d{1,2})\s*(дн|день|дня|суток|сут)/);
    const course = mDays ? +mDays[1] : null;
    if (diag) rec.push(`диагноз: ${diagText}`);
    if (drug) rec.push(`препарат: ${drug.drug} (${drug.dose}, ${drug.route})`);
    const fields = { diagnosis: diagText, drug: drug?.drug ?? null, dose: drug?.dose ?? null, route: drug?.route ?? null,
      course_days: course ?? drug?.course_days ?? 1, withdrawal_days: drug?.withdrawal_days ?? 0 };
    if (course) rec.push(`курс: ${course} дн.`);
    if (fields.withdrawal_days) rec.push(`молоко в стоп-лист до ${ru(addDays(when, fields.course_days + fields.withdrawal_days))}`);
    result.fields = fields;
    result.missing = ([["животное", animal], ["диагноз", diag], ["препарат", drug]] as [string, unknown][]).filter(([, v]) => !v).map(([k]) => k);
  } else if (kind === "insemination") {
    const bull = data.bulls.find((b) => key(low).includes(key(b.name)) || low.includes(b.code.toLowerCase())) ?? null;
    result.fields = { bull_code: bull?.code ?? null, sexed_semen: low.includes("сексир"), heat_detection: low.includes("синхрон") ? "синхронизация" : "наблюдение" };
    if (bull) rec.push(`бык: ${bull.name}`);
    result.missing = ([["животное", animal], ["бык", bull]] as [string, unknown][]).filter(([, v]) => !v).map(([k]) => k);
  } else if (kind === "movement") {
    let group: { code: string; name: string } | null = null;
    for (const g of data.groups) { const stem = key(g.name).slice(0, 6); if (stem && key(low).includes(stem)) group = g; }
    if (low.includes("сухост") || low.includes("запуск")) group = data.groups.find((g) => g.code === "dry") ?? group;
    if (low.includes("госпитал") || low.includes("лечени")) group = data.groups.find((g) => g.code === "hospital") ?? group;
    result.fields = { to_group: group?.code ?? null, reason: low.includes("запуск") ? "запуск" : null };
    if (group) rec.push(`в группу: ${group.name}`);
    result.missing = ([["животное", animal], ["группа", group]] as [string, unknown][]).filter(([, v]) => !v).map(([k]) => k);
  } else {
    let action = VACCINES.find(([k]) => low.includes(k))?.[1] ?? null;
    if (!action && low.includes("язв") && low.includes("сибир")) action = "Вакцинация против сибирской язвы";
    const res = /положит|плюс/.test(low) ? "positive" : /отриц|минус/.test(low) ? "negative" : null;
    result.fields = { action, result: res };
    if (action) rec.push(`мероприятие: ${action}`);
    result.missing = ([["животное", animal], ["мероприятие", action]] as [string, unknown][]).filter(([, v]) => !v).map(([k]) => k);
  }
  result.recognized = rec;
  return result;
}

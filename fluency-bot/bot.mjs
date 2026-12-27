// Fluency Bot — AI tutor of Mr. Fluency Academy (teacher: Mr. Ali Al Hasawi), running on GitHub Actions.
// Each run lasts ~50 minutes: every 20 s it reads new messages from Fluency Hub, gives bilingual feedback,
// posts the daily questions, watches new class videos for the homework, and runs the weekly check-in.
import { GoogleGenAI, createPartFromUri } from "@google/genai";
import fs from "node:fs";
import { execFileSync } from "node:child_process";

const HUB = (process.env.HUB_URL || "https://mrfluency.higgsfield.app").replace(/\/$/, "");
const RUN_MINUTES = Number(process.env.RUN_MINUTES || 50);
const DRY = process.env.DRY === "1";               // local test: print instead of posting
const DAY = 86_400_000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const local = () => new Date(Date.now() + 3 * 3600_000);   // Baghdad time
const todayStr = () => local().toISOString().slice(0, 10);

// ---------------- hub access: GitHub's signed token proves this run is the real bot ----------------
let tok = { v: "", at: 0 };
async function bearer() {
  if (process.env.HUB_TOKEN) return process.env.HUB_TOKEN;  // local testing only
  if (tok.v && Date.now() - tok.at < 4 * 60_000) return tok.v;
  const r = await fetch(`${process.env.ACTIONS_ID_TOKEN_REQUEST_URL}&audience=mrfluency-hub`, { headers: { Authorization: `bearer ${process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN}` } });
  if (!r.ok) throw new Error("oidc " + r.status);
  tok = { v: (await r.json()).value, at: Date.now() };
  return tok.v;
}
const WRITES = new Set(["send", "hw_save", "feedback", "speaker_add", "bot_kv_set"]);
async function hub(op, params = {}, body) {
  if (DRY && op === "bot_kv") return { kv: {} };
  if (DRY && WRITES.has(op)) { if (op !== "bot_kv_set") log(`[DRY ${op}]`, JSON.stringify(body).slice(0, 1500)); return { ok: true, id: "dry" }; }
  for (let attempt = 0; ; attempt++) {
    try {
      const r = await fetch(`${HUB}/api/hub?${new URLSearchParams({ op, ...params })}`, {
        method: body === undefined ? "GET" : "POST",
        headers: { Authorization: `Bearer ${await bearer()}`, ...(body === undefined ? {} : { "content-type": "application/json" }) },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      if (!r.ok) throw Object.assign(new Error(`hub ${op} ${r.status} ${(await r.text().catch(() => "")).slice(0, 200)}`), { status: r.status });
      return await r.json();
    } catch (e) {
      if (attempt >= 2 || (e.status && e.status < 500 && e.status !== 429)) throw e;   // keep the connection: retry network blips
      await sleep(3000 * (attempt + 1));
    }
  }
}
async function fetchFile(key) {
  const r = await fetch(`${HUB}/api/hub?op=file&k=${encodeURIComponent(key)}`, { headers: { Authorization: `Bearer ${await bearer()}` } });
  if (!r.ok) throw new Error("file fetch " + r.status);
  return r;
}

// ---------------- the bot's memory, kept in the hub ----------------
const store = {
  cache: new Map(),
  async get(k, opt) {
    if (!this.cache.has(k)) { const j = await hub("bot_kv", { keys: k }); this.cache.set(k, j.kv?.[k] ?? null); }
    const v = this.cache.get(k);
    if (v == null) return null;
    if (opt?.type === "json") { try { return JSON.parse(v); } catch { return null; } }
    return v;
  },
  async set(k, v) { this.cache.set(k, String(v)); await hub("bot_kv_set", {}, { set: { [k]: String(v) } }); },
  async setJSON(k, v) { return this.set(k, JSON.stringify(v)); },
  async del(k) { this.cache.set(k, null); await hub("bot_kv_set", {}, { del: [k] }); },
  async list(prefix) {
    const j = await hub("bot_kv", { prefix });
    for (const [k, v] of Object.entries(j.kv || {})) this.cache.set(k, v);
    return Object.keys(j.kv || {});
  },
};

// ---------------- Gemini on Mr. Ali's key, with fallback between models ----------------
let GKEY = process.env.GEMINI_KEY || "";
const gemini = () => new GoogleGenAI({ apiKey: GKEY });
const MODELS = (process.env.BOT_MODELS || "gemini-3.5-flash,gemini-3.5-flash-lite,gemini-3.8-flash,gemini-3.7-flash,gemini-3.6-flash").split(",").map((x) => x.trim()).filter(Boolean);
const resting = new Map();
async function generate(contents, config = {}, timeoutMs = 45_000) {
  if (!GKEY) throw new Error("gemini_unavailable: no key");
  let last = null;
  for (const model of MODELS) {
    if ((resting.get(model) ?? 0) > Date.now()) continue;
    const cfg = { ...config };
    if (/lite/.test(model)) delete cfg.thinkingConfig; else cfg.thinkingConfig = { thinkingBudget: 0 };
    try {
      const res = await Promise.race([
        gemini().models.generateContent({ model, contents, config: cfg }),
        new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), timeoutMs)),
      ]);
      const t = String(res?.text || "").trim();
      if (t) return t;
      last = new Error("empty answer");
    } catch (e) {
      last = e;
      const m = String(e);
      resting.set(model, Date.now() + (/429|RESOURCE_EXHAUSTED|quota/i.test(m) ? 60 * 60_000 : /404|not found|no longer available/i.test(m) ? 24 * 3600_000 : 30_000));
      log("model failed", model, m.slice(0, 140));
    }
  }
  throw new Error("gemini_unavailable: " + String(last).slice(0, 200));
}
const ask = (system, user, maxTokens = 500) => generate(user, { systemInstruction: system, maxOutputTokens: maxTokens * 3, temperature: 0.8 });
const parseJSON = (raw) => JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1));

const PERSONA = `You are "Fluency Bot", the friendly AI English tutor of Mr. Fluency Academy in Basra, Iraq. You help the teacher, Mr. Ali Al Hasawi (الأستاذ علي الحساوي), who reads the groups and follows every student's progress. Students are Arabic speakers learning English (levels A0–C2, IELTS, Business English).
Rules: warm, encouraging, simple English that matches the student's level. Gently correct one or two English mistakes when you see them. No markdown, no bullet symbols, at most one emoji. Never invent facts about the academy (fees, dates, certificates): tell the student to ask Mr. Ali. Never say you are human.
Every reply and every piece of feedback is BILINGUAL: first the English, then a blank line, then the same message in clear, natural Arabic (Modern Standard Arabic that Iraqi students understand). Keep English words that are being corrected (✗ … → ✓ …) in English in both parts. Only write a ✗ → ✓ line for a real mistake — never one where both sides are the same; if there is no mistake, praise a good phrase instead.`;
const FOLLOW = "👨‍🏫 Mr. Ali is following your progress. · الأستاذ علي يتابع تقدّمك.";
const PRIVATE = "💬 You can message Mr. Ali privately (text or voice) from the 💬 button. · يمكنك مراسلة الأستاذ علي على الخاص (نص أو صوت) من زر 💬.";

const levelOf = (m) => m.room_level || m.room_name || "mixed level";
const isQuestion = (t) => /[?؟]/.test(t);
const first = (n) => String(n || "").split(" ")[0];

// ---------------- messages ----------------
async function audioPart(fileKey) {
  const r = await fetchFile(fileKey);
  const mime = (r.headers.get("content-type") || "audio/webm").split(";")[0];
  const buf = Buffer.from(await r.arrayBuffer());
  if (buf.length > 15 * 1024 * 1024) throw new Error("audio too large");
  return { inlineData: { mimeType: mime, data: buf.toString("base64") } };
}
async function transcribe(fileKey) {
  const t = await generate([{ role: "user", parts: [await audioPart(fileKey), { text: "Transcribe exactly what the speaker says (English, maybe some Arabic). Keep their grammar mistakes. Reply with the transcript only. If nothing is audible reply: (silence)" }] }], {}, 60_000);
  return t && !/^\(silence\)$/i.test(t.trim()) ? t : null;
}
async function history(roomId, toUser) {
  try {
    const j = await hub("msgs", { room: roomId, since: "0" });
    let rows = j.msgs;
    if (roomId === "bot" && toUser) rows = rows.filter((m) => m.user_id === toUser || m.to_user === toUser);
    return rows.filter((m) => m.kind !== "sys").slice(-10).map((m) => `${m.user_name || "Someone"}: ${["text", "question", "feedback"].includes(m.kind) ? m.body : "[" + m.kind + "]"}`).join("\n");
  } catch { return ""; }
}
const sometimes = (p) => Math.random() < p;
async function answer(m, text) {
  const ctx = await history(m.room_id, m.room_id === "bot" ? m.user_id : undefined);
  const reply = await ask(PERSONA, `Chat: ${m.room_name} (level: ${levelOf(m)}).\nRecent messages:\n${ctx}\n\nReply now to ${first(m.user_name)}'s message: "${text}"\nEnglish part max 80 words, then the Arabic. End the English part with one short follow-up question when it helps the student practise.`, 700);
  if (!reply) return;
  await hub("send", {}, { room: m.room_id, text: reply, reply_to: m.id, ...(m.room_id === "bot" ? { to_user: m.user_id } : {}) });
}
function feedbackText(en, ar, withFollow) {
  return [String(en || "").trim(), String(ar || "").trim(), withFollow ? FOLLOW : ""].filter(Boolean).join("\n\n");
}
/** Listens to the voice message itself; replies with encouragement AND feedback in English and Arabic. */
async function voiceFeedback(m, question) {
  const ielts = /ielts/i.test(levelOf(m));
  const name = first(m.user_name);
  const raw = await generate([{ role: "user", parts: [await audioPart(m.file_key), { text: `Listen carefully to this voice message from ${name}, an Arabic-speaking English student (level: ${levelOf(m)}).${question ? ` They are answering this question: "${question}".` : ""}
Return ONLY JSON: {"audible": true|false, "transcript": "...", "feedback_en": "...", "feedback_ar": "..."}
- audible: false ONLY if there is no speech at all (silence or pure noise). Accents, short answers, quiet voices, Arabic words or mistakes are still audible: true.
- transcript: exactly what they said, keeping their mistakes.
- feedback_en (plain text, max 90 words, warm, by first name): start with sincere encouragement about something specific they did well; then ${ielts ? '"Band: X.X" (estimated IELTS speaking band) with one reason' : '"Score: X/10" with one reason'}; then up to 3 lines like "✗ wrong words → ✓ correct words"; then "Tip:" one practical tip; end by encouraging them to keep sending voice messages 🎤.
- feedback_ar: the same feedback in clear Arabic (keep the ✗ → ✓ English examples in English, keep the score).` }] }],
    { systemInstruction: PERSONA, maxOutputTokens: 2400, temperature: 0.6, responseMimeType: "application/json" }, 90_000);
  let j;
  try { j = parseJSON(raw); } catch {
    const field = (k) => { const mm = raw.match(new RegExp(`"${k}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)`, "s")); return mm ? mm[1].replace(/\\n/g, "\n").replace(/\\"/g, '"').replace(/\\\\/g, "\\") : ""; };
    j = { audible: !/"audible"\s*:\s*false/.test(raw), transcript: field("transcript"), feedback_en: field("feedback_en"), feedback_ar: field("feedback_ar") };
  }
  if (j?.audible === false && !String(j?.transcript || "").trim()) return null;
  if (!String(j?.feedback_en || "").trim()) throw new Error("gemini_unavailable: no feedback text");
  await hub("send", {}, { room: m.room_id, kind: "feedback", text: feedbackText(j.feedback_en, j.feedback_ar, m.room_id !== "bot" && sometimes(0.35)), reply_to: m.id, ...(m.room_id === "bot" ? { to_user: m.user_id } : {}) });
  return String(j?.transcript || "").trim() || "(voice message)";
}
async function textFeedback(m, text, question) {
  const ielts = /ielts/i.test(levelOf(m));
  const fb = await ask(PERSONA, `${first(m.user_name)} typed this message in the class group (level: ${levelOf(m)}).${question ? ` Today's question was: "${question}".` : ""}
Message: "${text}"
Write the English part (plain text, max 70 words, warm, by first name):
1) Answer or react to what they said in one short sentence (if they asked something, answer it).
2) If there are English mistakes, up to 2 lines like: ✗ wrong words → ✓ correct words. If it is already correct, praise one good phrase.
3) End with this idea in your own words: please send your answer as a voice message 🎤 so you practise speaking${ielts ? " (speaking is half of the IELTS score)" : ""}.
Then a blank line and the same message in Arabic.`, 500);
  if (fb) await hub("send", {}, { room: m.room_id, kind: "feedback", text: fb + (sometimes(0.25) ? "\n\n" + FOLLOW : ""), reply_to: m.id });
}
async function homeworkFeedback(s) {
  let text = s.body && s.body !== "(voice note)" ? s.body : "";
  if (s.file_key) { const t = await transcribe(s.file_key); if (t) text = (text ? text + "\n" : "") + t; }
  if (!text) return;
  const fb = await ask(PERSONA, `Mark this homework. Level: ${s.room_level || "mixed"}. Task: "${s.title}${s.details ? " — " + s.details : ""}".\nStudent ${first(s.user_name)}'s ${s.file_key ? "spoken answer (transcript)" : "answer"}: "${text}"\nEnglish part, plain text, max 90 words: first line "Score: X/10 — " plus one encouraging sentence with their first name; then up to 3 corrections like "✗ ... → ✓ ..."; then "Tip: ..." with one practical tip. Then a blank line and the same feedback in Arabic.`, 700);
  const score = Number((fb.match(/Score:\s*(\d+)/i) || [])[1]);
  await hub("feedback", {}, { id: s.id, text: fb.replace(/^Score:\s*\d+\s*\/\s*10\s*[—-]?\s*/i, ""), score: Number.isFinite(score) ? score : null });
}

async function handleMessage(m, questions) {
  if (["owner", "admin", "teacher"].includes(m.user_role) && m.room_id !== "bot") return; // Mr. Ali speaks for himself
  if (m.room_kind === "news" || m.room_kind === "dm") return;                             // private chats are between the student and Mr. Ali
  const isVoice = m.kind === "voice";
  if (m.room_id === "bot") {
    if (isVoice) {
      const t = await voiceFeedback(m);
      if (t === null) return void (await hub("send", {}, { room: "bot", to_user: m.user_id, reply_to: m.id, text: "Your voice message seems to be silent 🙏 Please check your microphone and record it again.\n\nيبدو أن رسالتك الصوتية صامتة 🙏 تأكّد من الميكروفون وسجّلها مرة أخرى." }));
      if (isQuestion(t)) await answer(m, t);
    } else if (m.kind === "text") { if (wantsPractice(m.body || "")) await privatePractice(m); else await answer(m, m.body || ""); }
    return;
  }
  if (m.room_kind !== "group" || m.to_user) return;
  if (!["text", "voice"].includes(m.kind)) return;
  const capKey = `cap/${todayStr()}/${m.user_id}`;
  const used = Number((await store.get(capKey)) || 0);
  if (used >= 40) return;
  await store.set(capKey, String(used + 1));
  const q = (m.reply_to && questions.get(m.reply_to)) || [...questions.values()].find((v) => v.room === m.room_id && v.day === todayStr());
  try {
    if (isVoice) {
      const t = await voiceFeedback(m, q?.body);
      if (t === null) await hub("send", {}, { room: m.room_id, reply_to: m.id, text: `${first(m.user_name)}, your voice message seems to be silent 🙏 Please check your microphone and record it again — I'd love to hear you!\n\nيبدو أن رسالتك الصوتية صامتة 🙏 تأكّد من الميكروفون وسجّلها مرة أخرى — أحبّ أن أسمعك!` });
    } else await textFeedback(m, m.body || "", q?.body);
  } catch (e) { await store.set(capKey, String(used)); throw e; }
}

// ---------------- lessons → listening + speaking practice ----------------
async function buildPractice(pr) {
  const qs = (pr.questions || []).slice(0, 8).map((q, i) => `${i + 1}. ${q.prompt}${q.options?.length ? " [" + q.options.map((o) => (o.correct ? "*" : "") + o.text).join(" | ") + "]" : ""}${q.explanation ? " — " + String(q.explanation).slice(0, 120) : ""}`).join("\n");
  const raw = await ask("You write short English practice material for Arabic-speaking students. Reply with JSON only.", `Create a short listening + speaking practice for the class "${pr.room_name}" (level ${pr.level || pr.lesson?.cefr || "mixed"}), based on this lesson from Mr. Fluency Academy's course:
Lesson: ${pr.lesson?.title}
Lesson quiz questions (correct option marked *):
${qs || "(none)"}

Return ONLY JSON: {"passage": "...", "questions": ["...","...","..."], "tip": "..."}
- passage: a natural spoken text that a teacher reads aloud using the lesson's vocabulary/grammar. Length: A0–A1 30–50 words with very simple sentences; A2–B1 60–90 words; B2–C2 and IELTS/Business 90–130 words. No Arabic.
- questions: exactly 3 — two listening questions about the passage and one personal speaking question. Students answer by voice.
- tip: one short tip with 2 useful words or phrases from the lesson, followed by its Arabic translation.`, 700);
  const j = parseJSON(raw);
  if (!j.passage || !Array.isArray(j.questions)) throw new Error("bad practice json");
  return j;
}
const shortTitle = (t) => String(t || "").split("·").pop().trim().slice(0, 70);

function profileFor(g) {
  const t = `${g.level || ""} ${g.name || ""} ${g.id || ""}`.toLowerCase();
  if (/ielts/.test(t)) return { key: "IELTS", rate: 0.95, style: `IELTS Speaking test practice (aim: band 6.5–7.5). Rotate the three parts by day: Part 1 = 2 short personal questions on a familiar topic; Part 2 = a full cue card ("Describe a ... You should say: ... and explain why ...") with "You have 1 minute to prepare and should speak for 1 to 2 minutes"; Part 3 = 2 abstract discussion questions linked to a Part 2 topic. Use the examiner's natural wording. Natural speed.` };
  if (/business|biz/.test(t)) return { key: "Business", rate: 0.9, style: "Business English at about B1–B2: workplace situations (meetings, emails, phone calls, presenting, negotiating, customers, the oil & gas sector in Basra). One realistic scenario and one clear question. Clear, professional, moderate speed." };
  const lv = (t.match(/\b(a0|a1|a2|b1|b2|c1|c2)\b/) || [])[1]?.toUpperCase() || "B1";
  const P = {
    A0: { key: "A0", rate: 0.62, style: "Absolute beginner (A0): 1–2 very short sentences, 3–6 words each, only the most common words, present simple, I/you. Ask a yes/no or one-word-answer question. Say it slowly and clearly, then repeat the question once." },
    A1: { key: "A1", rate: 0.7, style: "Beginner (A1): 2–3 short sentences, everyday words, present simple / can / there is. One simple personal question about daily life, family, likes, routine. Speak slowly and repeat the question once." },
    A2: { key: "A2", rate: 0.8, style: "Elementary (A2): 2–3 sentences, common words, past simple and going to are fine. One personal question asking for 2–3 sentences." },
    B1: { key: "B1", rate: 0.88, style: "Intermediate (B1): 2–4 sentences. One question asking for an opinion, experience or explanation with a reason. Expect a 30–45 second answer." },
    B2: { key: "B2", rate: 0.95, style: "Upper-intermediate (B2): a short situation, then one question that asks the student to argue, compare or speculate. Expect about 1 minute." },
    C1: { key: "C1", rate: 1.0, style: "Advanced (C1): a nuanced prompt with idiomatic, precise vocabulary. Ask the student to evaluate, justify and give examples. Natural speed. Expect 1–2 minutes." },
    C2: { key: "C2", rate: 1.05, style: "Proficiency (C2): sophisticated, idiomatic language, a subtle or debatable issue; ask for a structured argument with counter-arguments. Full natural speed." },
  };
  return P[lv] || P.B1;
}

const SLOTS = [{ id: "am", at: process.env.BOT_MORNING || "09:00", hello: "Good morning" }, { id: "pm", at: "", hello: "Good evening" }];
const nameList = (names) => {
  const n = [...new Set(names.map((x) => String(x || "").split(" ")[0]).filter((x) => /\p{L}{2,}/u.test(x)))]; // skip phone numbers and stray initials
  if (!n.length) return "everyone";
  if (n.length > 12) return n.slice(0, 12).join(", ") + " and everyone";
  return n.length === 1 ? n[0] : n.slice(0, -1).join(", ") + " and " + n[n.length - 1];
};
async function latinNames(names) {
  const firsts = names.map((full) => String(full || "").trim().split(/\s+/)[0]).filter(Boolean);
  const arabic = [...new Set(firsts.filter((n) => /[\u0600-\u06FF]/.test(n)))];
  const map = (await store.get("tr/all", { type: "json" })) || {};
  const todo = arabic.filter((n) => !map[n]);
  if (todo.length) {
    try {
      const j = parseJSON(await ask("You transliterate Arabic first names into their usual English spelling.", `Return ONLY JSON mapping each Arabic name to its English spelling, e.g. {"محمد":"Mohammed"}.\nNames: ${todo.join(", ")}`, 200));
      for (const n of todo) if (typeof j[n] === "string" && /^[A-Za-z' -]{2,30}$/.test(j[n].trim())) map[n] = j[n].trim();
      await store.setJSON("tr/all", map);
    } catch { /* names stay as written */ }
  }
  return firsts.map((n) => map[n] || n);
}

async function dailyQuestion(time, plan) {
  const today = plan.today;
  const hhmm = local().toISOString().slice(11, 16);
  for (const slot of SLOTS) {
    const at = slot.id === "pm" ? time : slot.at;
    if (hhmm < at) continue;
    for (const g of plan.groups) {
      const key = `q2/${g.id}/${today}/${slot.id}`;
      if (await store.get(key)) continue;
      if (slot.id === "am" && hhmm >= time) { await store.set(key, "skipped"); continue; }
      if (g.stage === "after") { await store.set(key, "course-ended"); continue; }
      const prof = profileFor(g);
      const held = Number(g.classes_held || 0);
      let lessonTitle = "";
      try { const pr = await hub("practice", { room: g.id, index: String(Math.max(0, held - 1)) }); if (pr.lessons) lessonTitle = pr.lesson?.title || ""; } catch { /* no course content linked */ }
      const homework = await store.get(`clshw/${g.id}`, { type: "json" });
      let reminder = "";
      if (slot.id === "pm") {
        const morning = await store.get(`last/${g.id}`, { type: "json" });
        if (morning?.day === today && morning?.at) {
          try {
            const j = await hub("msgs", { room: g.id, since: String(morning.at) });
            const voiced = new Set(j.msgs.filter((x) => x.kind === "voice" && x.user_id !== "bot").map((x) => String(x.user_name || "").split(" ")[0]));
            const all = [...new Set((g.students || []).map((x) => String(x).split(" ")[0]).filter(Boolean))];
            const missing = all.filter((x) => !voiced.has(x));
            reminder = `Students who answered this morning's question by voice: ${[...voiced].join(", ") || "nobody yet"}. Students who have not answered yet: ${missing.join(", ") || "none"}.`;
          } catch { /* ignore */ }
        }
      }
      const classInfo = held ? `The group has had ${held} of ${g.classes_total || 20} classes so far${g.video_class_today ? " — today's class video was posted today" : ""}.` : "The course classes have not started yet.";
      const raw = await ask(PERSONA + "\nFor this task, write in English only (it is read aloud).", `Write the ${slot.id === "am" ? "MORNING" : "EVENING"} daily speaking question for the class group "${g.name}".
${classInfo}${lessonTitle ? `\nCurrent lesson from Mr. Fluency Academy's course: ${lessonTitle}` : ""}${homework?.en && Date.parse(todayStr()) - Date.parse(homework.day) <= 7 * DAY ? `\nHomework Mr. Ali gave in the last class (class ${homework.class_no}): ${homework.en}` : ""}${g.description ? `\nGroup notes: ${g.description}` : ""}
${reminder ? reminder + "\nIn the evening message, first thank the students who answered (by first name) and kindly remind the others by first name to answer with a voice message, in one or two short sentences, mentioning that Mr. Ali checks who answered." : ""}
Level rules: ${prof.style}
Return ONLY JSON: {"spoken":"...","question":"...","title":"...","model":"...","arabic":"..."}
- spoken: what Fluency Bot says aloud AFTER the greeting (the greeting with the students' names is added automatically — do not greet). ${slot.id === "pm" ? "Start with the thanks/reminder if given, then" : "Give"} one new question connected to the lesson when there is one, and end with: "Reply with a voice message." Pure English, no emojis, no Arabic.
- question: the question alone, as one sentence.
- title: 3–6 word topic label.
- model: a short model answer at this level (1–3 sentences).
- arabic: the question translated into Arabic (one sentence) so beginners understand it.`, 700);
      let j;
      try { j = parseJSON(raw); } catch { continue; }
      if (!j?.spoken) continue;
      const names = await latinNames(g.students || []);
      const body = String(j.spoken).trim().replace(/^(good (morning|evening|afternoon)[^.!?]*[.!?]\s*)+/i, "");
      const h = Number(local().toISOString().slice(11, 13));
      const hello = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
      const spoken = `${hello} ${nameList(names)}! ${body}`;
      const words = spoken.split(/\s+/).length;
      const bankLevel = prof.key === "IELTS" ? "P1" : prof.key === "Business" ? "BIZ" : prof.key;
      const sent = await hub("send", {}, { room: g.id, kind: "voice", text: spoken, meta: { rate: prof.rate, daily: true, slot: slot.id, level: prof.key, bank_level: bankLevel, question: j.question || "", model: j.model || "", title: j.title || "", class: held || undefined, ar: j.arabic || "" }, dur: Math.round((words / 2.4) / prof.rate) });
      if (sent?.id) {
        if (j.arabic && ["A0", "A1", "A2", "B1"].includes(prof.key)) await hub("send", {}, { room: g.id, text: `🇮🇶 ${j.arabic}\n🎤 أجب برسالة صوتية بالإنجليزية.`, reply_to: sent.id });
        await store.set(key, "1");
        await store.setJSON(`last/${g.id}`, { id: sent.id, body: j.question || spoken, room: g.id, day: today, at: Date.now(), slot: slot.id });
      }
      return; // one group per cycle
    }
  }
}

const BANK_LEVELS = [["A0", "A0"], ["A1", "A1"], ["A2", "A2"], ["B1", "B1"], ["B2", "B2"], ["C1", "C1"], ["C2", "C2"], ["BIZ", "Business English (B1-B2 workplace English)"], ["P1", "IELTS Speaking Part 1 (short personal questions)"], ["P2", "IELTS Speaking Part 2 (cue card: Describe ... You should say ... and explain ...)"], ["P3", "IELTS Speaking Part 3 (abstract discussion)"]];
async function growSpeakerBank() {
  for (const [lv, desc] of BANK_LEVELS) {
    const key = `bank2/${todayStr()}/${lv}`;
    if (await store.get(key)) continue;
    const recent = (await store.get(`banktopics/${lv}`, { type: "json" })) || [];
    try {
      const j = parseJSON(await ask("You write speaking-practice material for an English academy. Reply with JSON only.", `Create one NEW speaking-practice topic for Mr. Fluency Academy's Live Speaker, level: ${desc}.
Avoid these recent topics: ${recent.slice(-30).join("; ") || "none"}.
Return ONLY JSON: {"topic":"2-4 words","word":"one key word","phrase":"one useful phrase","tip":"one short grammar or speaking tip","questions":[{"prompt":"...","model":"a model answer at this level","cues":[]}]}
- exactly 5 questions${lv === "P2" ? "; each prompt is a full cue card and cues lists its 3-4 'You should say' points" : "; cues is an empty list"}.
- Language difficulty exactly right for the level. Students are adults and teenagers in Basra, Iraq.`, 1200));
      if (!j?.topic || !Array.isArray(j.questions)) throw new Error("bad");
      await hub("speaker_add", {}, { level: lv, topic: String(j.topic).slice(0, 60), word: j.word, phrase: j.phrase, tip: j.tip, questions: j.questions });
      await store.setJSON(`banktopics/${lv}`, [...recent, String(j.topic)].slice(-60));
      await store.set(key, "1");
    } catch (e) { log("bank failed", lv, String(e).slice(0, 200)); }
    return; // one level per cycle
  }
}

async function scheduledPractice(sc, plan) {
  const every = Number(sc.every) || 2, time = String(sc.time || "18:00");
  try { await dailyQuestion(time, plan); } catch (e) { log("daily question failed", String(e).slice(0, 200)); }
  const l = local();
  const dayIdx = Math.floor(l.getTime() / DAY), today = l.toISOString().slice(0, 10), hhmm = l.toISOString().slice(11, 16);
  if (hhmm < time) return;
  for (const g of plan.groups) {
    if (g.stage === "after") continue;
    const due = g.video_class_today || (g.has_schedule ? !!g.class_today : dayIdx % every === 0);
    if (!due) continue;
    const key = `p/${g.id}/${today}`;
    if (await store.get(key)) continue;
    const index = g.classes_held ? Math.max(0, g.classes_held - 1) : g.has_schedule ? Math.max(0, g.class_today - 1) : Number((await store.get(`ptr/${g.id}`)) || 0);
    const pr = await hub("practice", { room: g.id, index: String(index) });
    if (!pr.lessons) { await store.set(key, "1"); continue; }
    const prof = profileFor(g);
    const p = await buildPractice(pr);
    await hub("send", {}, { room: g.id, kind: "voice", text: p.passage, meta: { lesson: pr.lesson?.title, rate: prof.rate, level: prof.key }, dur: Math.round((p.passage.split(/\s+/).length / 2.4) / prof.rate) });
    await hub("hw_save", {}, {
      room: g.id,
      title: `🎧 Listen & speak — ${g.classes_held ? `Class ${g.classes_held}: ` : g.class_today ? `Class ${g.class_today}: ` : ""}${shortTitle(pr.lesson?.title)}`,
      details: `Listen to Fluency Bot's voice message above (tap ▶, use 1.5× or Text if you need), then answer by voice 🎤:\nاستمع إلى الرسالة الصوتية أعلاه ثم أجب بصوتك 🎤:\n${p.questions.map((q, i) => `${i + 1}. ${q}`).join("\n")}\n\nTip: ${p.tip}`,
      due_at: Date.now() + 2 * DAY,
    });
    if (!g.has_schedule && !g.classes_held) await store.set(`ptr/${g.id}`, String(index + 1));
    await store.set(key, "1");
    return;
  }
}
async function privatePractice(m) {
  const ptrKey = `uptr/${m.user_id}`;
  const ptr = Number((await store.get(ptrKey)) || 0);
  const pr = await hub("practice", { user: m.user_id, room: "b1", index: String(ptr) });
  if (!pr.lessons) return void (await hub("send", {}, { room: "bot", to_user: m.user_id, reply_to: m.id, text: "Mr. Ali hasn't added you to a class group yet, so I don't know your level. Ask me anything, or tell me your level (for example: B1) 🙂\n\nلم يضفك الأستاذ علي إلى مجموعة بعد، لذلك لا أعرف مستواك. اسألني أي شيء أو أخبرني بمستواك (مثلاً: B1) 🙂" }));
  const p = await buildPractice(pr);
  await hub("send", {}, { room: "bot", to_user: m.user_id, kind: "voice", text: p.passage });
  await hub("send", {}, { room: "bot", to_user: m.user_id, kind: "question", text: `🎧 ${shortTitle(pr.lesson?.title)}\nListen to my voice message, then answer by voice 🎤\nاستمع إلى رسالتي الصوتية ثم أجب بصوتك 🎤\n${p.questions.map((q, i) => `${i + 1}. ${q}`).join("\n")}\nTip: ${p.tip}` });
  await store.set(ptrKey, String(ptr + 1));
}
const wantsPractice = (t) => /\b(practi[cs]e|exercise|homework|quiz me|test me)\b|تمرين|تدريب|واجب|اختبرني/i.test(t);

// ---------------- class videos: watch (listen to) the class and remind the homework ----------------
async function downloadTo(key, path) {
  const r = await fetchFile(key);
  const out = fs.createWriteStream(path);
  for await (const chunk of r.body) out.write(chunk);
  await new Promise((res, rej) => out.end((e) => (e ? rej(e) : res())));
  return fs.statSync(path).size;
}
async function watchClasses() {
  const since = Number(await store.get("cls/since")) || Date.now() - 3 * DAY;
  const { classes } = await hub("bot_classes", { since: String(since) });
  for (const c of classes || []) {
    const key = `cls/${c.message_id}`;
    if (await store.get(key)) continue;
    if (!c.file_key) { await store.set(key, "no-file"); continue; }
    const tries = Number((await store.get(`clstry/${c.message_id}`)) || 0);
    if (tries >= 4) { await store.set(key, "gave-up"); continue; }
    await store.set(`clstry/${c.message_id}`, String(tries + 1));
    const base = `/tmp/class-${c.message_id}`;
    try {
      log("watching class", c.room_name, c.class_no);
      const size = await downloadTo(c.file_key, base);
      log("downloaded", Math.round(size / 1e6), "MB");
      execFileSync("ffmpeg", ["-y", "-v", "error", "-i", base, "-vn", "-ac", "1", "-ar", "16000", "-c:a", "libopus", "-b:a", "24k", base + ".ogg"]);
      const ai = gemini();
      let f = await ai.files.upload({ file: base + ".ogg", config: { mimeType: "audio/ogg", displayName: `class-${c.message_id}` } });
      for (let i = 0; f.state === "PROCESSING" && i < 120; i++) { await sleep(5000); f = await ai.files.get({ name: f.name }); }
      if (f.state !== "ACTIVE") throw new Error("file not ready: " + f.state);
      const raw = await generate([{ role: "user", parts: [createPartFromUri(f.uri, f.mimeType), { text: `This is the recording of class ${c.class_no} of ${c.classes_total} for the group "${c.room_name}" (level: ${c.room_level || "see group name"}) at Mr. Fluency Academy. The teacher, Mr. Ali, speaks Arabic and English. Listen to the whole class carefully.
Return ONLY JSON:
{"homework_given": true|false,
 "homework_en": "the homework Mr. Ali gave, exactly and completely in English (pages, exercises, tasks, deadline if he said one) — even if he said it in Arabic",
 "homework_ar": "the same homework in Arabic",
 "due": "deadline if he said one, else empty",
 "summary_en": "3-5 short lines: what was taught in this class (topics, grammar, key vocabulary)",
 "summary_ar": "the same summary in Arabic",
 "key_words": ["up to 6 important English words or phrases from the class"]}
If he did not give homework, homework_given is false and the homework fields are empty. Do not invent homework.` }] }],
        { maxOutputTokens: 4000, temperature: 0.2, responseMimeType: "application/json" }, 300_000);
      ai.files.delete({ name: f.name }).catch(() => {});
      const j = parseJSON(raw);
      const words = Array.isArray(j.key_words) && j.key_words.length ? `\n\n🔑 ${j.key_words.slice(0, 6).join(" · ")}` : "";
      const hw = j.homework_given && String(j.homework_en || "").trim();
      const text = [
        `📚 Class ${c.class_no} of ${c.classes_total} — summary · ملخّص المحاضرة ${c.class_no}`,
        String(j.summary_en || "").trim(), String(j.summary_ar || "").trim(),
        hw ? `📝 Homework from Mr. Ali${j.due ? ` (due: ${j.due})` : ""}:\n${j.homework_en}\n\n📝 واجب الأستاذ علي:\n${j.homework_ar}` : "📝 No homework was given in this class. Review today's words and send a voice message using two of them 🎤\nلم يُعطَ واجب في هذه المحاضرة. راجع كلمات اليوم وأرسل رسالة صوتية تستخدم فيها كلمتين منها 🎤",
        FOLLOW,
      ].filter(Boolean).join("\n\n") + words;
      const sent = await hub("send", {}, { room: c.room_id, text, reply_to: c.message_id });
      if (hw) {
        await hub("hw_save", {}, { room: c.room_id, title: `📝 Class ${c.class_no} homework — Mr. Ali`, details: `${j.homework_en}\n\n${j.homework_ar}${j.due ? `\n\nDue · الموعد: ${j.due}` : ""}`, due_at: Date.now() + 2 * DAY });
        await store.setJSON(`clshw/${c.room_id}`, { en: j.homework_en, ar: j.homework_ar, day: todayStr(), class_no: c.class_no, msg: sent?.id || null });
        await store.setJSON(`clsrem/${c.message_id}`, { room: c.room_id, at: Date.now() + 20 * 3600_000, class_no: c.class_no, en: j.homework_en, ar: j.homework_ar, due: j.due || "" });
      }
      await store.set(key, "1");
    } catch (e) {
      log("class watch failed", c.message_id, String(e).slice(0, 300));
    } finally {
      for (const p of [base, base + ".ogg"]) fs.rmSync(p, { force: true });
    }
    return; // one class per cycle
  }
  if ((classes || []).length && classes.every((c) => store.cache.get(`cls/${c.message_id}`))) await store.set("cls/since", String(Math.max(...classes.map((c) => c.created_at))));
}
async function homeworkReminders(plan) {
  for (const k of await store.list("clsrem/")) {
    const r = await store.get(k, { type: "json" });
    if (!r || r.sent || Date.now() < r.at) continue;
    const g = plan.groups.find((x) => x.id === r.room);
    if (!g || g.stage === "after") { await store.del(k); continue; }
    const names = await latinNames(g.students || []);
    await hub("send", {}, { room: r.room, text: `⏰ Homework reminder, ${nameList(names)}! From class ${r.class_no}:\n${r.en}${r.due ? `\nDue: ${r.due}` : ""}\n\n⏰ تذكير بالواجب من المحاضرة ${r.class_no}:\n${r.ar}\n\nSubmit it in Homework 📝 — Mr. Ali will check who did it. · سلّمه في قسم الواجبات 📝 — الأستاذ علي سيتابع من أنجزه.` });
    await store.del(k);
    return;
  }
}

// ---------------- weekly check-in: Mr. Ali follows everyone ----------------
async function weeklyCheckIn(plan) {
  const l = local();
  if (l.getUTCDay() !== 4 || l.toISOString().slice(11, 16) < "19:30") return; // Thursday evening, Baghdad
  const wk = `wk/${l.toISOString().slice(0, 10)}`;
  let act = null;
  for (const g of plan.groups) {
    if (g.stage === "after" || !(g.students || []).length) continue;
    const key = `${wk}/${g.id}`;
    if (await store.get(key)) continue;
    act = act || (await hub("bot_activity", { days: "7" })).members || [];
    const mem = act.filter((x) => x.room_id === g.id);
    if (!mem.length) { await store.set(key, "empty"); continue; }
    const names = await latinNames(mem.map((x) => x.name));
    const rows = mem.map((x, i) => `${names[i]}: ${x.voices} voice messages, ${x.texts} text messages, ${x.homework} homework`).join("\n");
    const msg = await ask(PERSONA, `Write the weekly check-in for the class group "${g.name}" (${g.classes_held || 0} of ${g.classes_total || 20} classes done).
This week's participation:
${rows}
Write (plain text): thank the most active students by first name (voice messages count most); kindly encourage by first name the students with no voice messages to send one this week; say that Mr. Ali follows every student's progress and reads the group; remind them they can message Mr. Ali privately with the 💬 button (text or voice). English max 90 words, then a blank line and the Arabic. One emoji at most.`, 700);
    if (msg) await hub("send", {}, { room: g.id, text: `📊 Weekly check-in · متابعة الأسبوع\n\n${msg}` });
    await store.set(key, "1");
    return;
  }
}

// ---------------- one cycle ----------------
async function cycle() {
  const cursor = Number((await store.get("cursor")) || 0) || Date.now() - DAY;        // first run: answer the last 24 hours
  const subCursor = Number((await store.get("subcursor")) || 0) || Date.now() - DAY;
  const inbox = await hub("bot_inbox", { since: String(Math.min(cursor, subCursor)) });
  const questions = new Map();
  for (const k of await store.list("last/")) { const v = await store.get(k, { type: "json" }); if (v?.id) questions.set(v.id, v); }
  let c = cursor, limited = false;
  for (const m of inbox.msgs.filter((x) => x.created_at > cursor)) {
    try { await handleMessage(m, questions); }
    catch (e) {
      log("message failed", m.id, String(e).slice(0, 200));
      if (/429|quota|RESOURCE_EXHAUSTED|gemini_unavailable|rate/i.test(String(e))) { limited = true; break; } // retry it next cycle
    }
    c = Math.max(c, m.created_at);
    await store.set("cursor", String(c));
  }
  if (!limited && c === cursor) await store.set("cursor", String(Math.max(cursor, inbox.now - 1000)));
  let sc = subCursor;
  for (const s of inbox.submissions.filter((x) => x.created_at > subCursor).sort((a, b) => a.created_at - b.created_at)) {
    try { await homeworkFeedback(s); } catch (e) { log("homework failed", s.id, String(e).slice(0, 200)); if (/gemini_unavailable|429/.test(String(e))) break; }
    sc = Math.max(sc, s.created_at);
  }
  await store.set("subcursor", String(sc === subCursor ? Math.max(subCursor, inbox.now - 1000) : sc));
  if (limited) return;
  const plan = await hub("bot_plan");
  for (const [name, fn] of [["classes", () => watchClasses()], ["reminders", () => homeworkReminders(plan)], ["practice", () => scheduledPractice(inbox.settings || {}, plan)], ["weekly", () => weeklyCheckIn(plan)], ["bank", () => growSpeakerBank()]]) {
    try { await fn(); } catch (e) { log(name, "failed", String(e).slice(0, 200)); }
  }
}

async function main() {
  if (!GKEY) GKEY = (await hub("bot_config")).gemini_key || "";
  if (!GKEY) log("warning: no Google AI key from the hub");
  const end = Date.now() + RUN_MINUTES * 60_000;
  let n = 0;
  while (Date.now() < end) {
    const t0 = Date.now();
    try { await cycle(); } catch (e) { log("cycle failed", String(e).slice(0, 300)); }
    n++;
    if (process.env.ONCE === "1") break;
    await sleep(Math.max(5_000, 20_000 - (Date.now() - t0)));
  }
  log(`done: ${n} cycles`);
}
main().catch((e) => { console.error(e); process.exit(1); });

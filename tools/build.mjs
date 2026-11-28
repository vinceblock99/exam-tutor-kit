// Renders the Markdown in this repository from the JSON files under exams/.
// Run after the JSON changes:  node tools/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const index = read("exams/index.json");
const cell = (s) => String(s).replace(/\|/g, "\\|").replace(/\s+/g, " ").trim();
const money = (c) => (c && typeof c.amount === "number" ? `${c.currency === "USD" ? "$" : ""}${c.amount}${c.currency && c.currency !== "USD" ? ` ${c.currency}` : ""}${c.note ? ` (${c.note})` : ""}` : null);
const minutes = (m) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`);

function glanceRows(exam) {
  const g = exam.glance ?? {};
  return [
    ["Run by", g.governingBody],
    ["Questions", g.questionCount],
    ["Time limit", typeof g.durationMinutes === "number" ? minutes(g.durationMinutes) : null],
    ["Passing score", g.passingScore],
    ["Exam fee", money(g.cost)],
    ["Valid for", typeof g.validityYears === "number" ? `${g.validityYears} year${g.validityYears === 1 ? "" : "s"}` : null],
  ].filter(([, v]) => v !== null && v !== undefined && v !== "");
}

// Notes a reader needs before the facts: which version of an exam the kit covers.
const NOTES = {
  "comptia-security-plus":
    "This kit covers exam SY0-701 (Security+ V7). CompTIA released V8 (exam SY0-801) on November 17, 2026 and retires the English SY0-701 exam on June 11, 2027. Confirm which version you are booked for on [CompTIA's Security+ page](https://www.comptia.org/en-us/certifications/security/).",
};

function examReadme(slug) {
  const { exam, groups } = read(`exams/${slug}/facts.json`);
  const questions = read(`exams/${slug}/questions.json`);
  const factCount = groups.reduce((n, g) => n + g.facts.length, 0);
  const lines = [];
  lines.push(`# ${exam.name}`, "");
  lines.push(`Study kit for the ${exam.shortName} exam: ${factCount} facts, each with the official page it comes from, and ${questions.length} original practice questions with explanations.`, "");
  lines.push("| | |", "|---|---|");
  for (const [k, v] of glanceRows(exam)) lines.push(`| ${k} | ${cell(v)} |`);
  if (exam.officialSourceUrl) lines.push(`| Official page | ${exam.officialSourceUrl} |`);
  lines.push("", "Check the official page before you book: fees and rules change, and the exam body's page is the authority.", "");
  if (NOTES[slug]) lines.push(`> ${NOTES[slug]}`, "");
  lines.push("## Files", "");
  lines.push("- [`facts.json`](facts.json): every fact below, with its source link and, where we kept it, the sentence on the source page that states it.");
  lines.push(`- [\`questions.json\`](questions.json): ${questions.length} practice questions with the answer and a worked explanation.`);
  lines.push("", "To study with an AI assistant, open the repository in it and follow [`TUTOR.md`](../../TUTOR.md).", "");
  lines.push("## Facts from the official sources", "");
  for (const g of groups) {
    lines.push(`### ${g.group}`, "", "| Fact | Source |", "|---|---|");
    for (const f of g.facts) lines.push(`| ${cell(f.label ? `**${f.label}:** ${f.statement}` : f.statement)} | [${cell(f.source)}](${f.sourceUrl}) |`);
    lines.push("");
  }
  lines.push("## Topics in the practice bank", "");
  lines.push(`The full bank on the site has ${exam.bankSize} questions. These are our own practice categories; they follow the official outline but may split or merge its sections.`, "");
  lines.push("| Topic | Questions in the full bank |", "|---|---|");
  for (const c of exam.categories) lines.push(`| ${cell(c.name)} | ${c.questions} |`);
  lines.push("", "## Five of the sample questions", "");
  for (const q of questions.slice(0, 5)) {
    lines.push(`**${q.n}. ${q.question.trim()}**`, "");
    for (const [key, text] of Object.entries(q.options)) lines.push(`- ${key}. ${String(text).trim()}`);
    lines.push("", "<details><summary>Answer and explanation</summary>", "", `**${q.answer}.** ${q.explanation.trim()}`, "", `Topic: ${q.domain}`, "", "</details>", "");
  }
  lines.push(`The other ${questions.length - 5} are in [\`questions.json\`](questions.json).`, "");
  lines.push("## The rest, free on the site", "");
  lines.push(`- [${exam.shortName} practice test](${exam.links.practiceTest}): all ${exam.bankSize} questions, filter by topic, no signup`);
  lines.push(`- [${exam.shortName} study guide](${exam.links.studyGuide})`);
  lines.push(`- [${exam.shortName} cheat sheet](${exam.links.cheatSheet})`);
  lines.push(`- [${exam.shortName} exam overview](${exam.links.hub})`);
  lines.push("", "These questions are original practice questions. They are not real exam questions, and this project is not affiliated with or endorsed by the exam body.", "");
  return lines.join("\n");
}

for (const e of index.exams) writeFileSync(join(root, "exams", e.slug, "README.md"), examReadme(e.slug));

const table = ["| Exam | Sourced facts | Sample questions | Full free practice test |", "|---|---|---|---|"];
for (const e of index.exams) table.push(`| [${cell(e.name)}](exams/${e.slug}/) | ${e.factCount} | ${e.sampleSize} | [${e.bankSize} questions](${e.links.practiceTest}) |`);
const readme = readFileSync(join(root, "README.md"), "utf8");
const START = "<!-- exams:start -->";
const END = "<!-- exams:end -->";
if (!readme.includes(START) || !readme.includes(END)) throw new Error("README.md is missing the exams table markers");
const totalFacts = index.exams.reduce((n, e) => n + e.factCount, 0);
const totalQuestions = index.exams.reduce((n, e) => n + e.sampleSize, 0);
const block = `${START}\n${table.join("\n")}\n\n${index.exams.length} exams, ${totalFacts} sourced facts, ${totalQuestions} sample questions. Data exported ${index.exportedOn}.\n${END}`;
writeFileSync(join(root, "README.md"), readme.slice(0, readme.indexOf(START)) + block + readme.slice(readme.indexOf(END) + END.length));
process.stdout.write(`built ${index.exams.length} exam pages; ${totalFacts} facts, ${totalQuestions} questions\n`);

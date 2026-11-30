// Tests for check-story.mjs. Run: node --test check-story.test.mjs
// Each test writes a small talk file to the temp folder and runs the script on it as a child
// process. Every product, story and number below is invented.
import { after, test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as story from "./check-story.mjs";

const { secondsOf } = story;

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SCRIPT = path.join(HERE, "check-story.mjs");
const EXAMPLE = path.join(HERE, "..", "assets", "example-talk.md");
const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "check-story-test-"));
let fileCount = 0;

after(() => fs.rmSync(ROOT, { recursive: true, force: true }));

const SETTINGS = ["Product: Pretendly", "Limit: 1:00", "Avoid: left"];

const LEDGER = [
  "| Real part | Story element | First beat |",
  "| --- | --- | --- |",
  "| The agent | The kid | 1 |",
  "| The check | The open door | 1 |",
  "| A test that cannot fail | Under the bed | 2 |",
];

// What the person gave. It holds no number, so a number that a test adds to a beat is in no fact.
const FACTS = ["- Pretendly checks the work an agent says is done."];

// The spoken words fill most of each beat (35 of the 40 seconds), as a real talk does.
const HOOK = [
  "### 1. Hook (10 s)",
  "Line: The kid shouts from behind the door: I cleaned my room!",
  "Say: Who here ever shouted I cleaned my room before anyone opened the door? Hands up. I did. I was that kid.",
];
const LOOK = [
  "### 2. The look (20 s)",
  "Line: Mum opens the door and looks under the bed.",
  "Say: Mum does not argue. She walks up and opens the door. The floor is clear. The desk is clear. Then she lifts the duvet and looks under the bed. Everything is there. He was not lying. He just never looked.",
];
const END = [
  "### 3. The end (10 s)",
  "Line: The kid can shout. Mum still opens the door.",
  "Say: Mum opens the door every time now, and looks under the bed. The kid can shout, and the room stays clean.",
];

// Builds a talk file from its parts, so each test changes one part only. "facts: null" leaves the
// "## Facts" section out, like a talk file written before that section existed.
function talk({ settings = SETTINGS, facts = FACTS, ledger = LEDGER, beats = [HOOK, LOOK, END] } = {}) {
  const factRows = facts === null ? [] : ["## Facts", "", ...facts, ""];
  return ["# Talk: an invented example", "", ...settings, "", ...factRows, "## Ledger", "", ...ledger, "", "## Beats", "", ...beats.flatMap((beat) => [...beat, ""])].join("\n");
}

/** A copy of the beat that says something else. */
const saying = (beat, say) => [beat[0], beat[1], `Say: ${say}`];
/** A copy of the beat that says a few words more. */
const adding = (beat, more) => [beat[0], beat[1], `${beat[2]} ${more}`];
/** The row of the talk file, counted from 1, that holds the words. */
const rowOf = (text, words) => text.split("\n").findIndex((row) => row.includes(words)) + 1;
const filler = (count) => "bed ".repeat(count).trim();

function run(text) {
  fileCount += 1;
  const file = path.join(ROOT, `talk-${fileCount}.md`);
  fs.writeFileSync(file, text);
  return runScript([file]);
}

function runScript(args) {
  const result = spawnSync(process.execPath, [SCRIPT, ...args], { encoding: "utf8" });
  return { code: result.status, out: result.stdout, err: result.stderr };
}

test("a talk that keeps every rule is clean", () => {
  const result = run(talk());
  assert.equal(result.code, 0, result.out);
  assert.match(result.out, /ledger {3}3 story pairs, 0 told plainly/);
  assert.match(result.out, /time {5}0:40 planned of 1:00/);
  assert.match(result.out, /^Clean\.$/m);
});

test("the example talk that ships with the skill is clean", () => {
  const result = runScript([EXAMPLE]);
  assert.equal(result.code, 0, result.out);
  assert.match(result.out, /5 story pairs, 2 told plainly/);
  assert.match(result.out, /2:55 planned of 3:00/);
  assert.match(result.out, /facts {4}5 given, 1 marked Example; 10 number\(s\) in the talk/);
  assert.match(result.out, /^Clean\.$/m);
});

test("one story element that stands for two real parts is a finding", () => {
  const result = run(talk({ ledger: [...LEDGER, "| Human approval | the open door | 2 |"] }));
  assert.equal(result.code, 1);
  assert.match(result.out, /DOUBLE MEANING "The open door" stands for "The check" and "Human approval"/);
});

test("a part with no story element is a finding until it is marked plain", () => {
  const open = run(talk({ ledger: [...LEDGER, "| How it works inside | (no match) | 2 |"] }));
  assert.equal(open.code, 1);
  assert.match(open.out, /OPEN GAP "How it works inside"/);
  const plain = run(talk({ ledger: [...LEDGER, "| How it works inside | (plain) | 2 |"] }));
  assert.equal(plain.code, 0, plain.out);
  assert.match(plain.out, /3 story pairs, 1 told plainly/);
});

test("a stock image is a finding unless the person allowed it", () => {
  const ledger = [...LEDGER, "| The hidden mess | The iceberg under the bed | 2 |"];
  const refused = run(talk({ ledger }));
  assert.equal(refused.code, 1);
  assert.match(refused.out, /STOCK IMAGE "The iceberg under the bed" is a worn-out picture \(iceberg\)/);
  const allowed = run(talk({ ledger, settings: [...SETTINGS, "Allow: iceberg"] }));
  assert.equal(allowed.code, 0, allowed.out);
});

test("a story element that no beat says is a finding", () => {
  const result = run(talk({ ledger: [...LEDGER, "| The reviewer | The big sister | 2 |"] }));
  assert.equal(result.code, 1);
  assert.match(result.out, /NEVER SAID "The big sister" is in the ledger but in no beat/);
});

test("a timed beat needs exactly one visible line of 12 words at most", () => {
  const noLine = run(talk({ beats: [HOOK, [LOOK[0], LOOK[2]], END] }));
  assert.equal(noLine.code, 1);
  assert.match(noLine.out, /NO LINE beat 2 \(The look\) has 0 visible lines/);
  const longLine = "Line: When Mum opened the door she lifted the duvet and looked under the bed.";
  const tooLong = run(talk({ beats: [HOOK, [LOOK[0], longLine, LOOK[2]], END] }));
  assert.equal(tooLong.code, 1);
  assert.match(tooLong.out, /LONG LINE beat 2 \(The look\): 14 words, 12 at most/);
});

test("a beat with more words than its seconds allow is a finding", () => {
  const sixtyWords = `Say: ${"He pushed it under the bed. ".repeat(10)}`;
  const result = run(talk({ beats: [HOOK, [LOOK[0], LOOK[1], sixtyWords], END] }));
  assert.equal(result.code, 1);
  assert.match(result.out, /OVER TIME beat 2 \(The look\): 60 spoken words need 26 s at 140 words a minute\. The beat has 20 s\./);
});

test("a stage direction in parentheses is not counted as spoken", () => {
  const direction = `(${"Hold the odd sock up and wait. ".repeat(12)})`;
  const result = run(talk({ beats: [HOOK, [...LOOK, direction], END] }));
  assert.equal(result.code, 0, result.out);
});

test("beats that add up past the limit are a finding, and so is no limit at all", () => {
  const over = run(talk({ settings: ["Limit: 0:30"] }));
  assert.equal(over.code, 1);
  assert.match(over.out, /OVER LIMIT the beats add up to 0:40\. The limit is 0:30\./);
  const none = run(talk({ settings: [] }));
  assert.equal(none.code, 1);
  assert.match(none.out, /NO LIMIT/);
});

test("a word the person asked to avoid is found as a whole word only", () => {
  const used = run(talk({ beats: [HOOK, [LOOK[0], LOOK[1], "Say: He left it all under the bed. Mum still looks."], END] }));
  assert.equal(used.code, 1);
  assert.match(used.out, /AVOID beat 2 \(The look\) uses "left"/);
  const inside = run(talk({ beats: [HOOK, [LOOK[0], LOOK[1], "Say: Mum still looks. The leftover toys are under the bed."], END] }));
  assert.equal(inside.code, 0, inside.out);
});

test("a phrase the person wrote must stay, and a curly apostrophe is not a change", () => {
  const changed = run(talk({ settings: [...SETTINGS, "Keep: The kid may shout. Mum still looks."] }));
  assert.equal(changed.code, 1);
  assert.match(changed.out, /KEEP the person's phrase "The kid may shout\. Mum still looks\." is missing or was changed/);
  const curly = [END[0], "Line: The kid’s room stays clean.", END[2]];
  const kept = run(talk({ settings: [...SETTINGS, "Keep: The kid's room stays clean."], beats: [HOOK, LOOK, curly] }));
  assert.equal(kept.code, 0, kept.out);
});

test("the product named in the first 15 seconds is a finding", () => {
  const early = [HOOK[0], HOOK[1], "Say: Pretendly looks under every bed a kid says is clean."];
  const result = run(talk({ beats: [early, LOOK, END] }));
  assert.equal(result.code, 1);
  assert.match(result.out, /EARLY NAME beat 1 \(Hook\) names "Pretendly" in the first 15 seconds/);
});

test("an ending that repeats nothing from the opening is a finding", () => {
  const coldEnd = ["### 3. The end (10 s)", "Line: Nothing is under the bed now.", "Say: No more mess under the bed. Thank you."];
  const result = run(talk({ beats: [HOOK, LOOK, coldEnd] }));
  assert.equal(result.code, 1);
  assert.match(result.out, /NO CALLBACK beat 3 repeats no story element from beat 1/);
});

test("a beat with no seconds is not timed, and an open placeholder is a note", () => {
  const backup = ["### 4. Backup video", "Say: Pretendly found [X] of 10 hidden mistakes."];
  const result = run(talk({ facts: [...FACTS, "- The trial: 10 mistakes hidden in a test project."], beats: [HOOK, LOOK, END, backup] }));
  assert.equal(result.code, 0, result.out);
  assert.match(result.out, /beats {4}3 timed, 1 not timed/);
  assert.match(result.out, /note {5}placeholders still open: \[X\]/);
});

test("a file with Windows line endings reads the same", () => {
  const result = run(talk().replace(/\n/g, "\r\n"));
  assert.equal(result.code, 0, result.out);
});

test("a file with no ledger or no timed beat is a finding, not a pass", () => {
  const noLedger = run(talk({ ledger: [] }));
  assert.equal(noLedger.code, 1);
  assert.match(noLedger.out, /NOTHING TO CHECK no "## Ledger" table/);
  const noBeats = run(talk({ beats: [] }));
  assert.equal(noBeats.code, 1);
  assert.match(noBeats.out, /NOTHING TO CHECK no timed beat/);
});

test("bad usage and a missing file exit with 2, never with a finding", () => {
  assert.equal(runScript([]).code, 2);
  assert.equal(runScript(["--help"]).code, 2);
  const missing = runScript([path.join(ROOT, "no-such-talk.md")]);
  assert.equal(missing.code, 2);
  assert.match(missing.err, /not a file/);
});

test("a limit can be written as a clock, as seconds or as minutes", () => {
  assert.equal(secondsOf("3:00"), 180);
  assert.equal(secondsOf("180"), 180);
  assert.equal(secondsOf("180 s"), 180);
  assert.equal(secondsOf("3 min"), 180);
  assert.equal(secondsOf("soon"), null);
});

test("a number that is in no fact is a finding that names the row", () => {
  const text = talk({ beats: [HOOK, adding(LOOK, "We already run in forty schools."), END] });
  const result = run(text);
  assert.equal(result.code, 1, result.out);
  assert.match(result.out, new RegExp(`NOT IN FACTS "forty" \\(line ${rowOf(text, "forty schools")}, beat 2\\)`));
  assert.match(result.out, /^1 finding\(s\)\.$/m);
});

test("a number matches its fact as digits, as a word and with its unit", () => {
  const facts = ["- 40 schools use it. It costs 29 euros a month.", "- Paper waste fell by 18%."];
  const result = run(talk({ facts, beats: [HOOK, adding(LOOK, "Forty schools pay twenty-nine euros. Waste fell eighteen percent."), END] }));
  assert.equal(result.code, 0, result.out);
  assert.match(result.out, /facts {4}2 given, 0 marked Example; 3 number\(s\) in the talk/);
  assert.match(result.out, /^Clean\.$/m);
});

test("a number said with another unit than its fact is a finding", () => {
  const facts = ["- 18 customers pay 29 dollars a month."];
  const result = run(talk({ facts, beats: [HOOK, adding(LOOK, "Waste fell eighteen percent for 29 euros."), END] }));
  assert.equal(result.code, 1, result.out);
  assert.match(result.out, /NOT IN FACTS "eighteen percent" \(line \d+, beat 2\)/);
  assert.match(result.out, /NOT IN FACTS "29 euros" \(line \d+, beat 2\)/);
});

test("seconds, beat numbers and stage directions are not numbers of the talk", () => {
  const result = run(talk({ beats: [adding(HOOK, "(Raise your own hand. Wait two seconds.)"), LOOK, END] }));
  assert.equal(result.code, 0, result.out);
  assert.match(result.out, /; 0 number\(s\) in the talk/);
  assert.match(result.out, /^Clean\.$/m);
});

test("a number of the story is given by the ledger or by a Keep phrase", () => {
  const ledger = [...LEDGER, "| The missed bugs | Four socks | 2 |"];
  const settings = [...SETTINGS, "Keep: Seven days a week."];
  const end = saying(END, "Mum opens the door now. Seven days a week. The kid can shout.");
  const result = run(talk({ settings, ledger, beats: [HOOK, adding(LOOK, "Four socks, four toys."), end] }));
  assert.equal(result.code, 0, result.out);
  assert.match(result.out, /^Clean\.$/m);
});

test("the word one alone is not a number; one with a unit is", () => {
  const alone = run(talk({ beats: [HOOK, adding(LOOK, "One sock. No one asked him."), END] }));
  assert.equal(alone.code, 0, alone.out);
  const withUnit = run(talk({ beats: [HOOK, adding(LOOK, "It fails one percent of the time."), END] }));
  assert.equal(withUnit.code, 1);
  assert.match(withUnit.out, /NOT IN FACTS "one percent"/);
});

test("numbers are read from words, digits, short forms and units", () => {
  const read = (text) => story.numbersIn(text).map((number) => `${number.value}${number.unit}`);
  assert.deepEqual(read("one hundred and five socks, twenty-one toys, a hundred books"), ["105", "21", "100"]);
  assert.deepEqual(read("1,200 users, 40k visits, $5 million, 3.5 stars, 2 million euros"), ["1200", "40000", "5000000$", "3.5", "2000000€"]);
  assert.deepEqual(read("1 200 users pay 1 250,50 euros in 2031"), ["1200", "1250.5€", "2031"]);
  assert.deepEqual(read("eighteen percent, 18 %, 18 per cent, €29, 29 EUR"), ["18%", "18%", "18%", "29€", "29€"]);
  assert.deepEqual(read("two, three and four. Twenty twenty."), ["2", "3", "4", "20", "20"]);
  // Names, ordinals and vague words are not numbers.
  assert.deepEqual(read("the 2nd run of v2 on Q3, twice, at a second look, hundreds of first tries"), []);
});

test("example data passes only in a beat that says it is an example", () => {
  const facts = [...FACTS, "- Example: the demo shop runs out of butter in two days."];
  const labelled = run(talk({ facts, beats: [HOOK, adding(LOOK, "In this example the butter runs out in two days."), END] }));
  assert.equal(labelled.code, 0, labelled.out);
  assert.match(labelled.out, /facts {4}1 given, 1 marked Example/);
  const bare = run(talk({ facts, beats: [HOOK, adding(LOOK, "The butter runs out in two days."), END] }));
  assert.equal(bare.code, 1);
  assert.match(bare.out, /EXAMPLE DATA beat 2 \(The look\) says "two" \(line \d+\)/);
});

test("a claim word that no fact backs is a finding", () => {
  const beats = [HOOK, adding(LOOK, "It pays for itself, guaranteed."), END];
  const invented = run(talk({ beats }));
  assert.equal(invented.code, 1);
  assert.match(invented.out, /CLAIM "pays for itself" \(line \d+, beat 2\)/);
  assert.match(invented.out, /CLAIM "guaranteed" \(line \d+, beat 2\)/);
  const given = run(talk({ facts: [...FACTS, "- It pays for itself in a month, and the refund is guaranteed."], beats }));
  assert.equal(given.code, 0, given.out);
});

test("the only is a claim in a sentence that names the product, not in the story", () => {
  const inStory = run(talk({ beats: [HOOK, adding(LOOK, "She was the only person who looked."), END] }));
  assert.equal(inStory.code, 0, inStory.out);
  const end = saying(END, "Mum opens the door now. Pretendly is the only tool that looks. The kid can shout.");
  const claim = run(talk({ beats: [HOOK, LOOK, end] }));
  assert.equal(claim.code, 1);
  assert.match(claim.out, /CLAIM "the only" \(line \d+, beat 3\)/);
});

test("a talk with no facts section is a warning that lists what was not checked", () => {
  const text = talk({ facts: null, beats: [HOOK, adding(LOOK, "Forty schools. It pays for itself."), END] });
  const result = run(text);
  const row = rowOf(text, "Forty schools");
  assert.equal(result.code, 0, result.out);
  assert.match(result.out, /WARNING {2}NO FACTS the file has no "## Facts" section/);
  assert.match(result.out, new RegExp(`"Forty" \\(line ${row}\\), "pays for itself" \\(line ${row}\\)`));
  assert.match(result.out, /^No findings, 1 warning\(s\)\.$/m);
  assert.doesNotMatch(result.out, /^Clean\.$/m);
});

test("an empty facts section means the person gave no number", () => {
  const result = run(talk({ facts: [], beats: [HOOK, adding(LOOK, "Forty schools."), END] }));
  assert.equal(result.code, 1);
  assert.match(result.out, /NOT IN FACTS "Forty"/);
});

test("words that fill under 70% of the planned time are a warning, not a clean pass", () => {
  // 5:00 planned for the same few words: the case that used to print "Clean."
  const stretched = (beat, seconds) => [beat[0].replace(/\(\d+ s\)/, `(${seconds} s)`), beat[1], beat[2]];
  const thin = run(talk({ settings: ["Product: Pretendly", "Limit: 5:00"], beats: [stretched(HOOK, 60), stretched(LOOK, 180), stretched(END, 60)] }));
  assert.equal(thin.code, 0, thin.out);
  assert.match(thin.out, /WARNING {2}UNDER TIME the words need 0:35, under 70% of the 5:00 planned/);
  assert.match(thin.out, /beat 2 \(180 s planned, 17 s of words\)/);
  assert.match(thin.out, /^No findings, 1 warning\(s\)\.$/m);
  // 28 of 40 seconds is 70% exactly: no warning.
  const enough = run(talk({ beats: [HOOK, saying(LOOK, "Mum opens the door. ".repeat(6).trim()), END] }));
  assert.match(enough.out, /the words need 0:28 at 140/);
  assert.match(enough.out, /^Clean\.$/m);
});

test("words that need more than the limit are a finding, even when each beat fits", () => {
  const full = `kid opens the door ${filler(21)}`;
  const result = run(talk({ settings: ["Product: Pretendly", "Limit: 0:40"], beats: [saying(HOOK, full), saying(LOOK, filler(51)), saying(END, full)] }));
  assert.equal(result.code, 1, result.out);
  assert.doesNotMatch(result.out, /OVER TIME/);
  assert.match(result.out, /OVER LIMIT the words need 0:44 at 140 words a minute\. The limit is 0:40\./);
});

test("the ready rows for 3, 5 and 10 minutes in the reference pass the check", () => {
  const reference = fs.readFileSync(path.join(HERE, "..", "references", "beats-and-script.md"), "utf8");
  const cellsOf = (row) => row.split("|").map((cell) => cell.trim());
  const rows = reference.split("\n").map(cellsOf).filter((cells) => /^\d+$/.test(cells[1] ?? "") && /^(?:\d+|none)$/.test(cells[3] ?? ""));
  assert.equal(rows.length, 9, "the beat sheet has nine timed beats, each with whole seconds or none");
  for (const [column, limit, planned] of [[3, "3:00", "2:55"], [4, "5:00", "4:50"], [5, "10:00", "9:45"]]) {
    // Each beat speaks 85% of its seconds at 140 words a minute, inside the range the table gives.
    const beats = rows.filter((cells) => cells[column] !== "none").map((cells) => {
      const words = Math.round(((Number(cells[column]) * 140) / 60) * 0.85);
      return [`### ${cells[1]}. ${cells[2]} (${cells[column]} s)`, "Line: The kid says his room is clean.", `Say: kid opens the door ${filler(words - 4)}`];
    });
    const result = run(talk({ settings: [`Limit: ${limit}`], beats }));
    assert.equal(result.code, 0, result.out);
    assert.match(result.out, new RegExp(`time {5}${planned} planned of ${limit}`));
    assert.match(result.out, /^Clean\.$/m);
  }
});

test("a beat may run 10% over its seconds, and not a second more", () => {
  // 50 s is one of the lengths where 50 * 1.1 is a hair over 55 in floating point.
  const fifty = (count) => [LOOK[0].replace("20 s", "50 s"), LOOK[1], `Say: ${filler(count)}`];
  const settings = ["Product: Pretendly", "Limit: 1:30"];
  const allowed = run(talk({ settings, beats: [HOOK, fifty(129), END] }));
  assert.equal(allowed.code, 0, allowed.out);
  const over = run(talk({ settings, beats: [HOOK, fifty(131), END] }));
  assert.equal(over.code, 1, over.out);
  assert.match(over.out, /OVER TIME beat 2 \(The look\): 131 spoken words need 56 s at 140 words a minute\. The beat has 50 s\./);
});

test("a long line of open brackets with no close is checked in well under a second", () => {
  // The old /\([^)]*\)/g pattern rescanned the text from every "(" and took seconds here.
  const brackets = [LOOK[0], LOOK[1], `Say: ${"(".repeat(40000)}`];
  const started = performance.now();
  run(talk({ settings: ["Product: Pretendly", "Limit: 1:30"], beats: [HOOK, brackets, END] }));
  assert.ok(performance.now() - started < 1500, "the check must not slow down on unclosed brackets");
});

# Beats, script and the talk file

## Contents
1. The talk file
2. The ledger
3. The beat sheet
4. Timing
5. The visible lines
6. Spoken text and stage directions
7. The object at the end
8. Honest lines

## 1. The talk file

Everything about the talk lives in one Markdown file, `talk.md`. `scripts/check-story.mjs` reads
it, and the deck is built from it. A full one is in `assets/example-talk.md`. The shape:

```
# Talk: <name of the story>

Product: raise-the-bar
Limit: 3:00
Pace: 140
Avoid: lazy, angry
Keep: Your agent has to prove it.
Allow: bridge

## Facts

- raise-the-bar is 3 Claude Code plugins, with 26 skills.
- no-yolo: no push without tests and a review on record, and a person's yes before production.
- Example: the demo is a throwaway shop project with 12 tests.

## Ledger

| Real part | Story element | First beat |
| --- | --- | --- |
| The agent | The kid who shouts "I cleaned my room!" | 1 |
| What is inside | (plain) | 5 |

## Beats

### 1. Hook (10 s)
Line: The kid = the coding agent that says done and means it.
Say: Raise your hand if you ever shouted: I cleaned my room! (Raise your own hand. Wait two
seconds.)

### 9. Backup: the video
```

The settings, one per row, nothing else on the row:
- `Limit:` the time the talk may take: `3:00`, `180 s` or `3 min`. Without it the check fails.
- `Product:` the product's name. Optional. It turns on the check for a name in the first 15 seconds.
- `Pace:` spoken words a minute. 140 when left out.
- `Avoid:` words the person does not want, comma separated.
- `Keep:` a phrase the person wrote, which must stay unchanged. One per row; repeat the row for more.
- `Allow:` a stock image the person asked for by name.

Rules of the format:
- `## Facts` holds what the person gave, one list item per fact, in their words: every number,
  price, result and promise the talk may say. The check refuses a number in a `Line:` or in `Say:`
  that is in no fact, no ledger row and no `Keep:` phrase. "40" and "forty" are the same number. A
  number said with a unit ("18 percent", "29 euros") needs a fact with that unit. The word "one"
  alone is not counted.
- A fact that starts with `Example:` is demo data, not a result. Its numbers pass only in a beat
  that says "example" or "demo" out loud or on the slide.
- An empty `## Facts` section means the person gave no number. A file with no such section still
  runs, as talk files written before it did, and the check warns that no fact was checked.
- A beat heading is `### <number>. <name> (<seconds> s)`. A heading with no seconds is not timed.
  Only its numbers and claim words are checked. Use that for a backup slide.
- `Line:` is the one sentence the audience sees on the slide. `Say:` is what the speaker says, and
  it may run over several rows. A blank row ends it.
- Text in (parentheses) inside `Say:` is a stage direction. It is not counted as spoken.
- In the ledger, `(plain)` means the talk says that part in plain words, with no story element.
  `(no match)` means the gap is still open, and the check fails on it.

## 2. The ledger

Write it before the first beat. One row per real part:

| Real part | Story element | First beat |
|---|---|---|
| The agent: fast, sure, says "done" and means it | The kid who shouts "I cleaned my room!" | 1 |
| no-yolo: a person's yes before production, which the agent cannot give | Going out to play, only after a grown-up's yes | 2 |
| "Prove it": evidence, not a claim | The open door | 3 |
| no-slop: each test shown able to fail | The look under the bed | 3 |
| no-echo: the one who disagrees, written down | The brother who shares the room | 3 |
| What is inside: 26 skills in 3 plugins | (plain) | 5 |

Check every line you write against it. If a story element needs a second meaning, choose a new
element. A story element nobody says out loud is removed from the ledger.

## 3. The beat sheet

Seconds per beat for a slot of 3, 5 or 10 minutes. Copy the column for your slot.

| # | Beat | 3:00 | 5:00 | 10:00 | What happens |
|---|---|---|---|---|---|
| 1 | Hook | 10 | 15 | 15 | A show of hands on the everyday version, within the first 10 seconds. Pause two seconds and look at the hands. No product name. |
| 2 | The story | 20 | 30 | 50 | The main character, what they believe, and the one concrete detail. After this beat a stranger can retell it. |
| 3 | The catch | 20 | 30 | 50 | What goes wrong, told gently. Someone finally looks, or everyone blames the wrong thing. |
| 4 | The turn | 25 | 35 | 60 | One line brings it home: "Our coding agents shout it too." Say the ledger out loud. Then leave the story and speak plainly. |
| 5 | Why the obvious fixes fail | none | 25 | 60 | Why the usual tools do not solve it. One picture or one small table. |
| 6 | The answer | 20 | 35 | 75 | The product and its jobs, one plain line each. |
| 7 | The peak: live demo | 55 | 85 | 180 | One change, one answer. Stay quiet while it runs, then read the result line by line. Plan B is a recording, with the sentence that introduces it. |
| 8 | Proof | 10 | 15 | 50 | Real numbers only. Placeholders such as `[X]` stay until a real run fills them. |
| 9 | The end | 15 | 20 | 45 | The real object, one last line, the tagline. Stop and let it land. |
|   | **Planned** | 2:55 | 4:50 | 9:45 | The sum of the column, a little under the limit. |
|   | **Spoken words** | 290 to 420 | 475 to 700 | 960 to 1,400 | About. Under the range the check warns. Over it the check fails. |
| 10 | Backup | not timed | not timed | not timed | The explainer video, after "Questions?". |

**Scaling to another slot.** Plan about 97% of the limit and keep these shares: the story (beats 2
and 3) about a fifth, the turn about an eighth, the demo just under a third. The hook stays at 10
to 15 seconds whatever the slot, and the show of hands still comes within the first 10. What grows
with the slot is the plain part (beats 5 and 6) and the proof. Under 5 minutes, leave beat 5 out.
Then write about 2.3 words for each second (140 a minute), and never less than 70% of that in
total.

Beat 5 is where added slides land. They cost time, so say how much: two added slides of 15 seconds
each add half a minute, enough to take a talk planned at 2:55 past a 3:00 limit.

## 4. Timing

- On a stage people speak at about 140 words a minute, slower than they read. A speaker in a
  second language, or a language with longer words, needs 10 to 15% more time for the same content.
  Set `Pace:` lower for them.
- The check counts the spoken words of each beat and compares them with the beat's seconds. A beat
  whose words need more than 110% of its seconds is a finding. So are beats, or words, that add up
  to more than the limit.
- Words that need less than 70% of the planned seconds are a warning: content is missing, or the
  seconds are a guess. The other 30% is for the pauses, the show of hands and the quiet part of the
  demo. If one long silent demo takes the talk under 70%, keep the warning and say why in the
  hand-over.
- Report it like this: "Total 3:20, limit 3:00. To cut 20 seconds, give beat 6 one short line per
  job."
- When a slide is added later, change the seconds and run the check again.

## 5. The visible lines (one per slide, on the slide itself)

Speaker notes do not reach a listener who missed one sentence. A short visible line on every slide
does. Write one plain line per slide, and start with who the main character stands for. The lines
of the worked example:
- Beat 1: "The kid = the coding agent that says done and means it."
- Beat 2: "He is not lying. He really thinks it is clean."
- Beat 3: "Mum opens the door. She looks under the bed."
- Beat 4: "Our problem: the agent says done, and nobody looks."
- The answer: "raise-the-bar: three plugins that make your agent prove it."

Rules for a line:
- 12 words at most
- no jargon, and no "leverage" or "empower"
- it names one ledger pair, or says the product's point plainly

Show the lines to the person before you build anything. These are the words they care about most.

## 6. Spoken text and stage directions

- Write short sentences, as people speak.
- Put stage directions in parentheses: "(Raise your own hand as you ask.)", "(Stay quiet until the
  answer is on screen.)", "(From here on, talk plainly. The kid comes back at the close.)".
- The first 15 seconds hold no product name and no definition. The show of hands comes within the
  first 10, also when the hook beat is 15 seconds long.
- After beats 1 and 2, a stranger can retell the story in one sentence. Try it on one.

## 7. The object at the end

A real object from the story, held up at the end, beats any slide. In the worked example it is one
odd sock, the thing that was under the bed. Name the object in the last beat's stage direction,
and put "bring the object" on the hand-over list.

## 8. Honest lines

- Say "most likely cause", not "the cause".
- Never say "nobody does this". Say plainly what the product does: "the guard refuses the push
  until a person says yes".
- Fill proof numbers only from a real run. Until then the placeholders stay visible, and the check
  lists them.
- Say only numbers that are in `## Facts`. Never add a fact there to make a number pass: a fact
  comes from the person.
- A number that only the demo shows ("butter runs out in two days") is example data. Put it on an
  `Example:` row and say "example" or "demo" in that beat, so nobody takes it for a result.

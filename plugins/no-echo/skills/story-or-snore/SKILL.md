---
name: story-or-snore
description: >-
  Turns a pitch, demo or talk into a story people stay awake for, where the story carries the
  content and is not decoration on top of it. Offers 4 to 6 story ideas from different everyday
  worlds (family and food, kids' games, home, sport, shift work), each mapped part by part to the
  real product, scored and stress-tested for where it breaks, then stops so the person picks.
  Builds the pick into a locked story-to-product ledger, a beat sheet with seconds, the spoken
  script and one visible line per slide, and runs a script that fails when one story element means
  two things, the words do not fit the time, a number is in none of the facts the person gave or
  the story leans on a stock image. Use when the user
  says "make my pitch a story", "my talk is boring", "find me a metaphor", "give the talk a hook",
  "a story behind it" or "nobody will remember this talk", and before a hackathon pitch, a demo
  day, an all-hands, a sales talk or a change announcement. Not for attacking the plan behind the
  pitch (what-could-go-wrong), for plain replies and documents (no-great-question in no-slop), or
  for bad news that has to be said straight.
---

# story-or-snore: the story carries the content

People argue about whether a talk should be all content or should be fun. It is a false choice. A
joke or a metaphor stuck on top of the content is decoration: the room enjoys it and forgets the
point. A story whose parts line up with the real thing **is** the content, in a shape people can
carry out of the room.

This skill, run on its own marketplace ("three plugins that make a coding agent prove its work"),
turned the pitch into "I cleaned my room!":
- A kid shouts "I cleaned my room!" from upstairs. He means it. That is the agent saying "done".
- Mum does not argue. She opens the door and looks. That is "prove it".
- She looks under the bed, where everything was pushed. That is a test that can fail.

Nobody retells "verified agent output". Everybody retells the bed. The full run, with all six
options and what the check caught, is in `references/worked-example-clean-room.md`. Read it
before your first run.

## When to use

- A pitch, demo, all-hands slot, sales talk or change announcement that has to be remembered.
- "It is boring", "it is confusing", "it needs a hook", "like the clean room story".
- The person only asks for ideas. Steps 1 and 2 are the whole job then.

## When not to use

- **Bad news.** An outage review, a price rise, a team cut. Say it straight. A story there reads
  as hiding.
- **A plan nobody attacked yet.** A good story sells a weak plan too well. Run
  `what-could-go-wrong` first.
- **An audience that asked for the numbers.** Give the numbers. At most, open with one line.
- **No story fits.** If every option loses half the parts, say so and give the plain version.

## Steps

The person may come in at any step. "We have the story, build the talk" starts at step 3, and the
ledger is still written first, because every later check reads it.

### 1. The parts list

Before inventing anything, write 5 to 8 lines:
- **The thing** in one sentence.
- **Its parts:** the 3 to 6 pieces the talk must show: the input, the hidden problem, the
  consequence, how anyone notices, what the product does.
- **The causal chain:** what leads to what. "An agent is fast and sure of itself, so it says
  'done', so everyone nods, so nobody looks, so the mistake ships."
- **The setting:** audience, minutes, language, room or call, and the person's own rules (words to
  avoid, the look, the music).
- **The facts:** every number, price, result and promise the person gave, in their words. Nothing
  else is said as a fact later. Step 5 refuses a number that is not on this list.

Ask at most three questions, once, and only when the answer would change the options. Otherwise
state your assumptions in one line and go on.
Why: an analogy convinces when its causal chain matches, not when its objects look alike. Without
the parts list the charming option wins, and it cannot carry the demo.

### 2. Offer 4 to 6 stories, then stop

Read `references/story-craft.md`. Each option comes from a different everyday world and has:
- **The story:** a name and one sentence a child could follow.
- **The mapping:** every part from step 1 with its story element. Write `(no match)` where there
  is none. Hiding a gap is how a weak option wins.
- **Where it breaks:** the first wrong idea a listener could take from it.
- **The lunch line:** the sentence a listener repeats to a colleague the next day.
- **Scores from 1 to 5:** Coverage, Warmth, Speed (understood in 30 seconds), Demo fit, Freshness.

Give your pick first, with one line of why. Offer a mix (opener, main story, closer) only when it
is clearly stronger. Then ask the person to choose, and **stop**.
One-shot request (the person asked for the finished talk in one go, or cannot answer): build the
top-scored story, say that you picked it and why, and offer the next two in one line.
Why: the pick is a matter of taste and of knowing the room. In the worked example the top two
stories were one point apart. Only the person knows which one their room will smile at.

### 3. Close the gaps and lock the ledger

Every `(no match)` part gets a story element, or it is marked `(plain)` and the talk says that part
plainly. Then write the ledger: the real part, its story element, the first beat it appears in.
**One story element never means two things.** If a second meaning is needed, pick a new element.

Pick the one concrete detail that carries the point: "he pushed it all under the bed." Keep the
story gentle. A loss is its softest true version (a move or a retirement, never a death), nobody
is to blame, and nobody in the story is the joke. In the worked example the kid is sincere and
quick, never lazy, and Mum is calm, never angry.
Why: the ledger is the contract. Each slide line, spoken line and video scene is checked against it.

### 4. Write the talk file

Read `references/beats-and-script.md`. Write `talk.md` in its format: the settings, the facts from
step 1, the ledger and one beat per slide with its seconds, one visible `Line:` and the spoken
`Say:` text. Take the seconds from its rows for 3, 5 and 10 minutes. Mark:
- the hook: the audience takes part within the first 10 seconds, however long the hook beat is,
  and the product is not named in the first 15 seconds
- the turn: "Our coding agents shout it too", then the ledger said out loud
- where the talk leaves the story and speaks plainly
- the peak: the live demo, with a plan B
- the end: a real object from the story, and a tagline that calls back to the opening

Keep the file where the person can open it, never only in a temporary folder.

### 5. Run the check

```
node "${CLAUDE_PLUGIN_ROOT}/skills/story-or-snore/scripts/check-story.mjs" talk.md
```

Run by hand, `${CLAUDE_PLUGIN_ROOT}` is not set: give the path of this skill's folder instead.
PowerShell: `node "C:\path\to\story-or-snore\scripts\check-story.mjs" talk.md`.
bash: `node /path/to/story-or-snore/scripts/check-story.mjs talk.md`.

It fails on a double meaning, an open gap, a stock image, a story element no beat says, a missing
or long line, a word the person asked to avoid, a changed phrase of theirs, a product name in the
first 15 seconds, and an ending that repeats nothing from the opening.

It fails on an invented fact: a number (digits or words, "forty", "18 percent", "29 euros") that
is in no `## Facts` row, ledger row or `Keep:` phrase; example data in a beat that never says
"example"; and "pays for itself", "guaranteed", "first ever" or "<product> is the only" when no
fact says so. It compares values, not meaning, so still read every number yourself.

The time rule, at 140 spoken words a minute unless `Pace:` says otherwise:
- **Finding:** a beat whose words need more than 110% of its seconds, and beats or words that add
  up to more than the limit.
- **Warning:** words that need less than 70% of the planned seconds. Content is missing, or the
  seconds are a guess. One long silent demo is the only good reason.

A warning does not fail the check, but the last line is then not `Clean.` A talk file with no
`## Facts` section gets one too. Fix the talk, not the check. Quote its last line.
Why: every one of these happened in a real talk, and none of them shows when you read your own
script. A first draft once added a money claim nobody gave, and the old check said "Clean."

### 6. Show the words, then stop

Show the person the ledger, the lines, the tagline and the total time. Wait for their yes before
building anything. People care about these words more than about any drawing.

### 7. The deck and the video, only if asked

Read `references/deck-and-video.md`. A deck is one self-contained HTML file, or the tool the person
already uses. The look is hand-drawn, not machine-made. The explainer video is optional and needs
Playwright and ffmpeg, installed by the person. No script for it ships here.

### 8. Hand over

Report the check line, the total time against the limit, and what the person still owns: fill the
real numbers, bring the object, rehearse with a stopwatch, and say it once to someone who does not
know the product.

## Output format

Step 2 uses the options message in `references/story-craft.md`. The hand-over is:

```
Story: <name> | Talk: <minutes> of <limit> | check-story: <its last line>
Kept: <each finding or warning you kept, with its reason; "none" when the line is Clean.>
Ledger: <real part> = <story element> (one row per pair; plain parts listed last)
Lines: <beat number>. <the visible line>
Tagline: <the closing line>
Files: <path to talk.md>, <path to the deck, if built>
Still yours: <numbers to fill, the object to bring, the rehearsal>
Not checked: <what no script or reader verified>
```

## Hard rules

- Never develop a story the person has not picked. The one exception is the one-shot request of
  step 2, and the reply says which story was picked and why.
- Never invent a statistic, a quote, a user count or a result. A placeholder such as `[X]` stays
  until a real run fills it. Say "most likely cause", never "the cause".
- Demo data is labelled as example data. A number that exists only in the demo ("butter runs out
  in two days") sits on an `Example:` row in `## Facts`, and its beat says "example" or "demo".
- No real brand and no real person inside the story or its pictures.
- Music is licensed for reuse with its credit shown, or generated or made by the person. Never a
  copyrighted track, not even ten seconds of it. No generated music if the person said so.
- Ask before publishing anything other people can see.
- The check is not edited to pass, and no fact is added to `## Facts` to make a number pass. A
  finding or warning you keep is named in the hand-over with its reason.

## Common mistakes

- Choosing a theme ("something about trust") in place of a mechanism. It gives handshakes and
  shields.
- Five variants of one kitchen offered as five options.
- A story so complete that the talk never leaves it. The product gets plain words too.
- Adding a slide and not saying what it did to the time.
- An iceberg, a rocket, a puzzle piece or a lighthouse. The cure is one named dish, toy or moment.

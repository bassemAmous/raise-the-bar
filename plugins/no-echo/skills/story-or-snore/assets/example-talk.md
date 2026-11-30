# Talk: I cleaned my room!

A 3-minute demo talk for raise-the-bar, this marketplace, built from the skill's own run in
`references/worked-example-clean-room.md`. Every number is real, except the demo's, which is
example data.

Product: raise-the-bar
Limit: 3:00
Pace: 140
Avoid: lazy, angry, nagging
Keep: Your agent has to prove it.

## Facts

- raise-the-bar is 3 Claude Code plugins: no-echo, no-slop and no-yolo.
- They hold 26 skills: 5 in no-echo, 17 in no-slop and 4 in no-yolo.
- no-echo: opposed views argue one decision, and the one who disagrees is written down.
- no-slop: the plan is reviewed before any code exists, each test is shown able to fail, and real
  screens are looked at.
- no-yolo: no push to a protected branch without a recorded test pass and a review, and production
  waits until a person approves. The agent cannot give that approval itself.
- Example: the demo is a throwaway shop project whose tests print "12 tests passed".

## Ledger

| Real part | Story element | First beat |
| --- | --- | --- |
| The agent: fast, sure, says "done" and means it | The kid who shouts "I cleaned my room!" | 1 |
| no-yolo: a person's yes before production, which the agent cannot give | Going out to play, only after a grown-up's yes | 2 |
| "Prove it": evidence, not a claim | The open door | 3 |
| no-slop: each test shown able to fail | The look under the bed | 3 |
| no-echo: the one who disagrees, written down | The brother who shares the room | 3 |
| What is inside: 26 skills in 3 plugins | (plain) | 5 |
| story-or-snore, the skill that wrote this talk | (plain) | 7 |

## Beats

### 1. Hook (10 s)
Line: The kid = the coding agent that says done and means it.
Say: Raise your hand if you ever shouted: I cleaned my room! (Raise your own hand. Wait two
seconds.) Me too.

### 2. The story: the shout (20 s)
Line: He is not lying. He really thinks it is clean.
Say: Picture a kid upstairs. He shouts: I cleaned my room! He is not lying. He really thinks it
is clean. He was quick, and he is sure. Now he wants to go out and play. In this house, nobody
goes out until a grown-up has looked.

### 3. The catch: the door (20 s)
Line: Mum opens the door. She looks under the bed.
Say: Mum does not argue. She smiles, walks up and opens the door. The floor is clear. Then she
lifts the duvet and looks under the bed. Everything from the floor is there. She asks his
brother, who shares the room. He says: not clean.

### 4. The turn (25 s)
Line: Our problem: the agent says done, and nobody looks.
Say: Our coding agents shout it too. Done! They are fast, and they mean it. So everyone nods,
nobody looks, and the mistake ships. The open door is the proof. A test that can never fail is
a look that never goes under the bed. And going out to play is production. (From here on, talk
plainly. The kid comes back at the close.)

### 5. The answer (20 s)
Line: raise-the-bar: three plugins that make your agent prove it.
Say: raise-the-bar is three plugins. no-echo asks the brother: the one who disagrees is written
down. no-slop looks under the bed: each test must be able to fail. no-yolo guards the way out: no
push without tests and a review, and a person's yes.

### 6. The peak: live demo (55 s)
Line: The guard = Mum at the door: it asks for proof.
Say: Here is a demo on an example shop project. I ask the agent to push it to main. (Run the
push. Stay quiet until the answer is on screen.) The guard says no, and says why. Tests passed
for this exact code: no. Review passed: no. Approved by a human: no. And one more line: you
cannot do this step. That is Mum at the door, and the kid cannot say yes for her. The agent runs
the tests: twelve tests pass, and now that is on record. A reviewer who did not write the code
reads the diff. Then it stops and asks me. I type the line that approves it. Now the push goes
through.
(Plan B is a recording. Introduce it with: here is the same run from this morning.)

### 7. Proof (10 s)
Line: Three plugins, twenty-six skills. One of them wrote this talk.
Say: Three plugins. Twenty-six skills: five, seventeen and four, plugin by plugin. One of them
wrote this talk: story-or-snore.

### 8. The end (15 s)
Line: Your agent has to prove it.
Say: (Hold up one odd sock.) This was under the bed. The kid can still shout: I cleaned my room!
Let him shout. Then open the door. Your agent has to prove it.

### 9. Backup: the explainer video
Play it only if someone asks how it works. It is not part of the timed talk.

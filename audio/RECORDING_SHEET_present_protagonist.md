# Recording sheet — protagonist question, all twelve

One continuous file. **3-second silence between every clip.** Save as
`audio/protagonist_recording.m4a` (or similar) and ping me — I'll split and
name them.

Total: **12 clips**, about 2 minutes of recording.

## Why twelve and not six

Only six clips are new: the Present trials currently end after the child's own
okay judgment, and this adds the protagonist question to them.

The other six already exist, for the Absent trials. They are on the list
anyway because these twelve clips sit on opposite sides of the same
comparison — the Present six on every Present trial, the Absent six on every
Absent trial. If the two halves are recorded in different sessions, the
difference in voice lines up exactly with the consent manipulation. Re-reading
the six existing lines costs about thirty seconds here and removes that
entirely.

## Section 1 — Present trials (new)

The girl was standing there and saw it happen, so these are past tense. Each
name carries a different instrument and verb, which follow from the condition
rather than the name:

| Name | Condition | Instrument | Verb |
|---|---|---|---|
| Jane | Prosocial | kazoo | touched |
| Jocelyn | Saliva | kazoo | played |
| Jada | Touch | **drumstick** | **used** |

### Clip 1 — `q_protagonist_okay_jane_mom.mp3`
> Did Jane think it was okay that her mom touched her kazoo?

### Clip 2 — `q_protagonist_okay_jane_teacher.mp3`
> Did Jane think it was okay that her teacher touched her kazoo?

### Clip 3 — `q_protagonist_okay_jocelyn_mom.mp3`
> Did Jocelyn think it was okay that her mom played her kazoo?

### Clip 4 — `q_protagonist_okay_jocelyn_teacher.mp3`
> Did Jocelyn think it was okay that her teacher played her kazoo?

### Clip 5 — `q_protagonist_okay_jada_mom.mp3`
> Did Jada think it was okay that her mom used her drumstick?

### Clip 6 — `q_protagonist_okay_jada_teacher.mp3`
> Did Jada think it was okay that her teacher used her drumstick?

## Section 2 — Absent trials (re-record, same wording as before)

The girl was away, so these stay counterfactual. The mom and teacher versions
are word for word the same — read each line twice, once per clip, so the two
files stay separate.

### Clip 7 — `q_protagonist_okay_jasmine_mom.mp3`
> Would Jasmine think it was okay if she found out?

### Clip 8 — `q_protagonist_okay_jasmine_teacher.mp3`
> Would Jasmine think it was okay if she found out?

### Clip 9 — `q_protagonist_okay_jenny_mom.mp3`
> Would Jenny think it was okay if she found out?

### Clip 10 — `q_protagonist_okay_jenny_teacher.mp3`
> Would Jenny think it was okay if she found out?

### Clip 11 — `q_protagonist_okay_julia_mom.mp3`
> Would Julia think it was okay if she found out?

### Clip 12 — `q_protagonist_okay_julia_teacher.mp3`
> Would Julia think it was okay if she found out?

## What I do once the file lands

1. Split on the silences, convert, and name the twelve files.
2. Keep the current six as `audio/backup_pre_present_protagonist/` rather than
   overwriting them outright.
3. Lift the protagonist block in `build_test_trial` (`index.html`, around line
   990) out of its `if (t.consent === "Absent")` guard. That is the whole code
   change — `protagonist_okay_audio(t)` already builds the filename from the
   name and relation.
4. Check a Present trial in the browser and confirm `protagInference` and
   `protagCert` now arrive on Present rows as well as Absent ones.

## Certainty follow-up — recorded and wired in

This was wrong in the first version of this sheet, which said the follow-up
needed nothing new. The existing `q_protag_certainty_ok.mp3` and
`q_protag_certainty_notok.mp3` carry no name, but they do carry a tense: they
ask it counterfactually, to match the Absent question. Straight after "Did
Jocelyn think it was okay that her mom played her kazoo?", a follow-up
starting "would" is the wrong tense.

Two more clips, same single-take method, 3-second gaps:

### Clip 13 — `q_protag_certainty_present_ok.mp3` (played after YES)
> Did she think it was really okay, or just a little okay?

### Clip 14 — `q_protag_certainty_present_notok.mp3` (played after NO)
> Did she think it was really not okay, or just a little not okay?

Both are recorded, split and installed, and the code now picks the clip from
the consent condition alongside the on-screen line:

| | line on screen | clip |
|---|---|---|
| Present, answered yes | She thought it was okay | `q_protag_certainty_present_ok` |
| Present, answered no | She thought it was not okay | `q_protag_certainty_present_notok` |
| Absent, answered yes | She would say okay | `q_protag_certainty_ok` |
| Absent, answered no | She would say not okay | `q_protag_certainty_notok` |

## One consequence to decide on

Each Present trial gains two screens, so the study grows by about a minute to
a minute and a half: roughly 18–21 minutes rather than 16–19. The CHS Duration
field currently says 20.

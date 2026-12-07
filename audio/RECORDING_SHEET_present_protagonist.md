# Recording sheet — protagonist question for the Present trials

Six clips. These add the protagonist-evaluation question to the three
**Present** trials, which currently end after the child's own okay judgment
and its certainty follow-up.

The Absent trials already ask this, phrased counterfactually because the girl
did not see what happened:

> Would Jasmine think it was okay if she found out?

The Present trials need the past-tense form, because the girl was standing
right there:

> Did Jada think it was okay that her mom used her drumstick?

## Which name goes with which instrument

Each name is bound to one condition, and the instrument and verb follow from
the condition, not from the name. Worth checking against the video before
recording — the three Present names use three different combinations:

| Name | Condition | Instrument | Verb |
|---|---|---|---|
| Jane | Prosocial | kazoo | touched |
| Jocelyn | Saliva | kazoo | played |
| Jada | Touch | **drumstick** | **used** |

## The clips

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

## What happens once these exist

The certainty follow-up needs nothing new: `q_protag_certainty_ok.mp3` and
`q_protag_certainty_notok.mp3` carry no name and are already recorded.

The code change is small — the protagonist block in `build_test_trial`
(`index.html`, around line 990) currently sits inside
`if (t.consent === "Absent")`. Lifting it out of that guard is the whole
change, because `protagonist_okay_audio(t)` already builds the filename from
the name and relation. **Do not make that change before the six files are in
`audio/`**, or the Present trials will request audio that does not exist.

## Two consequences worth deciding on

**Length.** Each Present trial gains two screens, so the study grows by about
a minute to a minute and a half: roughly 18–21 minutes rather than 16–19. The
CHS Duration field currently says 20.

**Voice.** These six clips sit opposite the six existing Absent clips in the
same comparison. If they are recorded in a different session, a different
room, or a synthesized voice, the difference in voice lines up exactly with
the consent manipulation — every Present trial in one voice, every Absent
trial in another. If anything other than the original setup is used, re-record
all twelve `q_protagonist_okay_*` clips the same way rather than only the six
new ones.

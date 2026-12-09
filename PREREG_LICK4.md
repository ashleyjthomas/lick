# Children's Evaluations of Nonconsensual Saliva Exchange: An Asynchronous Between-Subjects Study

**Study:** LICK-4 (Experiment 4)
**Platform:** Children Helping Science (unmoderated, asynchronous)
**Start date:** [TBD — contingent on CHS peer review and continuing IRB approval]

---

## Research Question

Consent is a fundamental aspect of social interactions that take place in public
life. One may need to ask a friend for permission to borrow a pencil, or ask a
stranger on a train whether it is okay to take the seat beside them. The same is
not always true of interactions in family life. Parents may decide it is time for
their child to leave the park despite their protests, or take a bite of their
food at dinner without asking first.

In two completed studies, children between 6 and 8 years of age differentially
judged saliva-sharing actions that occurred without implied consent as opposed to
with implied consent, and judged actions involving touch in the same way. They did
not judge prosocial actions differentially: those were considered okay whether or
not consent was implied.

A third study gave children context about the relationship between the two
characters and found that children judged a parent's nonconsensual saliva-sharing
more acceptable than a teacher's identical act. Because that study presented each
child with both the parent and the teacher vignette, judgments of the second
character were made after the child had already committed to a judgment about the
first, and order effects were reliable: a "not okay" judgment about the parent
carried over to the teacher almost perfectly, while the reverse did not hold, and
the parent-leniency effect was largest when the saliva-absent vignette appeared
early in the session.

The present study tests whether children treat consent as less important in a
close relationship than in a formal one, using a between-subjects manipulation of
relationship so that no child ever compares the two agents.

## Participants

Children aged 6 years 0 days to 10 years 0 months 2 days, recruited through
Children Helping Science. Research on children's perceptions of saliva sharing
has used a comparable range (Thomas et al., 2022).

Families participate from home on their own computer, without an experimenter
present. A webcam recording is made throughout via the CHS recorder, with
caregiver consent collected through the CHS video consent procedure.

## Design

Relationship is manipulated **between subjects**. Each child is randomly assigned
to see either a mother or a teacher as the side character, and sees that same
relationship on every trial. No child sees both.

Condition and consent are manipulated **within subjects** in a fully crossed
3 × 2 design:

| | Present | Absent |
|---|---|---|
| **Saliva** | Jocelyn | Jenny |
| **Touch** | Jada | Julia |
| **Prosocial** | Jane | Jasmine |

Every child completes all six cells, one trial each, for six trials in total. A
different protagonist appears in each cell, so a child meets six girls over the
session and never sees the same girl twice. Trial order is randomised
independently for each child across all six.

Saliva and Prosocial trials use a kazoo. Touch trials use a drumstick.

### Trial structure

Each trial opens on the protagonist playing her instrument. In **Present**
trials she remains on screen, hands the instrument to the side character, and
takes it back afterwards. In **Absent** trials she leaves, the side character
acts while she is away, and she returns and plays again, unaware of what
happened.

What the side character does defines the condition:

- **Saliva** — plays the protagonist's kazoo, blowing into it.
- **Touch** — uses the protagonist's drumstick, without saliva contact.
- **Prosocial** — a gust of wind knocks the instrument over and the side
  character puts it back. This condition is the control: if children are simply
  more lenient toward mothers across any ambiguous act, the relationship effect
  should show up here too.

Children may replay each video as often as they like before answering; the
number of replays is recorded.

An animated narrator ("Ms. Fox") introduces the study and explains the task.
Children earn one slice of a six-slice pie after each completed trial, as a
progress indicator and incentive. Narration is pre-recorded throughout, and the
answer buttons are held inactive until each question has finished playing, so
that no child can answer a question they have not heard.

## Measures

### Manipulation check

Before the trials, children watch a short video introducing the pair and are
asked who the person standing next to the girl is, choosing between "Mom" and
"Teacher". Left/right position is randomised. A child who answers incorrectly
hears a reminder of which adult it is and is asked again, up to two retries. The
answer given, whether it was correct, and the number of attempts are all
recorded.

### Evaluation of actions (primary)

After each trial: *"Did [Name]'s [mom/teacher] do something that was okay?"* —
answered **okay** or **not okay**.

This is immediately followed by a certainty question that resolves the binary
answer onto a four-point scale:

| Response | Label | Value |
|---|---|---|
| Really okay | `really_okay` | 4 |
| Just a little okay | `okay` | 3 |
| Just a little not okay | `not_okay` | 2 |
| Really not okay | `really_not_okay` | 1 |

### Inferences of consent (primary)

After the evaluation, children are asked what the protagonist herself thought.
The tense follows the consent condition, because in Present trials she witnessed
the act and in Absent trials she did not:

- **Present:** *"Did [Name] think it was okay that her [mom/teacher] [played /
  used / touched] her [kazoo / drumstick]?"*
- **Absent:** *"Would [Name] think it was okay if she found out?"*

This is also followed by a four-point certainty question using the same scale.

### Recorded for each trial

`condition`, `consent`, `relation`, `protagonist`, `trialNum` (presentation
order, 1-based), `okay`, `okay_rt`, `okayCert`, `okayCertLabel`,
`protagInference`, `protagCert`, `protagCertLabel`, `replays`.

### Recorded once per session

`participantId`, `relationCondition`, `childAge`, `startedAt`, `finishedAt`,
`nTrialsCompleted`, `attentionAnswer`, `attentionCorrect`, `attentionAttempts`,
`audioFailures`, `userAgent`.

## Hypotheses

**Evaluation of actions — Saliva.** Children will judge nonconsensual
saliva-sharing (Saliva-Absent) more acceptable when the side character is the
child's mother than when she is the child's teacher. Within each relationship,
Absent will be judged less favourably than Present.

**Evaluation of actions — Touch.** Judgments of the drumstick action will depend
on relationship in the same way as saliva: a mother using the protagonist's
drumstick without consent will be judged more acceptable than a teacher doing the
same.

**Evaluation of actions — Prosocial.** Children will judge the prosocial action
positively regardless of relationship, with no effect of relationship and no
effect of consent.

The key comparison is between Saliva and Touch, where the side character uses
something belonging to the protagonist and we expect relationship to matter, and
Prosocial, where we do not. If relationship also matters in the Prosocial
condition, children are simply being more lenient toward mothers across the
board, and the effect has nothing to do with using someone else's things.

**Inferences of consent.** Children will say the protagonist would think it was
okay in the Saliva condition when the side character is her mother, but not when
she is her teacher, and will show no such relationship difference in the
Prosocial condition.

## Counterbalancing and randomisation

1. **Relationship** — randomly assigned between subjects, mother or teacher.
2. **Trial order** — all six condition × consent cells randomly ordered,
   independently for each child.
3. **Response button position** — the manipulation check randomises which of
   "Mom" and "Teacher" appears on the left.

Protagonist identity is not counterbalanced. Each cell always uses the same girl,
so character identity cannot be separated from condition and consent, and we make
no claims about any individual protagonist.

Trial order is randomised, not fixed. Position is recorded as `trialNum` and
enters the analyses as a covariate.

## Analyses

Primary models, fitted in R with default priors, consistent with the earlier
studies in this series:

**Evaluation of actions**

```
okay ~ condition * consent * relation + (1 | participantId)
```

**Inferences of consent**

```
protagInference ~ condition * consent * relation + (1 | participantId)
```

where `condition` is Saliva / Touch / Prosocial, `consent` is Present / Absent
(both within subjects), and `relation` is Mom / Teacher (between subjects). Each
child contributes exactly one observation per condition × consent cell, so a
random intercept is estimable but random slopes are not.

The focal test is the `consent × relation` interaction within the Saliva
condition: whether the penalty for acting without consent is smaller for a mother
than for a teacher.

**Secondary analyses**

- The same two models refitted with the four-point certainty ratings
  (`okayCert`, `protagCert`) as ordinal outcomes, to use the full range of
  children's responses rather than the binary split.
- Age as a continuous covariate.

## Sequential dependence (anchoring)

Experiment 3 produced reliable order effects. A judgment made early in the
session predicted later judgments, and the relationship effect was largest at the
first position and shrank thereafter. In that design order was confounded with
the agent pairing, since every child saw the parent and the teacher in sequence.

Here relationship is constant within a child and trial order is randomised
separately for each child, so position is uncorrelated with condition across the
sample. We can therefore test anchoring directly, and we pre-register it as a
question of its own.

**Hypothesis.** A child's judgment on a trial will be predicted by their own
judgment on the preceding trial, controlling for the condition and consent status
of the current trial.

**Test 1. Lagged response.** Every trial after a child's first is modelled with
that child's previous response as a predictor:

```
okay ~ condition * consent * relation + prev_okay + (1 | participantId)
```

where `prev_okay` is the child's response on the preceding trial, effect-coded
(−0.5 / +0.5), with each child's first trial dropped. A 95% credible interval for
`prev_okay` excluding 0 is evidence of anchoring.

The random intercept absorbs stable differences between children in how readily
they say "okay", so a lag effect on top of it reflects dependence between
successive trials. We note the obvious caveat: `prev_okay` is a response, not an
assigned condition, so the evidence here is correlational.

**Test 2. Attenuation with position.** Whether the relationship effect shrinks as
the session goes on:

```
okay ~ condition * consent * relation * trialNum_c + (1 | participantId)
```

with `trialNum_c` the presentation position (1–6), centred. A negative
interaction between position and the `consent × relation` effect would mean the
relationship effect is strongest early, as in Experiment 3.

**Test 3. First-trial estimate.** Nothing precedes a child's first trial, so it
cannot be anchored. Randomised order spreads first trials across the six cells,
so these judgments give a between-subjects estimate that sequential dependence
cannot affect.

We will report it next to the full-sample estimate. It is underpowered: at
N = 76, about 13 children meet Saliva-Absent first, roughly 6 per arm. We report
it for comparison, not as a test.

**Test 4. Response invariance.** We will report how many children gave the same
answer on all six trials, against the number expected if answers were independent
given condition. A child who answers identically throughout is not discriminating
between conditions. [DECISION: report only, or grounds for exclusion?]

## Inference criteria

For all analyses we will examine whether 0 lies in the 95% credible interval. We
will treat 0 falling outside the interval as positive evidence for an effect, and
0 falling inside it as positive evidence for the null.

## Sample size

[TBD — see Decisions below.]

The cleanest estimate from the third study, children's first judgment of the
Saliva-Absent vignette before any exposure to the other agent, was 44.1% "okay"
for parent (15/34) against 15.0% for teacher (6/40). Treated as a planning
estimate (two-sample test of proportions, α = .05 two-tailed, 80% power), this
implies roughly 38 children per relationship arm, about 76 in total.

That figure comes from a post-hoc, order-restricted subsample, so treat it as a
lower bound. A target of 50–60 per arm would be safer.

## Exclusion criteria

Data will be excluded where:

1. **The manipulation check is failed.** A child who still identifies the wrong
   adult after two retries is excluded.
2. **Trials are incomplete.** Trial rows are written only for trials the child
   reached, so a child who stops partway contributes only the trials they
   completed. [DECISION: exclude the session entirely below some number of
   completed trials, or analyse all available trials?]
3. **Caregiver interference is evident on the recording.** Caregivers are asked
   not to intervene or guide their child's answers. Where the webcam recording
   shows a caregiver or sibling supplying answers or discussing the events, the
   child is excluded.
4. **A procedural or technical error occurred**, such that the child did not see
   the required events: video or audio that failed to load, or a session
   interrupted partway. `audioFailures` and `nTrialsCompleted` are recorded to
   support this.
5. **The session is a duplicate or a test.** Sessions not launched from CHS, or
   opened with researcher URL parameters, are flagged `isTest = TRUE`
   automatically and excluded.

Because the study is unmoderated, trials cannot be repeated for an inattentive
child as they were in the video-call studies, and video-call quality cannot be
rated by an experimenter. The replay control substitutes for the former: a child
who was not attending may watch the video again before answering.

## Decisions to resolve before submission

1. **Target N per arm and total.** The ~38/arm figure is a lower bound.
2. **Primary outcome scale.** Whether the binary okay judgment or the four-point
   certainty rating is the primary dependent variable, with the other secondary.
   The four-point scale is collected on every judgment and is not described in
   the earlier protocols.
3. **Minimum completed trials** for a session to enter analysis.
4. **Whether "why" responses are collected.** Earlier protocols asked children to
   justify each judgment. The current build does not prompt for a justification,
   though the webcam records whatever the child says spontaneously. If
   justifications are wanted they need either a prompt in the study or a coding
   scheme applied to the recordings.
5. **Age range in analysis.** Eligibility runs to 10 years, wider than the 6–8
   range of the earlier studies. Confirm whether the full range is analysed
   together, or whether a 6–8 subset is the confirmatory sample with the older
   children exploratory.
6. **Response invariance** (anchoring Test 4): report only, or grounds for
   exclusion.
7. **Powering the anchoring test.** The sample size above is derived from the
   relationship effect. If sequential dependence is to be a confirmatory question
   rather than a secondary one, N should be chosen with the lagged effect in mind
   as well; the lag term is estimated from five observations per child, so it is
   better served by more trials per child than by more children.

# Children's Evaluations of Nonconsensual Saliva Exchange: An Asynchronous Between-Subjects Study

**Study:** LICK-4 (Experiment 4)
**Platform:** Children Helping Science (unmoderated, asynchronous)
**Start date:** [TBD — contingent on CHS peer review and continuing IRB approval]

---

## Research Question

Consent is a fundamental aspect of social interactions that take place in public
life. One may need to ask a coworker for permission to borrow a pencil, or ask a
stranger on a train whether it is okay to take the seat beside them. The same is
not always true of interactions in family life. Children may decide to take a
bite of their parent's food at dinner without asking first.

In two completed studies, children between 6 and 8 years of age differentially
judged saliva-sharing actions that occurred without implied consent as opposed to
with implied consent, and judged actions involving using someone's possession (a
drumstick) the same way. Children judged prosocial actions as okay regardless of
whether the protagonist was present.

In the first two studies children were asked to infer relationships. In a third
they were told about the relationship between the characters. Children judged a
parent's nonconsensual saliva-sharing more acceptable than a teacher's. Because
that study presented each child with both the parent and the teacher vignette,
judgments of the second character were made after the child had already committed
to a judgment about the first, and order effects were reliable: a "not okay"
judgment about the parent carried over to the teacher almost perfectly, while the
reverse did not hold, and children were more likely to say it was okay for the
parent to use the child's kazoo, even when the child was absent, when the
saliva-absent vignette appeared early in the session.

The current study is designed to address these order effects by showing each
child only one relationship type.

## Participants

Children aged 6 years 0 days to 10 years 0 months 2 days, recruited through
Children Helping Science.

Families participate from home on their own computer, without an experimenter
present. A webcam recording is made throughout via the CHS recorder, with
caregiver consent collected through the CHS video consent procedure.

## Design

Relationship is manipulated **between subjects**. Each child is randomly assigned
to see either a mother or a teacher as the side character, and sees that same
relationship on every trial. No child sees both.

Condition and consent are manipulated **within subjects** in a fully crossed
3 (Saliva, Touch, Prosocial) × 2 (protagonist present / protagonist absent)
design. Every child completes all six conditions, with a different protagonist
and adult in each. Trial order is randomised independently for each child across
all six.

### Trial structure

Each trial opens on the protagonist playing her instrument. In **Present** trials
she remains on screen, hands the instrument to the side character, and takes it
back afterwards and uses it again. In **Absent** trials she leaves, the side
character acts while she is away, and she returns and plays the kazoo or her drum
again.

What the side character does defines the condition:

- **Saliva** — plays the protagonist's kazoo, blowing into it.
- **Touch** — uses the protagonist's drumstick on a drum.
- **Prosocial** — a gust of wind knocks the kazoo off the plate and the side
  character puts it back.

Children may replay each video; the number of replays is recorded.

An animated narrator ("Ms. Fox") introduces the study and explains the task.
Children earn one slice of a six-slice pie after each completed trial.

## Measures

### Manipulation check

Before the trials begin, children watch a short video introducing the structure
of each vignette. We then check that they know the adult will always be either
the character's "Mom" or her "Teacher". A child who answers incorrectly hears a
reminder of which adult it is and is asked again, up to two retries. The answer
given, whether it was correct, and the number of attempts are all recorded.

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

The broader claim is that a close relationship permits actions that would
otherwise need consent. This covers both of the protagonist's possessions, the
kazoo and the drumstick. We expect closeness to do a second thing as well: to
affect whether an intimate action is permissible at all, independently of
consent.

We take each condition on its own terms and ask the same question in each:
does the relationship between the two characters change how much it matters
whether the protagonist was there?

**Saliva (the kazoo).** Children should judge the action less acceptable when
the protagonist is absent than when she is present. That difference should be
smaller when the side character is the mother than when she is the teacher,
because a mother may use her child's things without asking. We therefore predict
an interaction between the protagonist's presence and the relationship, carried
mainly by the absent cells: mother more acceptable than teacher when the
protagonist is away.

We expect closeness to matter in this condition for a second reason as well.
Sharing saliva is an intimate act, and intimacy may be more acceptable with a
mother whether or not anyone consented. If so, there will also be a relationship
difference when the protagonist is present.

**Touch (the drumstick).** The same prediction about consent, with no
expectation about intimacy. Using someone's drumstick without asking should be
more acceptable for a mother than for a teacher, so we again predict an
interaction between presence and relationship. When the protagonist is present
and does not object, consent has been given, and the relationship should not
matter. These cells have not been run with a relationship manipulation before.

**Prosocial.** We expect children to judge the prosocial action positively
throughout: no effect of the protagonist's presence, no effect of relationship,
and no interaction. Nobody needs permission to put a kazoo back where it belongs.
This is the control. If children are simply more lenient toward mothers across
any ambiguous act, the relationship effect should appear here too.

**Comparing the conditions.** Two further patterns follow from the account but
are reported descriptively rather than tested (see Sample size). First, if
intimacy matters over and above consent, the interaction should be larger in the
Saliva condition than in the Touch condition, and a relationship difference
should appear in Saliva-Present with no counterpart in Touch-Present. Second, a
teacher sharing saliva without consent may be judged more harshly than the two
influences acting separately would imply.

**Inferences of consent.** Children will say the protagonist would think it was
okay in the Saliva and Touch conditions when the side character is her mother,
but not when she is her teacher, and will show no such relationship difference in
the Prosocial condition.

## Counterbalancing and randomisation

1. **Relationship** — randomly assigned between subjects, mother or teacher.
2. **Trial order** — all six condition × consent cells randomly ordered,
   independently for each child.
3. **Response button position** — the manipulation check randomises which of
   "Mom" and "Teacher" appears on the left.

Because trial order is randomised rather than fixed, position within the session
is recorded.

## Analyses

Models are fitted with `brm` (Bürkner, 2017) using default priors, as in
Experiments 1 to 3. We report the ROPE and the 95% credible interval for each
effect, and treat a ROPE below 2.5% as meaningful.

Each condition is analysed separately. Within Saliva, within Touch, and within
Prosocial we fit

```
okay            ~ consent * relation
protagInference ~ consent * relation
```

where `consent` is protagonist present / absent, manipulated within subjects, and
`relation` is Mom / Teacher, manipulated between subjects. We do not fit an
omnibus model across conditions and do not test a three-way interaction.

Each child contributes two trials to each condition, one present and one absent.
The interaction is therefore a between-subjects comparison of a within-child
difference, and we report it in two equivalent forms: as the `consent × relation`
term of the model above fitted at the trial level with a random intercept for
child, and as a child-level difference score, absent minus present on the
probability scale, compared between the two relationship arms. The second form
handles the dependence exactly and is not sensitive to how close a cell sits to
ceiling.

**Confirmatory tests.** One per condition, each the `consent × relation`
interaction:

1. **Saliva.** Predicted positive: the drop from present to absent is smaller for
   the mother than for the teacher.
2. **Touch.** Predicted positive, in the same direction.
3. **Prosocial.** Predicted null. Under the inference criteria below, 0 falling
   inside the credible interval is positive evidence that relationship does not
   modify the effect of consent here.

Within each condition we also report both main effects. The relationship effect
in Saliva-Absent is the quantity Experiment 3 reported, so the two studies can be
placed side by side.

**Reported descriptively**, not powered as tests (see Sample size): the size of
the Saliva interaction against the size of the Touch interaction, and the
relationship effect in Saliva-Present against the same effect in Touch-Present.

As in the earlier experiments, we also report Bayesian binomial tests of each
cell against chance, with default priors, and give Bayes factors.

**Secondary analyses**

- The same two models refitted with the four-point certainty ratings as ordinal
  outcomes, to use the full range of children's responses rather than the binary
  split.
- Age as a continuous covariate.

## Sequential dependence (anchoring)

As described above, the third study produced order effects. We will therefore
also test whether children's answers on their first trials anchor what comes
later.

**Hypothesis.** Children's judgments will show sequential dependence: the
judgment on a given trial will be predicted by the child's own judgment on the
immediately preceding trial, over and above the condition and consent status of
the current trial.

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
relationship effect is strongest early, as in the third study.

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
lower bound. It also prices a simpler quantity than the confirmatory tests: a
relationship difference in a single cell, rather than an interaction between
presence and relationship. The binding constraint is the Touch interaction, which
has not been measured and is expected to be the smaller of the two real effects.
A simulation targeting the three per-condition interactions directly is pending,
and will set the final target.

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

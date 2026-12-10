# Children's Evaluations of Nonconsensual Saliva Exchange: An Asynchronous Between-Subjects Study

**Study:** LICK-4 (Experiment 4)
**Platform:** Children Helping Science (unmoderated, asynchronous)
**Registered:** 2026-12-10

> This file is the text as registered. It is not a working draft — changes to the
> registered design belong in a dated amendment, not in edits to this text. The
> earlier working draft, with the per-condition analysis detail and the list of
> open decisions, is in git history at commit `a75ffb0`.

---

## Background

Consent is a fundamental aspect of social interactions that take place in public
life. One may need to ask a coworker for permission to borrow a pencil, or ask a
stranger on a train whether it is okay to take the seat beside them. The same is
not always true of interactions in particular relationships. Children may decide
to take a bite of their parent's food at dinner without asking first.

In two completed studies, children between 6 and 8 years of age differentially
judged saliva-sharing actions that occurred without implied consent as opposed to
with implied consent, and judged actions involving using someone's possession (a
drumstick) the same way. Children judged prosocial actions as okay regardless of
whether the protagonist was present. In the first two studies children were asked
to infer relationships. In a third we were interested in whether children see
some relationships as conferring consent implicitly. Here they were told about
the relationship between the characters–a child either appeared with a mom or a
teacher. Overall, children judged a saliva-sharing with parents more acceptable
than a teacher's. However, we found strong order effects, children were more
likely to say it was okay for the parent to use the child's kazoo (the
saliva-sharing act), even when the child was absent, when it was in the first
block of the session rather than later. The current study is designed to address
these order effects by showing each child only one relationship type. We also
predict that the order of the conditions will affect children's answers.

## Participants

Children aged 6 years 0 days to 10 years 0 months 2 days, recruited through
Children Helping Science.

## Design

Relationship is manipulated between subjects. Each child is randomly assigned to
see either a mother or a teacher as the side character.

Condition and consent are manipulated within subjects in a 3 (Conditions: Saliva,
Drumstick, Prosocial) × 2 (Consent: protagonist present / protagonist absent)
design. Every child completes all six conditions, with a different protagonist
and mom/teacher in each. Trial order is randomized.

### Trial structure

Each trial opens on the protagonist playing her instrument (either a kazoo or
drum). In Present trials, she remains on screen, hands the instrument to the side
character, and takes it back afterward and uses it again, or observes the adult
return the kazoo to the plate in the prosocial condition. In absent trials she
leaves, the side character acts while she is away, and she returns and plays the
kazoo or her drum again.

What the side character does defines the condition:

* Saliva — plays the protagonist's kazoo, blowing into it.
* Drumstick — uses the protagonist's drumstick on a drum.
* Prosocial — a gust of wind knocks the kazoo off the plate and the side
  character puts it back.

Children may replay each video; the number of replays is recorded. An animated
narrator ("Ms. Fox") introduces the study and explains the task. Children earn
one slice of a six-slice pie after each completed trial.

## Measures

### Manipulation check

Before the trials begin, children watch a short video introducing the structure
of each vignette, saying for example "in every story you will see today you'll
see a girl and her mom/teacher". We then check to make sure children understand
this part and correct (if necessary)

### Evaluation of actions (primary)

After each trial children are asked, "Did [Name]'s [mom/teacher] do something
that was okay?" — answered okay or not okay. This is followed by a certainty
question that resolves the binary answer onto a four-point scale: Really okay (4)
Just a little okay (3) Just a little not okay (2) Really not okay (1)

### Inferences of consent (primary)

After the evaluation, children are asked what the protagonist herself thought.
The tense depends on the condition, because in Present trials the protagonist
witnesses the act and in Absent trials she does not: Present: "Did [Name] think
it was okay that her [mom/teacher] [played / used / Drumsticked] her [kazoo /
drumstick]?" Absent: "Would [Name] think it was okay if she found out?" This is
also followed by a four-point certainty question using the same scale.

## Hypotheses

The broader hypothesis is that a close relationship permits actions that
otherwise require consent, including both the kazoo and drumstick items. We also
expect relationships to attenuate whether intimate actions are permissible at
all. We are likely underpowered to do so, but we will investigate whether a
three-way interaction exists such that relationship affect, present and absent,
differs across touch, saliva, and prosocial behavior.

Predictions: We will get main effects of relationship (actions by parents will be
more permissible), consent (present actions will be more permissible), and
condition (permissibility will be judged as most permissible for prosocial
actions, then drumstick actions, then saliva actions). However, children will
judge both the consensual and nonconsensual saliva-sharing (Saliva-Absent) more
acceptable when the side character is the child's mother than when she is the
child's teacher. Children will also judge both the consensual and nonconsensual
drumstick action (Touch-Absent) more acceptable when the side character is the
child's mother than when she is the child's teacher. Children will judge the
prosocial action positively regardless of relationship, with no effect of
relationship and no effect of consent. We also predict that children will say the
protagonist would think it was okay in the Saliva and Drumstick conditions when
the side character is her mother, but not when she is her teacher, and will show
no such relationship difference in the Prosocial condition.

## Counterbalancing and randomization

Relationship — randomly assigned between subjects, mother or teacher.; Trial
order — all six trials are randomized

## Analyses

### Primary Analyses

Our confirmatory analysis will test for an interaction separately for each of the
three conditions in the evaluation of actions.

```
okay_score      ~ consent * relation + (1 | participant)
protagInference ~ consent * relation + (1 | participantId)
```

We will report both a binomial model which will only consider okay/not okay and
an ordinal model to analyze the the likert scaled items.

Exploratory model:

```
okay            ~ condition * consent * relation + (1 | participantId)
protagInference ~ condition * consent * relation + (1 | participantId)
```

condition is Saliva / Drumstick / Prosocial, consent is Present / Absent (both
within subjects), and relation is Mom / Teacher (between subjects).

### Secondary analyses

Age as a continuous covariate.

Sequential dependence (anchoring). As described above, our previous study
produced strong order effects. We will therefore investigate these effects in
three ways. First, we will therefore also test whether children's answers on
their first trials anchor what comes later. To do so we will use a lagged
response approach. Every trial after a child's first is modeled with that child's
previous response as a predictor: `okay ~ condition * consent * relation +
prev_okay + (1 | participantId)`. Where prev_okay is the child's response on the
preceding trial, effect-coded (−0.5 / +0.5), with each child's first trial
dropped. A 95% credible interval for prev_okay excluding 0 is evidence of
anchoring. The random intercept absorbs stable differences between children in
how readily they say "okay", so a lag effect on top of it reflects dependence
between successive trials. We note the obvious caveat: prev_okay is a response,
not an assigned condition, so the evidence here is correlational. Second we will
test whether position affects children's answers. Whether the relationship effect
shrinks as the session goes on: `okay ~ condition * consent * relation *
trialNum_c + (1 | participantId)`. with trialNum_c the presentation position
(1–6), centred. A negative interaction between position and the consent ×
relation effect would mean the relationship effect is strongest early, as in the
third study.

Finally, we will perform a first-trial estimate. We will also look at the effects
in just children's first answers.

Finally, we will report how many children gave the same answer on all six trials,
against the number expected if answers were independent given condition. A child
who answers identically throughout is not discriminating between conditions. We
will reanalyze the data excluding these children.

## Inference criteria

For all analyses we will examine whether 0 lies in the 95% credible interval. We
will treat 0 falling outside the interval as positive evidence for an effect, and
0 falling inside it as positive evidence for the null.

## Sample Size and Stopping Rule

We will recruit a minimum of 100 children, 50 per relationship arm, and analyse
the data at three preregistered points: at 100, 140, and 200 children meeting
inclusion criteria. At each point we compute the Bayes factor for the consent ×
relation interaction in the Saliva condition, using a Bayesian
independent-samples t-test on children's difference scores (absent minus
present). Data collection stops when BF₁₀ exceeds 3 or falls below 1/3, and
otherwise continues to the next checkpoint. Collection stops at 180 regardless of
the result. Because sessions are collected asynchronously and some are excluded
after the fact, the checkpoints are targets rather than exact stopping points: we
will analyze at the first point at which the number of included children reaches
each target, and report the realized sample size at each look.

## Exclusion criteria

Data will be excluded where: A child fails the manipulation check fails. A child
who still identifies the wrong adult after two retries is excluded. Caregiver
interference is evident on the recording. Caregivers are asked not to intervene
or guide their child's answers. Where the webcam recording shows a caregiver or
sibling supplying answers or discussing the events, the child is excluded. A
procedural or technical error occurred, such that the child did not see the
required events: video or audio that failed to load, or a session interrupted
partway. `audioFailures` and `nTrialsCompleted` are recorded to support this.

# LICK-4 — edits before submitting to CHS

From the CHS peer-reviewer checklist, run 2026-12-02 against the study ad and the
current code. Grouped by where the edit happens.

---

## 1. Study Ad — CHS web form ("Edit Study Ad")

- [ ] **Title.** "Knowledge, Consent, and Sharing" is three abstract nouns, the
      academic pattern the standards call out, and "Consent" with no context is
      easy to misread. Options, all 3–5 words and drawn from the stimuli:
      "Whose Kazoo Is It?", "Is That Okay?", "Jada's Drumsticks".

- [ ] **Who Can Participate** — remove the language requirement (only permitted
      when the study is about language) and the restated age filter. Replace with:

  > Any child in the age range can take part. You'll need a computer with a
  > webcam and the sound turned on, and a grown-up nearby for the setup at the
  > beginning.

- [ ] **What Happens** — remove the duration (belongs in the Duration field
      only, unless over 30 minutes), and stop naming mom/teacher, which both
      primes the attention check and describes a design the child won't get,
      since relationship is between-subjects. Replace with:

  > Your child will watch six short videos of a girl playing a musical
  > instrument with a grown-up. Sometimes the grown-up uses the girl's
  > instrument while she is there, and sometimes while she is away. After each
  > video, your child answers whether what happened was okay or not okay, and
  > how strongly they think so. An animated fox named Ms. Fox explains the game
  > and keeps them company, and they earn a piece of pie after each video.

- [ ] **Compensation** — add a line for families outside the US:

  > Families outside the US should check that an Amazon.com code works for them
  > before taking part.

- [ ] **What We're Studying** — one comma: "involve consent, like sharing
      belongings". Otherwise leave it; it is specific, readable, and says why
      the question matters.

---

## 2. CHS study design code ("Edit Study Design", chs_shell.js)

**Leave the consent `procedures` / `purpose` / rights strings alone** — approved
verbatim. In the submission note, say so, because a reviewer is likely to query
the "we schedule 30–45-minute sessions" line in an unmoderated study with a
20-minute Duration field.

- [x] **Debrief: add an if-then prediction.** The standards want the design
      walked through concretely. Something like:

  > If children think a mom has more licence than a teacher does, we expect them
  > to say it was okay more often when the mom used the instrument, and
  > especially when the girl was not there to see it.

- [x] **Debrief: reassure about the individual child.** Currently missing:

  > There are lots of reasons a child might answer one way or another on any
  > given question, including how tired or playful they are feeling, so we look
  > at averages across many children and many videos rather than at any one
  > answer.

- [x] **Debrief: say payment does not depend on performance.**

  > Your gift card does not depend on how your child answered or on finishing
  > every video.

- [ ] *(optional)* A "learn more" link, formatted
      `<a href='https://…' target='_blank' rel='noopener'>`.

- [x] **Popup fallback in `open_game`.** The button calls `window.open` from
      `on_finish`. If a blocker stops it, the family is left on a screen whose
      only instruction is to click the button that just failed. Add a visible
      link to the same URL as a fallback.

- [x] **Fix the header comment.** It claims the consent strings "stop being
      true" once data lands in a Google Sheet. They don't: "recorded through
      Lookit" refers to the webcam video, which does go to CHS.

---

## 3. Game (index.html, GitHub Pages)

- [x] **Age dropdown stops at 9.** The CHS maximum cutoff is 10 years 0 months
      2 days, so a child who just turned 10 is eligible, cannot pick an age, and
      the Start button never unlocks. Add 10, or drop the question — CHS already
      knows the child's age precisely.

- [x] **First name removed.** It was collected on the welcome screen and written
      to the sheet as `firstName`, but never displayed and never needed to join
      rows, since `participantId` and `chsId` do that. Gone from the screen and
      from the data.

---

## 3b. Data sheet — restructured

Was one row per child, 98 columns, 84 of them trial columns. Trial position
lived in the column name, which is where order effects are hardest to model,
and the header drifted every time the design changed: cutting the memory
question orphaned 12 columns that older rows still had values in.

Now two tabs, joined on `participantId`:

| tab | grain | columns |
|---|---|---|
| `Sessions` | one row per child | 14 |
| `Trials` | one row per trial | 15 |

```r
sessions <- read_sheet(url, sheet = "Sessions")
trials   <- read_sheet(url, sheet = "Trials")
dat <- trials |>
  left_join(sessions, by = "participantId") |>
  filter(isTest == "FALSE")
```

- `trialNum` is presentation order, 1-based — a real column, so order goes on
  the right-hand side of a model without reshaping first.
- `isTest` flags any session not launched from CHS (no `pid`, or no
  `response_uuid`) or opened with a researcher URL param. `LOCAL_*` rows will
  keep appearing during collection, since anyone can open the Pages URL.
- Trial rows are written only for trials the child actually reached, so a child
  who stops after two leaves two rows rather than two plus four blanks.
- Dropping Prosocial now changes no structure at all: the writer reads the
  trial count off the data instead of a hard-coded 6.

- [ ] **Deploy the receiver.** `scripts/apps_script.gs` → Extensions > Apps
      Script > select all > paste > Save. Then Deploy > Manage deployments >
      edit > Version: **New version**. Saving alone does not update the live
      URL. Do this *before* pushing the game, so the first post lands in a
      receiver that understands it.
- [ ] **Rename the old `Data` tab** to `Data_archive_wide`. Nothing writes to
      it any more. The new tabs are created automatically on the first post.

---

## 4. Decisions needed

- [ ] **Title** — see above.
- [ ] **Prosocial in or out.** Out takes the session from ~16–19 min to ~13–16.
      If out, the pie needs handling: it is hard-coded to six slices and Ms.
      Fox's recorded line promises six, so either re-record that line or keep
      six slices and award them another way.
- [x] **First name** — dropped.

---

## 5. Before submitting — not text edits

- [ ] **Preview the whole study on CHS, end to end.** Never yet run for real.
      Watch for: the game tab actually opening; the CHS tab advancing by itself
      off "Is the game finished?"; a row landing on the `Sessions` tab with
      `chsId` filled in and `isTest` reading `FALSE`; six rows on `Trials`.
- [ ] **Check the thumbnail** (`forlick.jpg`): single focal element, no text or
      logo, legible small, rights to use, and — if it shows people — that it
      adds to the diversity of what is currently on the studies page.
- [ ] **Listen to a full trial at 1.2×** and judge it for a six-year-old.
      `?speed=1` plays the original pace for comparison.
- [ ] **Colorblind check** on the okay / not-okay and certainty buttons: they
      are green versus red, the worst pairing. Probably fine because each also
      carries a thumbs icon and a text label, but confirm with a simulator.
- [ ] **Fraud confirmations** to CHS: read the Rogues Gallery, inspect each
      consent video before paying, report suspicious accounts.
- [ ] **Submit for approval**, and set the study discoverable and active. It is
      currently "created" and private.

---

## Not changing, and why

- **Consent text** — approved verbatim.
- **"What We're Studying"** — already meets the standard.
- **Compensation structure** — amount, Amazon.com, timeline and conditions are
  all present and consistent with the debrief.
- **Webcam consent at the start, parent role, child instructions, clear ending,
  HTTPS** — all already meet the checklist.

## Not checkable from text

The thumbnail, the audio, the videos, and the flow in motion. A reviewer sees
all four. So does a six-year-old.

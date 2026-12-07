# LICK-4 — edits before submitting to CHS

From the CHS peer-reviewer checklist, run 2026-12-02 against the study ad and the
current code. Grouped by where the edit happens.

---

## 1. Study Ad — CHS web form ("Edit Study Ad")

- [x] **Title** — changed.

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

## 3c. CHS peer reviewer — run 2026-12-04

Three points from a reviewer who went through the study. All three are written
and committed (`68b9e49`, `fbfa877`), but none is live, so they stay unticked:
the first needs a re-paste into CHS Edit Study Design, the other two need a
push to GitHub Pages. Tick each once it is actually deployed.

- [ ] **Fullscreen came before the camera permission prompt.** Chrome takes a
      tab out of fullscreen in order to show that prompt, so the reviewer was
      dropped straight back out of it and the step achieved nothing.
      `enter_fullscreen` now runs *after* `video_config`, by which point
      permission is granted for the origin and nothing later re-prompts.
      **Re-paste `chs_shell.js` into Edit Study Design.**

- [ ] **The story videos were small.** They were pinned at 600px against a
      1280×720 source — under half native size. Now a shared
      `.lick4-story-video` class, capped at `min(980px, 90vw)` and `60vh`, so
      they are still never upscaled and the Watch again / Next row stays above
      the fold. Measured: 980×551 on a 1680-wide window (was 600×338), and
      747×420 on a 1024×700 one, with both buttons on screen and no
      scrollbar. Applies to the attention-check intro video too.

- [ ] **The pie was underexplained.** The whole explanation lived in a 12.4s
      fox audio clip with nothing written on screen, so a child who talked
      over her reached trial 1 with an unexplained tin in the corner. Added a
      caption under the fox — "Every finished video earns one piece of pie.
      Six pieces fills the whole tin." — and grew the spotlighted tin from
      170px to 200px so its six empty slots are legible.

One thing left alone, because fixing it means re-recording: the fox says "See
the pie tin **down here**?" while the tin is spotlighted mid-screen beside
her, and it only slides to the corner after the child clicks Next. If the
audio is ever recut, that line is worth changing.

---

## 3d. Protagonist question added to the Present trials

Every trial now asks what the girl herself thought, not just the Absent ones.
The wording lives in the audio rather than the code: Absent stays
counterfactual ("would she think it was okay if she found out?"), Present is
past tense, because she was standing there.

All twelve clips were recorded in one take, including the six that already
existed. The six Present clips face the six Absent clips across the same
comparison, so recording only the new half would have put a change of voice
exactly on the consent manipulation. The old six are in
`audio/backup_pre_present_protagonist/`.

Both consent conditions now run the same six screens: animation, okay,
okay-certainty, protagonist, protagonist-certainty, pie slice. `protagInference`
and `protagCert` arrive on every trial row instead of half of them — no schema
change, the columns already existed.

- [ ] **Spot-check the clips.** The split was by silence, so the twelve
      segments were named in the order they were read. Play one Present and
      one Absent clip and confirm the words match the file name. This is the
      one thing that cannot be verified from the audio automatically.

---

## 4. Decisions needed

- [x] **Title** — changed on CHS.
- [x] **Prosocial stays in.** Six trials, ~16–19 minutes. The pie keeps its six
      slices and Ms. Fox's recorded line stays true, so nothing to re-record.
- [ ] **Duration.** Was ~16–19 min, and the parent instructions say "about 20
      minutes". Adding the protagonist question to the Present trials (see 3d)
      puts it at roughly 18–21, so 20 is now at the bottom of the range rather
      than above it. Either set the CHS Duration field to 25, or re-time a
      full run and keep 20 if it holds.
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

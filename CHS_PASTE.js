// CHS exposes the response UUID as a URL param; pass it to the game so the
// Google Sheet row can be joined to the CHS session and its video. Built once,
// up here, because both the button and the fallback link below need it.
const GAME_LINK = (function() {
    const chsid = new URLSearchParams(window.location.search).get('response_uuid') || '';
    return `${GAME_URL}?pid=${encodeURIComponent(assigned_condition)}`
         + `&chsid=${encodeURIComponent(chsid)}`;
})();

const open_game = {
    type: jsPsychHtmlButtonResponse,
    // The plain link is a fallback, not decoration. window.open() runs in
    // on_finish, which some popup blockers treat as not-a-user-gesture; when
    // one does, the button appears to do nothing and the only instruction on
    // screen is to press the button that just failed. A real link always works.
    stimulus: `
        <div style="text-align:center; max-width: 560px; margin: 0 auto;">
            <h2>Open the game</h2>
            <p>Click below to open it in a new tab, then sit with your child while
               they play. Return to this tab when the game is finished.</p>
            <p style="font-size: 15px; color: #666; margin-top: 26px;">
                If nothing opens, your browser may have blocked it.
                <a href="${GAME_LINK}" target="_blank" rel="noopener">Open the game here</a>
                instead, and leave this tab open.
            </p>
        </div>`,
    choices: ["Open the game 🦊"],
    on_finish: function() {
        window.open(GAME_LINK, "_blank");
    },
    data: { name: "open_game", assigned_condition: assigned_condition }
};

/* ---- and, further down, replace the whole `const debrief = {...};` block ---- */

// Debrief text started as the all-in-CHS experiment.js wording, plus three
// things the CHS standards ask for: a concrete if-then prediction, a note that
// one child's answers aren't read on their own, and that payment doesn't
// depend on performance. This text is not IRB-approved verbatim, so it can be
// edited here.
const debrief = {
    type: jsPsychHtmlButtonResponse,
    stimulus: `<p style="padding: 1em; margin: 0 auto 4% auto; max-width: 950px; border: medium solid #87b79f; border-radius: 5px; background-color: #effbf5; font-size: 26px; line-height: 1.3;">
        Thanks to you and your child for participating in our study!
        <br style="line-height:60px;">
        <b>Description of study:</b> This study examines how children
        ages 6 to 9 think about consent in social relationships. We
        show children short stories about a girl and either her mom
        or her teacher, where the side character interacts with the
        girl's musical instrument in different ways &mdash; sometimes
        with the girl's knowledge, and sometimes while the girl is
        away. We ask children whether each action was &ldquo;okay&rdquo;,
        and what the girl herself would think if she found out. We
        randomize the order of trials and the assignment of
        protagonists to conditions across children. We are interested
        in whether children's evaluations of actions depend on whether
        the action was consensual, what kind of action it was, and the
        relationship between the people involved.
        <br style="line-height:60px;">
        <b>What we expected:</b> if children think a mom has more licence
        than a teacher does, we expect them to say it was okay more often
        when the mom used the instrument, and especially when the girl was
        not there to see it.
        <br style="line-height:60px;">
        <b>About your child's answers:</b> there are lots of reasons a child
        might answer one way or another on any given question, including how
        tired or playful they are feeling, so we look at averages across many
        children and many videos rather than at any one answer. There are no
        right or wrong answers here.
        <br style="line-height:60px;">
        <b>Payment:</b> we will send you a $5 Amazon gift code using the
        email you provided. This can take up to two weeks, but if you
        have not received one by then, please let us know. Your gift card
        does not depend on how your child answered, or on finishing every
        video.
        </p>`,
    // A final button has to exist: clicking it ends the jsPsych timeline, which
    // is how CHS learns the session is complete. Labelled "Finish" and left at
    // normal size, matching RELKIND — the old oversized "Submit" read as a
    // second submission step on top of the one CHS provides.
    choices: ["Finish"],
    data: { name: "debrief" }
};

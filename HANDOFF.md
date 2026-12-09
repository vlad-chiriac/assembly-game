# Handoff: the revision branch (2026-12-09)

**Status:** built and checked on branch `revision` (from `restructure`); never push or merge. Design:
`docs/superpowers/specs/2026-12-09-revision-design.md`. Length was not a concern: the teacher will cut by hand.

## What changed (one commit each)

- `957b102` the "use your own text" feature removed.
- `3dabe2b` shared phiX data: the Illumina slideshow's and paired stage's fragment (`fragment_at`, `fragment_length`, `read_length`), the DNA
  k-mer line (bases 29-54) and `dna_ks` [4, 5]; texts take `{overlap}`, `{repeat}` and the lengths as placeholders.
- `d68edfa` board flags: `hide_sentence`, `preplace` (reads over the puzzle's `focus` columns left in the tray),
  `one_at_a_time` (stage 5), `ask_weakest` (DNA overlaps), the paired board starts with A R1 placed.
- `ee6fed5` Illumina slideshow: a core route of 16 slides; More detail shows index, tip, bend, copy and split (21 slides;
  `illumina_detail_slides`, `illumina_detail`); predict the first base before Read 1; a phasing slide (`phasing_cycles`).
- `2a9811f` stage 3: slides are a list on the shared `make_slides` deck; a "which read crosses the cut?" question;
  short intro and an analogy table (`seq-analogy`).
- `26a3e63` Real DNA: R1/R2 files slide and the gap slide on the paired route; Phred decision (either Q10 base is
  right); simulated-reads wording; Unicycler's several k; a guess before the reads' support at the build stage's
  first fork.
- `18dfa33` new trimming stage (activity `trim`): adapter in a short insert's read, Read 2's low-quality end, and a
  FastQC-style chart of 40 simulated reads before and after (`quality_chart`, seeded by `trim_seed_offset`).
- `a4e9092` assembly report (the `n50` stage): QUAST-style table and bars at k = 4 or 5; after the N50 is found, force
  a join across the repeat (N50 10 to 17 bp), say what evidence it had, check it against the known stretch.
- recall for Real DNA rewritten in the practical's order (no RNA questions); key points map to its steps; the
  comment above `stages` gives the practical's order.
- after feedback: "film" renamed to the Illumina slideshow everywhere (stage `illumina`, `show_illumina`,
  `.strand-slides`); stage 3's crossing question shows the original text over copy 1's pair, says the copy 2 reads can
  be clicked, and places any pick under the original with its shared letters marked (wrong picks too); stage 13
  reverses and complements Read 2 on two slides, then slides it along to its overlap; stage 14 starts with reads 1
  and 3 placed (`start_placed`).
- stage 11: reads of 26-30 letters and coverage up to 15 (`dbg_max_copies`), so k = 14-16 rebuilds the whole speech;
  a challenge line, and a message naming the longest repeat when one contig spells it (`longest_repeat`).
- stage 13: the gap slide and its recall question cut; the overlap slide ends with the boards' consensus row (`kind`
  on `strand_row`).
- Real DNA FASTQ/FASTA: `fastq_record` draws a record (header, bases, +, qualities) in the read-row grid; reads get
  made-up Illumina-style names (`fastq_header(cluster, mate)`, `sim_run`), the phiX line its real accession
  (`phix_accession`). Stage 13's files slide shows both records; the boards in 13 and 14 can show their reads as FASTQ
  (`fastq` on the puzzle); stage 15 has a FASTA header over the line; stage 16 is Read 2's record (click a base; the
  quality line shows scores, then characters); stage 17 uses records for both reads; stage 18's FASTA uses Unicycler's
  contig names. Nothing can be downloaded. Coverage numbers on the boards are larger (15 px).
- Real DNA now runs in the practical's order: 13 Paired reads, 14 Phred scores, 15 Trimming, 16 DNA overlaps, 17 DNA
  k-mers, 18 Assembly report, 19 Active Recall. Stage 13 builds the record one line per slide (bases, then the name,
  then +, then the scores; `pair-files-seq`, `-header`, `-plus`, `-quality`) and keeps the full record on every later
  slide; Read 2's scores reverse with its bases and slide with it. Scores show as numbers there (`scores_of`).
  `fastq_record` is built on `strand_row` (which can now draw cells as buttons and skip the label). OLC boards have
  14 px under the scroll area so the scrollbar clears the coverage numbers.
- DNA overlaps cut (with the board options `ask_weakest` and `start_placed`); Real DNA is now 13 Paired reads, 14 Phred
  scores, 15 Trimming, 16 DNA k-mers, 17 Assembly report, 18 Active Recall. Recall question 4 now points at stage 13's
  board.
- Phred: everything shows at once. Read 2 has varied scores (`r2_quality` = 40 39 41 37 38 35 31 18 27 33 14 8); its
  record with numbers, then a short ASCII explanation, the same record with characters, and the whole Phred+33 table
  (Q0-Q41, Read 2's characters outlined). A base's highlight runs down over its + line and score (CSS `::after`), and
  clicking the score picks the base.
- Trimming: draggable scissors (`add_scissors`, also arrow keys) grey out and strike through the bases after them; a
  Trim button checks the cut (adapter start; fastp's rule, with the Q18 dip mid-read left alone).
- DNA k-mers ends with a strand step (`strands` on the stage, `show_strands`, `strand_reads`, `strand_k`): four reads,
  two off the other strand, give four pieces; adding each read's reverse complement gives the stretch and its reverse
  complement as two whole contigs.
- Phred, after feedback: no "This one" button (each click answers which base to confirm), the record sits under the
  Q10-Q40 table, and the characters record has a button that swaps its scores between characters and numbers.
- Assembly report: a small graph for each k at the top (click it to pick k; the repeated k-mer in the repeat colour),
  the contigs as letter rows as in the k-mer stages, and the QUAST table to their right.

## Checks done

Syntax check after each change; each part tried in the browser; every stage built with fastforward and with direct
entry, in the practical's order (paired, phred, trim, dna-overlaps, dna-kmers, n50, recall), including the report at k = 5: no errors, no unfilled `{placeholders}`.

## For the teacher

- Every new or changed caption is marked `[stand-in]` for your human pass.
- Still open: Task 7 (Sol's captions), timing and cuts after a test run, stages 8-11's arrow wording (TODO.md).

# Earlier handoff: text, pacing and layout review (2026-12-08)

**Status:** reviews done, nothing from them applied yet except two bug fixes. Waiting on the teacher to pick what to
apply. Branch `restructure`; never push or merge. Every review file is in `docs/2026-12-08-review/` (copied from the
session scratchpad, which can be cleared).

## Where things stand

- Recent commits on `restructure`: `96d7791` (film: dye colours, read rows under the panel), `dd46072` (camera glide,
  no following removed strands, closing slide), `e05f8b0` (Phred Q10–Q40 table), `09afc74` (review fixes below).
- Fixed during the review (`09afc74`):
  - Tutorial cards scrolled the page whenever their target sat outside the middle 80% of the screen, even when fully
    visible (seen on the stage 4 OLC demo: card 2 moved the page up 32 px). `show_on_screen` now scrolls only when the
    target or the card is off the screen. If the teacher still sees a jump, ask which stage.
  - Stage 5's first board ("Not enough reads"): Hint showed nothing after the first read, because
    `coverage-gap-hints` had no `<li>`. Wrapped in `<li>`, words unchanged.
- Still pending from before: **Task 7**, apply Sol's captions (`docs/2026-12-08-review/sol-captions.md`, 31 keys) once
  the teacher approves them. Astra's verdict per key is in section 3 of `astra-text-review.md`.

## Review files (`docs/2026-12-08-review/`)

| File | What |
|---|---|
| `claude-layout-review.md` | my layout and pacing review (measured at 1366×768 and 500 px) |
| `astra-layout-review.md` | Astra 6.2 high, layout and pacing, with `screenshots/` |
| `astra-text-review.md` | Astra 6.2 high, every text key: findings, consistency, Sol's captions, ~110 rewrites |
| `sol-captions.md` | Sol's proposed captions (Task 7), not yet approved |
| `style-examples.md` | the teacher's before → after rewrites (the style guide given to Sol and Astra) |
| `prose-brief.md`, `text-review-brief.md`, `layout-review-brief.md` | the briefs sent to Sol and Astra |
| `current-captions.md` | the page text of Sol's keys when Sol wrote them |

## Timing (typical novice)

About 60–65 min before the break (film 8, genome 1, sequencing 4, OLC 5, coverage 9–10, whole passage 3, recall 3–4,
k-mers 5, repeats 5–6, build 7–8, whole-passage graph 6–7, recall 3–4) and about 20–22 min for Real DNA after it.
Easiest savings: stage 3's intro (~2 min), stage 5 (~3 min), the film (~2 min).

## Layout and pacing: proposed fixes (both reviews agree), most important first

1. **Continue buttons below the fold, and moving.** Film: y=909 on a 768 px screen; slides 17–20 jump to 1053, 979,
   1049 as the read rows change height. Stage 3 slideshow: 775, then 1226 from slide 6. Stage 13: 825. Fix: buttons
   and counter under the caption, in the same place on every slide (or a fixed height for the rows under the panel).
2. **Stage 3's 153-word intro repeats the film**, pushing the slideshow to y=550. Cut to one or two sentences (keep the
   real read length, 100–300 bases). Already in TODO.
3. **Stage 5 stacks all three boards** (2,883 px). Reveal each after the one before is solved; pre-place most reads on
   boards 2 and 3 so only the decisive read is left.
4. **Graph results run off screen.** Stage 11: Assemble at 876, graph at 916. Stage 10: graph at 626 under three rows
   of buttons. Scroll the graph into view when its step starts, or put the steps on one row.
5. **Step buttons differ between similar stages.** Stage 8 unnumbered ("Chop ▶", "Build graph ▶") and far apart;
   stages 9 and 15 on two rows; stages 10 and 11 on three. One pattern: numbered steps on one row above the graph.
6. Smaller: stage 17's "Try an unsupported join" sits above the N50 bars (put the bars and question first); stage 8's
   118-word intro comes before the object; a graph keeps its old width if the window is narrowed after opening
   (stage 9, Astra); at 500 px stage 5 is 6 px wider than the window; Astra suggests a shorter route through the film
   and stage 6's 76-read board (see `astra-layout-review.md`).

## Text: what to take from Astra

Take the fixes for real errors (**applied in `662be5a`**, worded in the teacher's style; `dna-*` and the film's
second paragraph keep their `[stand-in]` tags until Task 7; title is now "Assembling genomes"):

- Film slide 1 (`pair-step-overview`) says "In the first game, you started with a whole speech", but the film now comes
  first. The `film` intro says "Press Continue" but the first button says "Zoom in".
- Page title and subtitle still say "Assembling Shakespeare / Short-read genomic assembly with Shakespeare".
- `n50` never states the rule before asking for the bar (longest to shortest; first contig that takes the total to at
  least half). `n50-no` needs "at least".
- `dna-hints` and `dna-success` assume one orientation of the DNA board (base 18 is column 13 if the board is
  reversed).
- `dna-kmers-thick-note` can never show (the second TTTC ends the sequence, so no arrow is counted twice); harmless.
- `coverage-gap-hints` (fixed in `09afc74`).

Be careful with the rest: ~110 rewrites, 19 of them on captions the teacher already rewrote (`kmers`, `sequencing-one`,
`seq-slide-2/3/5/7/8`, `graphs-chain`, `graphs-fork`, `build-fork-note`, `build-fork-reads-note`, `build-never-note`,
`build-real-note`, `compare-answer`, `coverage`, `demo-3`, `repeats`, `repeats-k-note`, `own-text-used`). Its style
drifts: shorter, flatter, more hedged, "Select" for "Click", and it drops the teacher's *why*.

### Five examples: the teacher's text and Astra's

| Key | Teacher's current text | Astra's proposal |
|---|---|---|
| `sequencing-one` (stage 3 intro) | To study a genome, we first need to sequence it, meaning we determine the order of its A, C, G, and T bases. Sequencing machines use various biochemical and computational tricks to reveal this underlying genetic code. For these examples, we'll be using Illumina sequencing; read more about it here (it's cool stuff, I promise). Illumina reads DNA one base at a time using fluorescent labels, allowing millions of DNA fragments to be sequenced in parallel. Because of this, the DNA is first broken into lots of small, random pieces. Each piece is sequenced separately, producing a short sequence known as a read. Later, we'll try to reconstruct the original genome from this collection of reads. Real Illumina reads are usually 100-300 bases long; ours are only about {read_mean} letters so they fit on screen. The slideshow below shows how this works, one step at a time. Press **Continue** to go through it. | Our reads are about {read_mean} letters long so they fit on the screen. Press **Continue** to see what the reads tell us about the order of the passage. *More about Illumina sequencing* (link) |
| `seq-slide-3` | The reads come out shuffled: {n} fragments, with no information about their original order. | We have {n} reads. Their order in the pile gives us no clue to their order in the passage. |
| `seq-slide-5` | The reads are all we have to work with. Every letter was read only once **(1× coverage)**, so there aren't any overlaps to guide us. Without a reference genome to compare against **(de novo assembly)**, we can't reconstruct the original sequence. | Every letter in this copy was read exactly once. That gives **1× coverage** at every position. In **de novo assembly**, we work out the sequence from the reads without using a reference. These reads give us no overlaps to put them in order. |
| `build-fork-note` | More than one k-mer could come after "**{a}**": {options}. Each one starts with "**{suffix}**", so each one fits. This is a **fork**. Which one is right? | The k-mers {options} all start with **{suffix}**. Each could follow **{a}**. Check the reads for evidence of the join. |
| `compare-answer` (stage 6) | In a simple OLC approach, every read has to be compared with many other reads to find overlaps. For these {n} reads, that's **{pairs} possible pairs**. A human genome sequenced to 30× coverage with 150-base reads produces roughly 600 million reads: about **180,000,000,000,000,000 possible pairs**. Even checking a billion pairs every second, that would still take around **6 years**. Real OLC assemblers use clever shortcuts, but the number of potential comparisons still grows rapidly as datasets get larger. OLC works, but doesn't scale great. | With {n} reads, there are **{pairs} possible pairs** to check for overlaps. At 30× average coverage, a human genome gives about 600 million reads of 150 bases each. That makes about **180,000,000,000,000,000 possible pairs**. Checking them all at a billion pairs per second would take nearly **6 years**. OLC assemblers use shortcuts to find likely overlaps. |

Pattern: Astra drops the friendly asides, splits sentences, and loses the *why* (`seq-slide-5`'s "we can't
reconstruct", `compare-answer`'s "doesn't scale great"); `build-fork-note` loses the bold **fork** where the term is
introduced, and the question "Which one is right?", which the next card answers with the reads.

Recommendation: keep the teacher's `seq-slide-5`, `build-fork-note` and `compare-answer`; in `seq-slide-3` take only
"fragments" → "reads"; cut `sequencing-one` as Astra suggests (the film now covers Illumina) but keep the
100–300-base sentence.

## Next steps (ask the teacher which)

1. Layout fixes 1, 3 and 5 (biggest wins), then the rest.
2. ~~Text: the error-only fixes above.~~ Done (`662be5a`).
3. Task 7: Sol's captions, taking Astra's verdicts in section 3 of `astra-text-review.md`.
4. Reconsider the stage 1 Illumina slideshow as a whole: how long it is (20 slides, ~8 min, the biggest single
   block before the Shakespeare part), how accurate it is (Astra's text finding 4: primers, bridge amplification,
   what is copied and what is recorded in Read 1 and Read 2; the flow cell shown is one family of instruments) and
   how in-depth it needs to be for these learners (Astra's layout finding 2 suggests a short route with the adapter
   and amplification slides optional). Also in TODO.

## How to work on it

- Edit with small Python scripts (`assert s.count(old) == 1`, `newline=""`); after each change syntax-check the two
  `<script>` blocks (e.g. extract them and run `node --check`), then check in a browser.
- Serve with `python -m http.server 8765 --bind 127.0.0.1` in the repo. The browser caches the file: add `?v=2`, `?v=3`
  to the URL after each edit, or you test the old version.
- In the page console: `go(n)` opens stage n (0-based, 18 stages); `sections`, `stages`, `built`, `seen_notes`,
  `restart_tutorials([n])` help re-run a stage's tutorial.
- Commit only `assembly-game.html` (and docs/TODO when they change); auto-commit each checked change; messages end
  with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Never push or merge. Code style: the teacher's
  R-like style (CLAUDE.md), plus AGENTS.md (pedagogy first, shared data and renderers).
- The in-page text editor's **Save edits** downloads `text-edits.tsv` (header `key<TAB>text`, one row per edited
  key, the text as raw HTML on one line). To apply it, replace the inner HTML of each `<div data-key="...">` (or
  `<ul>`) in the TEXT section with the row's text, keeping the outer element; check each key exists once.
- Prose: the teacher wants on-screen text drafted by Astra/Sol (gpt-6.2) from `style-examples.md`, then checked by
  Claude against the teacher's style.

---

# Earlier handoff (historical): secret Solve buttons


**Status: fixed and verified in the browser.** The K-mers stage and both Active Recall stages have working editor-only Solve buttons. The normal K-mers tutorial, recall retries, and the original OLC Solve button passed regression checks.

The notes below describe the original checkpoint (`a4e6c03`). Its line numbers and defects are historical.

## Repo facts

- Repo: `C:\Users\vlad\Documents\Default Project\assembly-game`
- Remote: `https://github.com/vlad-chiriac/assembly-game.git`
- Branch: `main`. Before the WIP commit, `main` was already **1 commit ahead of `origin/main`** (`f9c46ee` copy edits, not yet pushed). The WIP commit sits on top of that; pushing pushes both.
- Only tracked source file: `assembly-game.html` (single-file game, no build step).
- Text conventions: all user-visible copy lives in `#words` as `<div data-key="...">...</div>` and is looked up by `words(key)` (`~1203`). Buttons are built with `text_button(key, cls, more)` (`~2541`) — the second argument is the class list, the third is raw attributes.
- Secret controls use the CSS class `edit-only` (`body:not(.editing) .edit-only { display: none }`, `~371`). They appear only while the text editor is open (Ctrl+Shift+` toggles the pencil; `body.editing` is added in `open_editor()`, `~4996`).
- Copy review lives **outside** this repo and is not versioned: `C:\Users\vlad\Documents\Default Project\assembly-game-copy-review.html`, generated by `C:\Users\vlad\AppData\Local\Temp\opencode\assembly-copy-review.py`. Do not delete it.

## Goal

Add a secret **Solve** button to two stages, matching the existing OLC-stage pattern:

- **OLC stage** (the reference): hardcoded `<button class="btn edit-only solve">Solve</button>` (`~1974`), wired to `solve()` (`~2249`, implementation `~2303`). Visible only while editing; completes the puzzle instantly.
- **k-mer stage** (`show_kmers`, `~3450`): pressing Solve should finish the k-mer walk instantly — all k-mers in the graph, graph revealed and coloured, contig spelled, success message — without the fly-in animation and without going through Chop/Build.
- **Active recall** (`show_recall`, `~1758`): pressing Solve should mark the correct answer, disable all answer buttons, show the "right" explanation, and enable Continue.

Agreed decisions from the previous session:

- Button is secret (`.edit-only`) and must look exactly like the base `.btn` (no extra styling): `background: var(--card); color: var(--accent); border: 1px solid var(--accent)`.
- The solve plumbing should be shared between the two new stages, not copy-pasted (the attempt below shares it through a global callback, which caused most of the breakage).
- Do not overwrite the user's saved copy edits from `f9c46ee`.

## What is in this checkpoint

Infrastructure (mostly fine):

- `.sentence` box styles split so `.solved` reuses the soft box with match colours (`~74–76`).
- `words()` wraps any text starting with `✔` in `<span class="solved">` (`~1204–1210`) — **global** effect.
- `.graph-msg.good` now gets `background: var(--match-bg)` (`~237`).
- `.btn.solve` rule added (`~143`) — see defect 5.
- New text key `<div data-key="solve edit-only">Solve</div>` (`~885`) — wrong key, see defect 1.

k-mer stage (`show_kmers`):

- Solve button rendered next to Chop: `text_button("button-solve", "", "edit-only")` (`~3457`).
- Dead, duplicated `solve_step` (`~3509–3526`) — to be removed.
- Nested `solve_stage` (`~3529–3533`) — wrong scope, see defect 2.
- `solve_stage_cb` (`~3538–3549`) with the graph-building logic — wrong identifiers, see defect 3.
- Third step added to `make_steps`, button wired as `[area.querySelector(".solve"), 1, 1]` (`~3550–3554`).
- Extra duplicate listener at `~3566`.
- `spot()` moved from `build()` up into `show_chain_graph` (`~3582–3583`) so the solve code could reuse it.

Active recall (`show_recall`):

- Solve button rendered next to Continue (`~1782–1783`).
- `solve_stage_cb` assignment and `.solve` listener inside `ask()` (`~1803–1813`).

## Defects (the feature does not work yet)

1. **Button has no `.solve` class and no label.**
   `text_button("button-solve", "", "edit-only")` renders `<button class="btn " edit-only>`: `edit-only` becomes a bare HTML attribute, **not a class**, so the button is always visible (not secret); and `words("button-solve")` looks up `data-key="button-solve"`, but the added entry is `data-key="solve edit-only"`, so the label is empty and the console logs `missing text: button-solve`.
   Fix: `text_button("button-solve", "solve edit-only")` and change the words entry to `<div data-key="button-solve">Solve</div>`.

2. **`solve_stage` is not in scope for active recall.**
   It is declared inside `show_kmers` (`~3529`), but `show_recall` calls it at `~1813` → `ReferenceError` on click. Either hoist a top-level helper that takes explicit arguments (`cb`, `msg`, `gone`) or give each stage its own local handler.

3. **k-mer solve callback references another function's locals.**
   `solve_stage_cb` (inside `show_kmers`) uses `fg`, `nodes`, `kms`, `spot` and `spelled_box` — all private to `show_chain_graph` (`~3575–3664`) → `ReferenceError` when it runs. The solve logic belongs inside `show_chain_graph`, which should return `solve(gone)` alongside `clear`/`build`; `show_kmers` then calls `chain.solve(gone)`.

4. **`solve_stage_cb` is an implicit global.**
   It is assigned in two places and never declared. Declare it (or, better, avoid the global entirely): a stale callback from one stage can be invoked by another stage.

5. **CSS contradicts the agreed look.**
   `.btn.solve { background: var(--soft); color: var(--ink); border-color: var(--accent); }` (`~143`). The decision was to match the base `.btn` exactly. Preferred: delete the rule and keep `solve` purely as a selection hook (class styling then comes from `.btn`).

6. **Solve is wired twice in the k-mer stage, and runs the wrong step.**
   It is wired both through the `make_steps` buttons array (`~3554`) and through the extra listener at `~3566`, so it runs twice. Also `steps.run(1, 1)` runs step 1 (the animated build), not step 2 (`solve_stage`). Keep one wiring and run the solve step (`run(2, 2)`).

7. **Dead code.**
   `solve_step` (`~3509–3526`) duplicates the callback body and is never used — remove it.

## Suggested fix plan

1. In `show_chain_graph`: add `async function solve(gone)` containing the current `solve_stage_cb` body (add nodes/links, `fg.revealAll()`, `build_colours(...)`, `draw_spelled(spelled_box, spell(kms), kms.length + k)`, `fg.finish(true)`, plus the success message), and return `{ clear, build, solve }`.
2. In `show_kmers`: delete `solve_step`, `solve_stage` and `solve_stage_cb`; render `text_button("button-solve", "solve edit-only")`; make the third `make_steps` entry `{ run: gone => chain.solve(gone), clear: () => chain.clear(reads[picked], k) }`; wire the button as `[area.querySelector(".solve"), 2, 2]`; delete the extra listener at `~3566` (or keep it with `run(2, 2)` and drop the array entry — one or the other, never both).
3. In `show_recall`: render `text_button("button-solve", "solve edit-only")`; replace the global `solve_stage_cb` with a local `function solve(){ ... }` closed over `right`, `buttons`, `next` and `area`, and wire it once. If a shared helper is still wanted, declare it at top level with explicit arguments.
4. Fix the words key to `button-solve`; delete `.btn.solve` (or make it identical to the base `.btn`).
5. Re-check the global `✔` → `.solved` wrapper (`~1210`) in every stage: OLC success texts, recall messages (`recall-right`, `recall-wrong`, ...), key points, hint lists. Make sure the block-level `.solved` span looks right inside bold text and inside `.msg` lines.

## Verification checklist

- Open `assembly-game.html` in a browser. Secret buttons must appear **only** with the text editor open (Ctrl+Shift+`).
- Active recall: press Solve before answering → correct option gets `.right`, all answers disabled, "right" explanation shown, Continue enabled. Then continue through the remaining questions and the retry round normally.
- k-mer: press Solve immediately → graph fully built, revealed and coloured, contig spelled, success message. Also test after Chop and after Build, after switching read and after switching k = 4/5, and after Reset/back navigation (no stale listeners, no duplicate runs).
- Regression: normal Chop → Build walk still animates with the tutorial; OLC Solve unchanged; `✔` texts still render as before except the intended `.solved` card; console free of `missing text:` warnings.

## Files

- `assembly-game.html` — all changes (this commit is WIP).
- `HANDOFF.md` — this file.
- Copy review, not tracked: `C:\Users\vlad\Documents\Default Project\assembly-game-copy-review.html` and `C:\Users\vlad\AppData\Local\Temp\opencode\assembly-copy-review.py`.

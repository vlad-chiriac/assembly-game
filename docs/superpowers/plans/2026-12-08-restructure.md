# Restructure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers-extended-cc:subagent-driven-development (recommended) or superpowers-extended-cc:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reorder the game to Introduction (genomics, Illumina film, Shakespeare) → OLC → De Bruijn → a new Real DNA
block (paired reads, DNA overlaps, DNA k-mers, Phred, N50, recall), with prose by Astra Sol.

**Architecture:** Everything lives in `assembly-game.html`. Stages are data in `const stages`; activities are
`builders[activity](area, stage)`. New stages reuse existing activities (`olc` board via `make_board`, `repeats`)
driven by new stage settings, not new copies of code.

**Tech Stack:** plain JS/HTML/CSS in one file; Python edit scripts; `node --check`; T3 preview browser.

**Spec:** `docs/superpowers/specs/2026-12-08-restructure-design.md`

## Global Constraints

- R-style JS: snake_case, few functions, short lowercase `//` comments, no classes, no eval, no copy-paste.
- Edit with Python scripts: `assert s.count(old) == 1`, files opened with `newline=""`.
- After each task: `python -I <scratchpad>/chk.py assembly-game.html` (extracts every inline script, `node --check`
  each) → `ok`; then load the page in the preview with no console errors and play the changed stages.
- Commit each task on branch `restructure`, only `assembly-game.html` (plus docs/TODO when they change); message
  ends `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Never push or merge. Leave `HANDOFF.md`,
  `AGENTS.md` alone.
- No code may find a stage by index; use `stages.findIndex(s => s.name === "...")`.
- No cuts to existing stages; no break card.
- Real DNA comes from phiX174 (NCBI J02482).
- New text uses rough stand-in wording until Task 6/7.

**User decisions (already made):**
- "leave the real rnaseq Q in. let them think." — keep `recall-practice-3/4`; DNA questions are added, not swapped.
- "the break can be left to me, dont put that in the HTML as a break card."
- "the cutting down can come later" — no cuts.
- "the sequencing slideshow may need reworking … dont do anything about it" (noted in TODO.md).
- Lecture slides are context only; no Hamiltonian view; don't redraw graphs to match them.
- Approaches A and A: reuse activities for DNA stages; Sol drafts a captions file that the teacher reads first.
- "do the claude stuff in this session, not in a subsession" — code is done inline, not by subagents.

## Review Focus

1. Own-text mode (custom genome) after the reorder: ticking "Use your own text" must open the Shakespeare passage
   stage, wherever it now sits, and DNA stages must not change with the custom text.
2. Fastforward on: every stage (film, paired, DNA stages) shows finished without errors.
3. Phone width (492 px preview): new DNA board and k-mer stage fit with no sideways scroll.
4. Colour-blind palettes: flipped reads and new marks stay readable in red–green and blue–yellow.
5. Back/next across the film → Shakespeare boundary and the De Bruijn → Real DNA boundary: slides restart cleanly
   (film deck finishes, paired deck opens on its first slide).

Each is checked in the browser step of the task that owns it (1, 2 → Task 1; 3, 4 → Tasks 4–5; 5 → Task 1).

---

### Task 1: Split the paired stage and reorder

**Goal:** The film opens the game, paired reads open a new Real DNA block, everything else keeps its order.

**Files:** Modify `assembly-game.html` (`const stages`, `build_paired_slides`, `show_paired`, `builders`, own-text
handler, TEXT block)

**Acceptance Criteria:**
- [ ] `stages` order: film, genome, sequencing | OLC block as now | De Bruijn block as now | paired, phred, n50,
  recall (block key `block-dna`, text "Real DNA" stand-in).
- [ ] `film` stage (activity `film`) shows the prep slides + flow-cell deck ending on the `r2` slide; `paired` stage
  shows the two compare slides then the four-read board.
- [ ] `build_paired_slides` is split into two functions used by the two stages (no duplicated slide code).
- [ ] Own-text checkbox opens the `genome` stage by name, not `go(0)` / `built[0]`.
- [ ] New keys `film-short`, `film-title`, `film` (stand-ins); `block-stats` replaced by `block-dna`.

**Verify:** chk.py → ok; preview: stages 1→last with Next, no console errors; own-text tick lands on the passage;
fastforward on shows every stage.

**Steps:**
- [ ] Write `chk.py` in the scratchpad (extract inline `<script>` bodies, `node --check` each, print `ok`).
- [ ] Split `build_paired_slides(area, r1, r2, fragment, reversed, oriented, offset)` into
  `film_slides(r1, r2, fragment)` (prep + flow deck) and `compare_slides(r1, oriented, fragment, reversed, offset)`;
  the practice fragment values move to one shared `practice_pair()` returning `{r1, r2, oriented, offset, fragment,
  reversed}`.
- [ ] `show_film(area)` mounts `make_slides` with the film deck (no board); `show_paired` mounts compare slides +
  board. Register `film` in `builders`.
- [ ] Reorder `stages`; move `block: "block-intro"` to `film`; rename block key and text.
- [ ] Own-text handler: `const passage_stage = stages.findIndex(s => s.name === "genome")`.
- [ ] Check, play, commit "Restructure: Illumina film opens the game, paired reads open a Real DNA block".

### Task 2: Genomics text above the film

**Goal:** The genomics half of `genome` opens the film stage; the analogy half stays with the passage.

**Files:** Modify `assembly-game.html` (TEXT keys `genome`, `film`, `assemble-whole`)

**Acceptance Criteria:**
- [ ] `film` text = the first paragraph of today's `genome` (four letters, human/onion genome sizes) + one stand-in
  line introducing the film.
- [ ] `genome` text = the analogy paragraph only.
- [ ] `assemble-whole` no longer says "from stage 1" (stand-in: "from the start of the game").

**Verify:** chk.py → ok; preview: stage 1 shows genomics text above the film; stage 2 shows the analogy.

**Steps:** edit the three keys; check; commit "Restructure: genomics text opens the game".

### Task 3: Phred as numbers, then characters

**Goal:** Students first meet quality as Q numbers and chances, then see the same bases as FASTQ characters.

**Files:** Modify `assembly-game.html` (`show_phred`, TEXT keys `phred*`)

**Acceptance Criteria:**
- [ ] Step 1: R2's bases each show their Q number (from the same `quality` string, `charCodeAt - 33`); clicking a
  base gives "Q{score}: {chance}% chance this base is wrong".
- [ ] A button (`phred-show-chars`) reveals step 2: the same bases now show their quality character, with a small
  Phred+33 table of the characters used (`+`, `5`, `?`, `I` → 10, 20, 30, 40).
- [ ] Step 3 is the existing FASTQ `<details>`.
- [ ] Same quality string and reads as now (`IIIIII?5?I++`, `practice_r2`).

**Verify:** chk.py → ok; preview: Q numbers first, button reveals characters + table, FASTQ still opens.

**Steps:** rework `show_phred` around one `quality` string; table rows from the distinct characters; stand-in text
keys `phred-numbers`, `phred-show-chars`, `phred-chars`, `phred-table-char`, `phred-table-score`; check; commit.

### Task 4: DNA k-mers stage

**Goal:** A short phiX174 stretch shows that with four letters short k-mers repeat (loop, several contigs) and a
larger k gives one path.

**Files:** Modify `assembly-game.html` (`show_repeats`, `stages`, TEXT keys, recall)

**Acceptance Criteria:**
- [ ] phiX174 fetched once (NCBI efetch J02482, fasta); the chosen stretch (≤ 30 bases) is pasted as a constant
  with a comment naming its position.
- [ ] At the smaller k the stretch has at least one repeated k-mer (loop/forks); at the larger k it has none
  (checked with `kmers_of` in node and printed).
- [ ] `show_repeats(area, stage)` takes its line, k buttons and text-key prefix from stage settings
  (`line`, `ks`, `keys`), defaulting to today's values, so the Shakespeare stage is unchanged.
- [ ] Spaces-as-dots and the editable sentence input are off for the DNA stage.
- [ ] New stage `dna-kmers` after `dna-overlaps` (or after `paired` until Task 5 lands); recall question
  `recall-practice-6` (stand-in) on why short k-mers aren't unique in DNA; a matching `practice-points` item.

**Verify:** chk.py → ok; node prints repeated k-mers at small k and none at large k; preview: chop/build/walk at
both k, 492 px width, red–green palette.

**Steps:** fetch and pick the stretch; parametrise `show_repeats`; add stage, keys, question; check; commit.

### Task 5: DNA overlaps stage

**Goal:** A small OLC board on a phiX174 stretch with reads from both strands and one single-coverage spot.

**Files:** Modify `assembly-game.html` (`stages`, puzzle data near `practice_r1`, TEXT keys, recall)

**Acceptance Criteria:**
- [ ] One phiX174 stretch (≈ 30 bases), 5–6 reads of 10–12 bases; one or two stored as reverse complements (named
  "… (other strand)"); exactly one position covered by a single read; every other position by ≥ 2.
- [ ] Uses `make_board` with `strand_names` (the flip control) and `show_depth`, like the four-read board; no new
  board code.
- [ ] Stage `dna-overlaps` sits after `paired`; recall question `recall-practice-7` (stand-in) on a read from the
  other strand; a matching `practice-points` item; RNA-seq questions stay.

**Verify:** chk.py → ok; node check of coverage (one position = 1, rest ≥ 2); preview: solve by hand with flips,
492 px width, blue–yellow palette.

**Steps:** derive reads from the stretch in a short node check; add puzzle data and stage; check; commit.

### Task 6: Prose brief for Astra Sol

**Goal:** Sol drafts every new or stand-in caption in the teacher's style.

**Files:** Create in scratchpad: `style-examples.md`, `prose-brief.md`; Sol returns `captions.md`.

**Acceptance Criteria:**
- [ ] `style-examples.md`: before → after pairs for every text key the teacher changed, from Downloads exports
  (`assembly-game.html` → `(1)` → `(2)`) and commits `781426b`, `c004df8`, `f9c46ee`, `aa6825f`, `b174b17`,
  `304e80c`.
- [ ] `prose-brief.md`: audience, the keys to write (all stand-ins from Tasks 1–5, plus `sequencing-one` only if
  it now contradicts the film — otherwise leave it), what each screen shows, length limits, `{placeholders}` to keep.
- [ ] Sol (codex `gpt-6.2-sol`, reasoningEffort `medium`, prose only) writes `captions.md` as `key: text`.
- [ ] Teacher reads `captions.md` before anything is applied.

**Verify:** `captions.md` has every key from the brief and keeps every `{placeholder}`.

### Task 7: Apply the prose

**Goal:** The approved captions replace the stand-ins.

**Files:** Modify `assembly-game.html` (TEXT block)

**Acceptance Criteria:**
- [ ] Every key in the approved `captions.md` replaced, nothing else touched.
- [ ] Full play-through with no console errors; every new caption seen on screen.

**Verify:** chk.py → ok; preview play-through.

**Steps:** apply with a script; check; commit "Restructure: captions for the film, Real DNA block and Phred".

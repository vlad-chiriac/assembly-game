# Graphs built the same way: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers-extended-cc:subagent-driven-development (recommended) or superpowers-extended-cc:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** stage 6 builds its graph k-mer by k-mer with a one-time overlap tutorial; stage 9 becomes one "Assemble"
button that sequences, chops, builds (zoomed in, then fast and zoomed out) and walks the graph into contigs, then
offers each step again.

**Architecture:** everything is in `assembly-game.html`. One shared helper flies a copy of an element to another
(pool chip → graph box). Graphs are drawn whole but hidden (class `unseen`), then revealed box by box, so nothing
jostles. Stage 9 lays its graph out off screen first (the existing physics, run to rest), then pins it.

**Tech Stack:** plain JS + d3 v5 in one HTML file; no test framework: checks are JS run in the browser pane.

**Spec:** `docs/2026-12-03-graph-build-tutorial-design.md` (approved 2026-12-03)

## Global Constraints
- The user's code style (CLAUDE.md): linear steps, short lowercase `//` comments above each step, snake_case, few
  short functions, no classes, no copy-pasted blocks between stages.
- Edit the file with Python scripts using `assert s.count(old) == 1`; read and write with `newline=""`.
- Every new visible text is a `data-key` div in the TEXT block, used through `words(key, values)`.
- Each task ends with: console clean, `page_source() === await fetch(location.pathname + "?n=" + Date.now()).then(r => r.text())`
  in the pane, then `git commit` on branch `stage8-seed-both-ways` (auto-commit, never push).
- Browser: preview server "mockups" (port 8765), tab `tab-1`, cache-bust `?v=N` from 108 up. `go(5)` = stage 6,
  `go(8)` = stage 9. `fastforward = true` skips sleeps; set it back to `false` after.
- Animations honour `fastforward` and `reduced_motion` (skip the flight, still reveal).
- The global `seed` must not be shadowed.

**User decisions (already made):**
- Stage 9 buttons (2026-12-03, later): "first have a sequence button that spawns the sentences, then a kmer button (what is this step actually called in assembly) that populates the kmer pool, then the assembly button works the graph".
- Stage 6: "add a button above the graph to `walk the graph`… a kmer from the kmer pool duplicates and animates and is placed on the graph… first moving a wrong kmer, showing theres no overlap, then moving the correct one and drawing a path. do that only for 6."
- Stage 9: "one button called `Assemble` which spawns the kmers like 8, from a random seed, and starts comparing other kmers like 6's initial tutorial, if it overlaps draw a path if not just leave it until another kmer does… then… walk it yourself like an actual assembler… show the assembled contigs under the graph… then… buttons for each individual step to replay, and the last button is `Assemble again` with a little circular arrow".
- Pace: "zoom in on the first few which done done at a followable pace, then zoom out to show all the different branches being built at a fairly fast pace so that its done within like 10-15 seconds".
- Design approved as written: precomputed layout revealed in build order; k and coverage sliders kept; hide-once box and old step buttons removed; seen-once k-mers dropped before the walk.

## Review Focus
1. Changing the read or k (stage 6), or a slider (stage 9), while an animation runs: the old run stops at its next
   pause; nothing from it lands on the new graph; no console errors. (Tasks 1, 5)
2. Leaving the stage mid-build (Next/Back, or a stage tab): the run stops quietly. (Tasks 1, 3)
3. Stage 9 at the slider ends (k = 2 and k = 14, coverage 1 and 10): Assemble finishes, build stays within about
   15 s after the zoom-out, an empty pool (k > every read) says so instead of breaking. (Tasks 3, 4)
4. Fastforward (the page's "show every stage finished") still reaches stage 6 and 9 finished, without hanging. (Tasks 1, 5)
5. The wrong-letter marks and the overlap lines are visible in all three colour palettes. (Task 1)

---

### Task 1: Stage 6 "Walk the graph" with the overlap tutorial

**Goal:** stage 6's graph starts empty; "Walk the graph" flies the read's k-mers from the pool onto the diagonal one
by one, the first time showing a wrong k-mer failing and the right one joining.

**Files:**
- Modify: `assembly-game.html`: CSS block (near line 245), TEXT block (near `graphs-chain`, line 522), new global
  `fly(from_el, to_el)` next to `add_to_pile` (line 2187), `show_kmers` (2783-2866), `show_chain_graph` (2871-2887)

**Acceptance Criteria:**
- [ ] After Chop, a "Walk the graph ▶" button sits between the `graphs-chain` text and the graph; before Chop and
      while walking it is disabled; picking a read or k empties the graph and disables it again.
- [ ] First press: tutorial (wrong k-mer, card, flies back; right k-mer, shared letters lined green/orange, card,
      arrow appears), then the remaining k-mers fly in about 0.3 s apart; final graph equals today's chain.
- [ ] Later presses (and other reads/k) run without the tutorial.
- [ ] The pool chip stays in the pool (a copy flies).
- [ ] Console clean; Save page identical.

**Verify:** in the pane, `go(5)`, click Chop, wait, click Walk with `fastforward = true`: the `.graph-part .node`
count without class `unseen` equals the read's k-mer count and `.link` count is one less.

**Steps:**

- [ ] **Step 1: CSS and text.** Add `.fg .unseen { visibility: hidden; }` and a wrong-letter style for graph text
  (letters filled `var(--bad)`, bold). Add text keys `kmers-walk` ("Walk the graph ▶"), `kmers-walk-wrong` (card:
  "{b} starts with … but {a} ends with …: they don't overlap, so no arrow"; values `a`, `b`, `end`, `start`),
  `kmers-walk-right` (card: they share k−1 letters, so an arrow joins them), `kmers-walk-done` (msg line).

- [ ] **Step 2: `fly(from_el, to_el)` (global, async).** Clones `from_el` into `document.body` as a fixed-position
  element over `from_el`'s rect, animates translate + scale to `to_el`'s rect (about 450 ms, ease-in-out), removes
  the clone and resolves. Returns at once when `fastforward || reduced_motion`. Short comment above it.

- [ ] **Step 3: `show_chain_graph(area)` returns `{ clear(r, k), walk(tutorial) }`.**
  - `clear` draws today's chain (same spots, `still` graph, `hover_overlaps`, `kmer_zoom_in`) with every node and
    link classed `unseen`, and keeps the button disabled.
  - `walk(tutorial)` (async): for each k-mer in order, `await fly(chip, node.el.node())`, then remove `unseen` from
    the node and its incoming link (`n.cls`/`l.cls` kept in step with `el.classed`), `await sleep(300)`.
  - The tutorial runs between the first and second k-mer when `tutorial && first_time("chain-walk")`:
    the wrong k-mer is the first later k-mer `w` with `w.slice(0, -1) !== first.slice(1)`; add it as a temporary
    node at the second k-mer's spot (class `ghost`), `fg.update()`, fly its chip there, mark its first k−1
    letters that differ from the placed k-mer's last k−1 in the wrong style, `await explain(graph, words("kmers-walk-wrong", …), node)`,
    fly it back to its chip, remove the node, `fg.update()`. Then the right one: fly, reveal,
    `fg.line` green on the placed k-mer's last k−1 letters (above) and orange on the new one's first k−1 (below)
    as in stage 8, `await explain(… "kmers-walk-right" …)`, reveal the arrow, clear the lines.
  - Stops quietly when the graph element is no longer connected or a newer `clear` has happened (a run counter).
  - Chips come from the stage's pool: pass the pool element to `show_chain_graph(area, pile)`.

- [ ] **Step 4: `show_kmers` wiring.** `pick_read` calls `chain.clear(i, k)`; Chop's handler enables the Walk button
  when done; the Walk handler disables read/k/Chop/Walk buttons, `await chain.walk(true)`, re-enables them, writes
  `kmers-walk-done` in `.msg`. The stage's finished function chops then walks with `walk(false)`.

- [ ] **Step 5: Check in the pane** (tutorial by hand with screenshots at the wrong card and the right card; then the
  Verify snippet; then switch read mid-walk and confirm the new graph is clean and the console is empty; Save page).

- [ ] **Step 6: Commit** `Stage 6: Walk the graph flies k-mers in, with the overlap tutorial`.

```json:metadata
{"files": ["assembly-game.html"], "verifyCommand": "browser pane: go(5); chop; walk; count visible nodes/links", "acceptanceCriteria": ["Walk button above graph, enabled after Chop", "tutorial once: wrong then right", "copies fly, chips stay", "final graph = chain", "console clean, Save page identical"], "modelTier": "standard"}
```

### Task 2: Stage 9 controls, Assemble button, Sequence and Chop

**Goal:** stage 9 shows k and coverage sliders and one "Assemble" button; Assemble runs Sequence and Chop
(Build and Walk come in Tasks 3-4).

**Files:**
- Modify: `assembly-game.html`: TEXT block (dbg keys, lines 640-700), `show_debruijn` (3799-4050)

**Acceptance Criteria:**
- [ ] The hide-once box, its info tip, the four step buttons and `.step-text` are gone; their unused text keys removed.
- [ ] Before Assemble: sequence, empty reads box, empty pool, empty graph, contigs part hidden.
- [ ] Sequence: the reads (6 copies at the default coverage) appear whole, are cut, then shuffled with `tumble`, as
      stage 8 does; reads with errors keep their marks.
- [ ] Chop: every read's k-mers go into the pool (one chip per different k-mer with its ×count, errors marked) quickly
      (no per-letter window; under 1.5 s in all).
- [ ] A run counter: any slider change or leaving the stage stops a running Assemble at its next pause.

**Verify:** `go(8)`, click Assemble, after it reaches Build: pool chip count equals `count_kmers(reads, k).size`;
console clean; Save page identical.

**Steps:**
- [ ] **Step 1:** New keys `dbg-assemble` ("Assemble ▶"), `dbg-seq-done`, `dbg-chop-done` (msg lines with counts);
  step titles for the later row: `dbg-step-seq` "1. Sequence", `dbg-step-chop` "2. Chop", `dbg-step-build`
  "3. Build", `dbg-step-walk` "4. Walk", `dbg-again` "Assemble again ↻".
- [ ] **Step 2:** Markup: sticky controls (k slider + box, coverage slider, help), sequence, reads, pool, `.msg`,
  a `.buttons` row holding only the Assemble button just above the graph, legend, `.fg`, note slot, contigs part.
- [ ] **Step 3:** `sequence_step()` and `chop_step()` as async closures inside `show_debruijn`, each checking the run
  counter after every `await`; Assemble calls them in order (Tasks 3-4 add the rest).
- [ ] **Step 4:** Check and commit `Stage 9: one Assemble button; Sequence and Chop`.

```json:metadata
{"files": ["assembly-game.html"], "verifyCommand": "browser pane: go(8); Assemble; pool size = count_kmers(reads,k).size", "acceptanceCriteria": ["old controls removed", "Sequence like stage 8 with tumble", "Chop fills pool fast", "run counter stops on slider change"], "modelTier": "standard"}
```

### Task 3: Stage 9 Build: seed, followable first joins, zoom out, fast rounds

**Goal:** the graph grows from a random seed: about 3 joins zoomed in at stage 6's pace, then zoomed out with every
open end growing at once, the fast part done in 10-15 s.

**Files:**
- Modify: `assembly-game.html`: `show_debruijn` (build step), CSS (`.kpile` placed chips)

**Acceptance Criteria:**
- [ ] Layout is computed before anything shows: all nodes and links added with today's `spot()`, size by count and
      link weights, `fg.update()`, `fg.sim.tick(300)`, then each node pinned (`fx`/`fy` = position) and classed
      `unseen`; nothing moves during the build.
- [ ] Seed: a random k-mer from the pool (random from the run's own random source, so a replay of Build uses the
      same one); its copy flies from its chip; camera framed on what is revealed (`g.frame`), `hover_zoom` off.
- [ ] First 3 joins (from the seed, forwards then backwards as stage 8): a non-overlapping pool k-mer flies to a
      temporary ghost box beside the end, its mismatched letters marked, short msg line, it flies back; then the
      overlapping one flies in and its arrow appears. About 1.5-2 s per join. No explain cards.
- [ ] Then `g.frame = null` (zoom out to the whole graph) and rounds: each round reveals every unseen k-mer joined by
      an arrow (either way) to a revealed one, with those arrows; round pause = clamp(12000 / rounds_needed, 30, 400) ms
      so the fast part lasts about 10-15 s.
- [ ] A k-mer stays unseen (its chip bright in the pool) until something it overlaps is revealed; revealed chips are
      dimmed (class `placed`).
- [ ] When a round reveals nothing and k-mers remain, a new seed is picked among them (one flash of its chip) and
      rounds go on.
- [ ] Forks purple, error squiggles, arrow widths by count as today (restyle kept).
- [ ] `hover_zoom` back on when the build ends.

**Verify:** `go(8)`, Assemble with default sliders; time from zoom-out to last reveal (performance.now in the step,
logged to `msg.dataset.build_ms`) is between 10000 and 15500; every node visible at the end.

**Steps:**
- [ ] **Step 1:** CSS `.kpile .placed { opacity: .35; }`; text keys `dbg-build-seed`, `dbg-build-no` ({a}, {b}),
  `dbg-build-yes` ({a}, {b}), `dbg-build-fast`, `dbg-build-new-seed`, `dbg-build-done` ({kmers}, {pieces}, {forks}).
- [ ] **Step 2:** `build_step()` in `show_debruijn` doing the above, reusing `fly()` from Task 1 and stage 8's
  overlap line colours (`before_ink` / `after_ink`) for the first joins.
- [ ] **Step 3:** Check (default sliders, then k = 2 and k = 14, coverage 1) and commit
  `Stage 9: Build grows the graph from a random seed`.

```json:metadata
{"files": ["assembly-game.html"], "verifyCommand": "browser pane: go(8); Assemble; 10000 <= build_ms <= 15500; all nodes visible", "acceptanceCriteria": ["precomputed pinned layout", "seed flies in, camera framed", "3 followable joins with a miss each", "zoom out, rounds 10-15 s", "waiting k-mers stay in pool", "new seed for leftover pieces"], "modelTier": "frontier"}
```

### Task 4: Stage 9 Walk: the assembler walks the graph into contigs

**Goal:** after Build, the assembler drops k-mers seen once, walks each unbranched run with the current box
highlighted, and spells each contig into a chip under the graph.

**Files:**
- Modify: `assembly-game.html`: `show_debruijn` (`contigs_of`, walk step, `show_contig_chips`)

**Acceptance Criteria:**
- [ ] K-mers seen once (and their arrows) fade (class `once`), msg line says how many were dropped and why.
- [ ] `contigs_of()` always drops seen-once k-mers (no hide-once variable) and also returns each contig's `path`.
- [ ] Walk: contigs in passage order; the current box gets `here`, walked arrows `g.walk_link`; the contig's chip
      grows letter by letter under the graph; first contig about 250 ms a step, the rest fast (whole walk under 5 s).
- [ ] At the end, chips re-sorted longest first with the summary (`dbg-step4-status` values), hover/click as today.

**Verify:** `go(8)`, Assemble to the end: number of chips equals `contigs_of().contigs.length`; the longest chip's text
is in `genome` or has a fix; console clean; Save page identical.

**Steps:**
- [ ] **Step 1:** Text keys `dbg-walk-drop` ({n}), `dbg-walk` (msg while walking).
- [ ] **Step 2:** `walk_step()` as above; Assemble now runs sequence, chop, build, walk.
- [ ] **Step 3:** Check and commit `Stage 9: the assembler walks the graph into contigs`.

```json:metadata
{"files": ["assembly-game.html"], "verifyCommand": "browser pane: go(8); Assemble; chips = contigs_of().contigs.length", "acceptanceCriteria": ["seen-once faded and dropped", "walk highlights here and done arrows", "contig chips grow then sort", "walk under 5 s"], "modelTier": "standard"}
```

### Task 5: Stage 9 three step buttons, replay and Assemble again

**Goal:** stage 9 has three buttons from the start, `1. Sequence`, `2. Count k-mers`, `3. Assemble` (Build + Walk),
each enabled once the one before has run; when Assemble finishes it becomes `3. Build the graph` and
`4. Walk the graph`, followed by `Assemble again ↻`.

**Files:**
- Modify: `assembly-game.html`: TEXT block (stage 9 button keys), `show_debruijn` (buttons row, slider handlers,
  finished function)

**Acceptance Criteria:**
- [ ] On opening (and after any slider change): `1. Sequence ▶` enabled, `2. Count k-mers ▶` and `3. Assemble ▶`
      disabled; reads, pool, graph and contigs empty.
- [ ] Sequence enables Count k-mers; Count k-mers enables Assemble; Assemble runs Build then Walk.
- [ ] Rename the chop step's button text and messages to "Count k-mers" (`dbg-step-chop` → "2. Count k-mers ▶",
      `dbg-chop-done` mentions counting); one plain sentence in the stage's text says this step is called k-mer
      counting and that assemblers do it first.
- [ ] After a full Assemble: row is `1. Sequence  2. Count k-mers  3. Build the graph  4. Walk the graph  Assemble again ↻`.
- [ ] A step button clears what that step and later steps made, then runs that step only, from the state the
      previous step left (same reads, same seed); later buttons are disabled until their step can run again.
- [ ] "Assemble again ↻" makes new reads (random source offset by a run number, so the first run stays the same as
      before) and a new seed, then runs all steps.
- [ ] All buttons disabled while a step runs.
- [ ] The stage returns a finished function (for fastforward) that runs all steps.

**Verify:** open stage 9: only Sequence enabled; run Sequence, Count k-mers, Assemble; the row shows the five
buttons; click "3. Build the graph": same seed (same first k-mer), contigs part hidden; click "4. Walk the graph":
same contig count as before; move the k slider: back to only Sequence enabled; console clean; Save page identical.

**Steps:**
- [ ] **Step 1:** Text keys and buttons row, handlers, run counter shared with Task 2.
- [ ] **Step 2:** Check (including fastforward from stage 1 to Stats) and commit
  `Stage 9: Sequence, Count k-mers and Assemble buttons; replay and Assemble again`.

```json:metadata
{"files": ["assembly-game.html"], "verifyCommand": "browser pane: replay Build gives same seed; slider resets to Assemble; fastforward finishes", "acceptanceCriteria": ["three buttons enabled in turn", "Count k-mers naming", "row after finish", "step replay clears later steps", "Assemble again new reads + seed", "slider resets", "fastforward works"], "modelTier": "standard"}
```

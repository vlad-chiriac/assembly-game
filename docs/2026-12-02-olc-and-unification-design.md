# OLC board, OLC demo, and one design across the page (design, approved 2026-12-02, built)

**Why:** the page should feel like one piece. A student who has learnt one puzzle should know where everything is in
the next: same order, same boxes, same messages, same note cards. The OLC board should not punish starting from the
wrong read, and the first OLC puzzle should show how to play before asking.

## Goals

1. **The OLC board has room on both sides.** (Changed during the build: simpler than growing.) Every board is wide
   (a full sentence's worth of spare columns on each side), always scrolls sideways, and opens scrolled halfway, so
   a wrong first read still leaves room before it. Holding a read near an edge scrolls the board slowly that way.
2. **OLC puzzles (stages 3, 4, 5) follow the k-mer order:**
   ```
   Heading
   [Hint] [Reset] [Solve]   keyboard help
   SEQUENCE   i come to bury caesar…        ← the same sequence box (plain text in OLC)
   READS      [tile][tile]…                 ← a pool box, like the k-mer pool
   message line                             ← starts as "Assemble this sentence using the reads", then feedback
   [board]
   CONSENSUS  (+ COVERAGE)                  ← under the board, so its letters line up with the board's columns
   (note line)
   ```
   Stage 5 (whole passage) has no sequence box (the passage is the answer); its timer and the comparisons note
   move into the same card style as every other note.
3. **A demo on the first OLC puzzle (stage 3)**, shown once (Fastforward skips it), with the same note cards and
   Continue button as the k-mer stages. A pretend cursor drives the real board:
   1. card: "drag a read onto the board" → Continue
   2. the cursor moves to the read that starts the sentence, hovers, presses, drags it to the board, drops it
   3. card: "now a read that overlaps it" → Continue
   4. the cursor drags a second, overlapping read and drops it one column out: its letters turn red and yellow
   5. card: why that is wrong (the letters in each column must agree) → Continue
   6. the cursor drags it one column over: the letters turn green, the consensus fills in
   7. card: "your turn" → Continue. Both reads stay on the board.
4. **One design across the page, built from shared parts**, so a later change can't pull stages apart again.
   Each kind of thing has one style and, where the page builds it, one small function:
   - **Label** over every box (small capitals): Sequence, Reads, k-mer pool, Consensus, Coverage, Spelled by the
     graph, Contigs. The plain-sentence labels ("Assemble this sentence using the reads:", stage 9's reads line)
     become labels; any instruction in them moves to the message line.
   - **Sequence box** (already shared): stage 1's speech keeps its serif reading style but the same edge.
   - **Pool box**: one dashed box for every pile of pieces (OLC reads tray, k-mer pool, stage 2's pile, stage 9's
     reads), same padding, gap and height limit (scrolls when long).
   - **Two families of pieces.** Letter pieces sit on a grid and line up letter by letter (sequence grid, reads in
     stage 8, OLC tiles, consensus, spelled): same 17px cells, same font and size. Chips are loose (k-mers, stage 2's
     pieces, stage 9's reads and contigs): same font, size, padding, outline, radius. OLC tiles keep their four
     colours (they help follow a read on the board).
   - **Message line**: one line under the pool in every puzzle; green for success, red for a mistake, plain
     otherwise. Replaces `.feedback`, `.msg`, stage 9's purple status box and its info line.
   - **Note cards**: one card style (border, radius, shadow, Continue button) for the graph notes, the spotlight
     note, the OLC demo and the whole-passage timer note.
   - **Controls**: always first under the stage's text; one row style for choice buttons (outlined, purple when
     picked) and step buttons (numbered, filled, "▶"); help text in grey at the end of the row; the edit-only
     buttons (Solve, +90 s, Fastforward) in the same place in every stage.
   - **Sub-sections** (stage 4's three puzzles, stage 7's two parts, stage 9's steps): the same thin rule and
     heading above each.
   - **Graph boxes**: same frame, background, height, zoom buttons and colours everywhere (forks: purple edge, no
     fill; errors: wavy underline; the walked path: green edges and arrows).
   - **Note line** under every graph and every board.
5. **Modular:** shared parts are small pieces a stage puts in its own order, plus shared CSS by role. A stage that
   needs something of its own (stage 2's slideshow, the timer, stage 9's sliders, the board itself) keeps its own
   element and class, using the shared colours, fonts and spacing, so it can't break the shared parts or be broken
   by them.

## Non-goals
New stages or puzzles; changing what any puzzle teaches; rewording text beyond moving instructions into the message
line (new labels and demo cards are new text keys you can reword).

## Stage 9 (picked from the spikes: the merged one, `spikes/stage9-merged.html`)
The stage 6-8 graph code and order (one graph, four step buttons; sequence, reads, pool, message, graph, note), plus
stage 9's sliders for k and coverage and the hide-once box in the sticky bar, boxes sized by count, purple fork edges,
and the passage as plain text with purple marks. Changed on review: the step buttons sit under the step's heading,
just above the arrow legend; step 4 shows the contigs as chips under the graph (hover finds one, click keeps it lit),
as the original stage 9 did. The intro text is updated to match (one graph, step buttons).

## Anti-goals
A stage that plays differently from now, apart from the board growing and the demo; the board jumping or moving
reads by itself while you aren't holding one at its edge; a demo that blocks students who have seen it, or that runs
in Fastforward.

## Approaches (picked)
- Board: grow while hovering at the edge with a read held (the user's pick, over growing on drop or shift buttons).
- Demo: drive the real board with a pretend cursor (A), not a separate recorded animation.
- Design: one shared style and part per kind of thing (A), kept modular for stages with unique elements.

## My calls (check these)
- Scrolling at an edge: about 200 px a second (it was 400). Spare columns: as many as the sentence on each side.
- The demo's two reads are the read that starts the sentence and the read that overlaps it most; the wrong drop is
  one column to the right.
- The demo cursor is a small arrow drawn on the page; it presses (shrinks a little) on the read before dragging.
- Message line colours: the existing ok/bad greens and reds.
- "Assemble this sentence using the reads:" becomes the message line's first text in stages 3 and 4.

## Check
Play stages 1–10 start to finish, with and without Fastforward; the demo plays once and not again after a reload of
the stage; hold a read at each edge of each board: it scrolls; screenshots of every puzzle side by side show the same order and the same boxes; console
clean; Save page with no edits still matches the file.

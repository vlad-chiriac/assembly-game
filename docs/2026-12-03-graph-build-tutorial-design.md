# Graphs built the same way everywhere: stage 6 tutorial, stage 9 assembler (design, draft 2026-12-03)

**Why:** each De Bruijn stage makes its graph differently (stage 6 draws the whole chain at once, stage 8 grows it by
hand, stage 9 jumps between four finished views). The user wants one way of building a graph, taught once in stage 6
(a k-mer joins only if it overlaps) and then shown in stage 9 as a real assembler would do it on its own: build the
whole graph from a random seed, walk it, give the contigs.

Stage 7 part 1 (Build / Walk buttons just above the graph) is done and committed (21f4fc1).

## Goals
- Stage 6: the graph starts empty; "Walk the graph" builds it k-mer by k-mer from the pool, and the first time it
  shows a wrong k-mer failing to overlap, then the right one overlapping and its arrow being drawn.
- Stage 9: one "Assemble" button runs the whole assembly by itself in about 10-15 s of building, zoomed in for the
  first few joins at a followable pace, then zoomed out to show every branch growing at once; then it walks the
  graph and lists the contigs under it.
- Afterwards stage 9 offers each step again as its own button, ending with "Assemble again ↻".

## Non-goals
Stage 8 (built by hand, stays as it is); stage 7's graphs beyond the button move; the OLC stages.

## Anti-goals
Stage 9 taking minutes to watch; a jittery graph whose boxes jostle while it grows; the slow tutorial repeating
every time (it is taught once, in stage 6, and replays in stage 9 only for its first few joins).

## Change (2026-12-03, user): "for building the graphs, use the same animation/physics as 8"
This overrides approach 2 below for stages 6 and 9. Both now grow their graph as stage 8 does: default physics
(arrows hold, boxes push apart, pull to spot, speed limit), each k-mer added only when it joins, placed one diagonal
step (34 px) on from the k-mer it joins (down-right forwards, up-left backwards, siblings spaced sideways), the
camera framing the newest k-mers, and at the end everything pulled gently to the centre so the graph folds together.
The fly-from-the-pool animation stays (the user asked for it in stage 6).

## Approaches (for stage 9's build)
1. **Grow it live with the physics, like stage 8.** Familiar look, but with ~300 k-mers the boxes keep shoving each
   other as each one lands, the layout shifts under the student's eyes, and the pane's slow frames would stretch the
   10-15 s.
2. **Picked (my call): lay the finished graph out first, then reveal it in build order.** The force layout is run to
   rest off screen; each k-mer then appears at its final spot, in the order the assembler reaches it, with its arrow.
   Nothing moves except what is new, the camera move from the seed to the whole graph is one smooth zoom, and branches
   can be seen sprouting. Cost: no "settling" motion.
3. **Batches by wave, no zoom:** rejected by the user's pace answer (zoom in on the first few, then fast).

Stage 6 has one sensible way: its chain is a fixed diagonal, so each k-mer flies from its pool chip to its next spot
on the diagonal (reusing the fly animation stage 6 already uses for chopping).

## Stage 6 design
- After Chop, a "Walk the graph" button sits just above the (empty) graph. Picking a read or a k empties the graph
  again.
- Pressing it: a copy of the read's first k-mer chip lifts out of the pool and flies to the top-left of the graph.
- First time only (tutorial, explain cards with arrows like the other stages):
  1. A wrong k-mer (one from later in the read) flies next to it; its letters line up under the end of the placed
     k-mer, the mismatching letters are marked, card: no overlap, so no arrow; it flies back to the pool.
  2. The right next k-mer flies in; the shared k−1 letters light up (green above / orange below, as in stage 8),
     card: they overlap, so an arrow joins them; the arrow is drawn.
- Then the rest of the read's k-mers fly in one after another at a steady pace (about 0.3 s each), each joined by
  its arrow, ending with the full diagonal chain as today. Later presses skip the tutorial.
- Hover overlaps and zoom stay as they are now.

## Stage 9 design
**Controls:** the k and coverage sliders stay (my call: they are what make the passage interesting to replay).
The "hide k-mers seen once" box and the four old step buttons go.

**Buttons (changed 2026-12-03 at the user's request):** three buttons in a row, pressed in turn, each enabled once
the one before it has run: `1. Sequence`, `2. Count k-mers` (k-mer counting is the real name of this step: assemblers
such as SPAdes and Velvet do it first, and tools such as Jellyfish do only that), `3. Assemble` (Build then Walk,
by itself). Changing k or coverage empties everything and goes back to only `1. Sequence` enabled.

**The steps:**
1. **Sequence:** reads cut from the copies and shuffled (as stage 8's Sequence, tumble animation).
2. **Count k-mers:** every read's k-mers drop into the pool (fast, no per-letter animation), counts shown.
3. **Build (first half of Assemble):**
   - A random k-mer from the pool is the seed; its copy flies to the middle of the graph, camera zoomed in on it.
   - First few joins (about 3): at stage 6's pace, a candidate that does not overlap flies in and back, then one
     that does joins with its arrow (both directions from the seed, as in stage 8). No cards here, just a short line
     in the message box.
   - Then the camera zooms out to fit the whole (precomputed) graph and every open end grows at once: each round,
     all k-mers that overlap something already on the graph appear with their arrows. Rounds are timed so the whole
     build takes about 10-15 s.
   - A k-mer that overlaps nothing on the graph yet waits in the pool until something it overlaps arrives. If some
     never join (a gap in coverage), the leftover pieces start from a new seed of their own, as an assembler would.
   - Forks get the purple edge, error k-mers the error style, arrow width by count, as now.
4. **Walk (second half of Assemble):**
   - The assembler walks each unbranched run of the graph, highlighting the k-mer it is on (`.here`), spelling the
     letters into a contig chip under the graph; it stops at a fork or dead end and starts the next contig.
   - My call: k-mers seen only once are dropped before the walk (faded), as the ticked "hide" box does today, so
     errors do not split the contigs; one line in the message says so.
   - The first contig is walked at a followable pace, the rest fast (a few seconds in all).
   - The contig chips work as now (longest first, hover finds it in the passage and the graph, click keeps it lit),
     with a summary line (number of contigs, longest).

**When it finishes (my call, to keep each step replayable):** the `3. Assemble` button is replaced by
`3. Build the graph` and `4. Walk the graph`, and `Assemble again ↻` is added at the end:
`1. Sequence  2. Count k-mers  3. Build the graph  4. Walk the graph  Assemble again ↻`.
A step button replays that step from where the previous one left it (same reads, same seed), clearing what later
steps made. "Assemble again ↻" re-runs everything with new reads and a new random seed.

## Left to the builder
Exact timings, how the first-few-joins candidates are chosen, text of the new message lines, how the build rounds are
timed to fit 10-15 s, reuse of stage 8's seed and both-ways code where it fits.

## Check
Play stage 6 (tutorial once, later presses fast, read/k changes empty the graph) and stage 9 (build within about
15 s, zoom in then out, contigs listed, replay buttons and Assemble again), console clean, Save page matches the
file.

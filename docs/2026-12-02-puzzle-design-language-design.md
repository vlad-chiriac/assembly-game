# One design language for the puzzles (short design, approved with changes 2026-12-02, built)

**Why:** each puzzle grew its own look: the original sentence sits in a paragraph, a bold line, a beige box or a letter
grid depending on the stage, and labels, results and graph boxes differ. Students should learn the layout once.
Anything that can be the same should be the same, across OLC and De Bruijn stages.

**Goals**
- One "sequence box" everywhere a sentence is shown: beige background, purple accent edge on the left, Courier bold
  16px (the OLC box goes from 15px to 16px to match the De Bruijn letters). In De Bruijn stages the box holds the
  letter grid (one cell per letter, window shown when chopping); in OLC stages it stays plain text.
- Every De Bruijn puzzle (6, 7 top, 7 "A line that repeats itself", 8) follows one order, shown from the start:
  ```
  Heading
  [controls: choice / k buttons / 1. 2. 3. step buttons]
  Sequence   [t][o][·][b][e][·][o][r]…      ← the sequence box, always visible
  K-MER POOL  [chips…]                      ← same label everywhere, empty until chopped
  message line
  Spelled    [t][o][·][b][e]…               ← the same letter grid, coloured as spelled
  [graph box: same height, zoom controls]   arrow legend (where arrows are coloured)
  (note line)                               ← empty text key under every graph, filled only if you write in it
  ```
- (Changed on review: controls above the sequence box, Spelled above the graph, a note line under each graph.)
- Stage 7 "A line that repeats itself": the Macbeth line in the sequence box; the k buttons as the controls; the
  "Stuck at a fork… / Guessing at each fork…" result shown as a Spelled grid plus the message line.
- Stage 8: the original sentence always in the sequence box above the reads; the spelled result in its own Spelled
  grid below the graph (no longer the same line doubling as both).
- Stage 9: the passage box gets the same accent edge and background.
- Folded in from the earlier batch: stage 7 top gets "Sequence" box, empty pool and graph from the start and three
  buttons (Chop into k-mers / Build the graph / Walk the graph); green/orange overlap lines sit outside the letters,
  not over the purple found background; pool hover stops snapping in the gaps; finished graphs (7 walked, 8 done) use
  coloured arrows and box edges, no box fills; stage 9 explorer stays zoomed on a clicked k-mer when the pointer
  leaves.

**Non-goals:** new puzzles, new text (new labels like "Sequence", "K-mer pool", "Spelled" go in the TEXT block so you
can reword them), changing the OLC tile puzzles' mechanics.

**Anti-goals:** a stage that plays differently from now; text students read changing without being in the TEXT block.

**Approaches**
- Picked: one shared style and one small shared function that draws the sequence box (and the Spelled grid), used by
  every stage, so they cannot drift apart again.
- Rejected: restyling each stage on its own: quicker today, drifts again with the next change.

**My calls:** the Spelled grid reuses the path colours already used for the bold line; graph boxes all get the stage 8
height; the arrow legend shows wherever arrows are coloured (7 walked, 8); the OLC whole passage (Georgia, 17px) stays
as prose.

**Check:** play every stage 1–9 from start to finish with and without Fastforward; screenshots of each puzzle side by
side show the same order and box; console clean; Save page still byte-identical with no edits.

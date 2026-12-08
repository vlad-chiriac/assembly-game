# Brief: review the pacing and the layout of the assembly game

Read-only review. Do not edit, create or commit anything in the repository. The only file you write is the answer file
named at the end. A separate reviewer is checking the wording of the text: leave word choice to them, and judge the
text only by its amount, its place on the screen and when it appears.

## The game

`assembly-game.html` (path below) is a single-file offline teaching game on genome sequencing and assembly, used in a
3-hour university workshop: a ~20 min intro lecture, this game for ~1 hour, a ~15 min cap-off lecture, a break, then
coding a Unicycler assembly. Learners are second/third-year biology undergraduates, in the third session of a hard,
mandatory week of maths and coding; almost none had done bioinformatics before this week. Some are dyslexic. The Real
DNA block is played after the break, when they are tired. They play on university desktop PCs or their own laptops.

Play it. Serve the repository folder locally on a port other than 8765 (for example `python -m http.server 8791`) and
open it in a browser you can drive and screenshot (for example Playwright or headless Chrome). In the page's
console, `go(n)` opens stage n (0-based; 18 stages), and `stages` and `sections` hold the stage list and their
elements. Check at 1366×768 (a laptop) and 1920×1080 (a desktop), and at about 500 px wide for narrow windows.

The stages, in order (blocks in brackets): [Introduction] 1 Illumina film (20 slides: library prep, then the flow
cell, ending with a closing slide of Read 1 and Read 2), 2 Genome, 3 Sequencing; [OLC] 4 OLC, 5 Coverage & errors,
6 Whole passage, 7 Active Recall; [De Bruijn graphs] 8 K-mers, 9 Repeats, 10 Build a graph, 11 Whole passage,
12 Active Recall; [Real DNA] 13 Paired reads, 14 DNA overlaps, 15 DNA k-mers, 16 Phred scores, 17 Assembly stats,
18 Active Recall.

Measured at 1366×768 (all words = every word shown on the stage before any interaction; activity top = where the
interactive part starts, in px from the top of the page; the screen is 768 px tall):

| stage | intro words | all words | activity top | page height |
|---|---|---|---|---|
| 1 film | 85 | 598 | 386 | 1363 |
| 2 genome | 34 | 129 | 284 | 1065 |
| 3 sequencing | 153 | 192 | 550 | 1232 |
| 4 olc | 51 | 166 | 380 | 1391 |
| 5 coverage | 26 | 472 | 306 | 2883 |
| 6 whole | 20 | 1840 | 271 | 1371 |
| 7 recall | 16 | 61 | 277 | 985 |
| 8 kmers | 118 | 259 | 502 | 1931 |
| 9 repeats | 15 | 416 | 273 | 2373 |
| 10 build | 75 | 131 | 323 | 1585 |
| 11 dbg | 83 | 153 | 378 | 1755 |
| 12 recall | 16 | 45 | 277 | 985 |
| 13 paired | 41 | 138 | 302 | 1282 |
| 14 dna-overlaps | 38 | 196 | 296 | 1411 |
| 15 dna-kmers | 29 | 91 | 298 | 1463 |
| 16 phred | 41 | 153 | 302 | 1077 |
| 17 n50 | 20 | 60 | 277 | 943 |
| 18 recall | 16 | 59 | 277 | 961 |

The project's principles: pedagogy first; each step focused on one idea; consistent visual cues so learners can
follow what changes.

## What to check

Pacing:
- Time per stage for a typical novice (reading, doing, waiting on animations), and the total against the ~1 hour
  (the Real DNA block after the break counts separately). Where the game is likely to run long, and what to trim.
- Animations and slides: any that run too long or too fast to follow, waits where the learner can do nothing, places
  where they are likely to click on before the point has landed.
- Balance: long reading followed by long doing, or several stages in a row with the same kind of task. Where the
  Active Recall stages and key points fall.
- Difficulty steps: a stage that jumps in difficulty, or one that repeats an earlier one without adding anything.

Layout of items:
- What the learner sees first on each stage at 1366×768: is the activity on screen, or pushed down by text? Is the
  instruction for what to do next close to where they do it?
- Order of items on each screen (text, panel, legend, buttons, tutorial cards, hints, key points, Next): anything
  out of the reading order, far from what it refers to, or easy to miss.
- Consistency between stages: the same kind of thing (buttons, legends, hint boxes, tutorial cards, success
  messages) in the same place and style every time.
- Crowding, wasted space, scrolling the learner has to do mid-task, anything cut off or overflowing at the three
  widths.
- The progress bar and Back / Next: can a learner tell where they are and what is left?

## Your answer

Write `layout-review.md` next to this brief, with:

1. **Timing**: a table of estimated minutes per stage for a typical novice, with the totals (before the break, after
   the break).
2. **Main findings** (up to 12, most important first): each names the stage(s), what is wrong, why it matters for
   these learners, and a concrete fix (what moves where, what gets shorter, what is cut or made optional).
3. **Per stage**: a few lines each, "fine" where nothing needs changing.
4. **Screenshots**: save any that show a problem next to this brief, named `layout-<stage>-<what>.png`, and refer to
   them in the findings.

Then reply with one line saying it is written.

# Shakespeare genome assembly game: design

Date: 2026-12-01 (revised: staged structure; De Bruijn graph deferred)

## Why

Undergraduate biology students who don't code need to understand the idea behind genome assembly, without maths or
programming. The page takes them step by step from a whole "genome" (a Shakespeare passage), through sequencing it
into short reads, to putting those reads back together by overlap-layout-consensus (OLC). The last stage applies OLC
to the whole passage. It is possible, but slow enough that students *feel* why OLC doesn't scale. That feeling sets
up De Bruijn graphs, which come next in a later build.

Students use it on their own, so the page has to teach without a tutor. It should still keep text short: the activity
does the teaching.

The content and tone follow the Galaxy Training Network (GTN) assembly material, which the page credits throughout
(see **Credit to Galaxy** below): short, direct text, the "shredded text" framing, Shakespeare's "Friends, Romans,
countrymen" as the sequencing-error example, consensus by majority vote, and a "key points" summary.

## Scope of this build

Stages 1–5 below. Stage 6 (the De Bruijn graph) is designed in outline at the end of this document so nothing agreed
is lost, but it is **not built now**.

## Goals

- One page that works as a **stepper**: five stages, one visible at a time, with a progress bar
  (`1 Genome · 2 Sequencing · 3 OLC · 4 Errors · 5 Whole passage`) and Back/Next buttons.
- Each stage has at most two sentences of instruction, one interactive task, and a small credit line to Galaxy.
- Stages 3 and 4 are short and satisfying: about 6–9 reads each, finishable in a few minutes.
- Stage 5 can be finished in principle, but with about 70 reads it is deliberately impractical. That is the point.
  (User's decision.)
- A line with a button in stage 5 shows how many comparisons a computer would need.
- It runs offline as a single file that can be uploaded to Learning Central or emailed.

## Non-goals

- The De Bruijn graph (stage 6) is designed in outline below but not built in this round.
- No scoring, accounts, saved progress or tracking of students.
- No real DNA. The text stands in for DNA throughout.
- No paired-end reads, scaffolding, N50 or assembly tools. Those are in the Galaxy tutorials students can go on to.
- No phone-first layout. Laptops with a mouse or trackpad come first. Touch should work through pointer events, but
  it is not tested.

## Anti-goals (a failure even if it technically works)

- Walls of text, or anything that reads like a lecture.
- Maths students need to follow. A single number such as "2,415 comparisons" is fine; formulas are not.
- Needing an install, a server or an internet connection.
- A stage 5 that is impossible to finish (gaps in coverage, or placements with no majority), or one easy enough that
  it doesn't feel like a slog.
- Using Galaxy's material without clear credit.

## Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| **A. One HTML file with D3 v7 pasted in** | Proven force layout for the later word-cloud graph. About 300 KB, mostly library code | **Picked** (user) |
| B. One HTML file, no library | Small and all our own, but the later graph would look rougher | Rejected |
| D3 loaded from a CDN | Breaks offline or on a locked-down university network | Rejected |
| Cytoscape or another network library | Tidy network diagrams, not a word cloud | Rejected |
| R / Shiny | Needs a server or an R install | Rejected |

Stages 1–5 don't need D3. The builder may leave it out of this build and add it with stage 6. The single-file,
offline rule applies either way.

## The page

```
┌──────────────────────────────────────────────────────────────────────┐
│ Assembling Shakespeare                                               │
│ ● Genome ─ ○ Sequencing ─ ○ OLC ─ ○ Errors ─ ○ Whole passage         │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│           (the current stage: 1–2 sentences + its activity)          │
│                                                                      │
│ Adapted from Galaxy Training: "An Introduction to Genome Assembly"   │
├──────────────────────────────────────────────────────────────────────┤
│ [‹ Back]                                                   [Next ›]  │
├──────────────────────────────────────────────────────────────────────┤
│ footer: full Galaxy citations + CC-BY 4.0 note                        │
└──────────────────────────────────────────────────────────────────────┘
```

- **Next** is always enabled (my call). No stage locks students in, which matters most for stage 5. Clicking a step in
  the progress bar also jumps to it.
- Leaving and returning to a stage keeps its state (placed reads) for as long as the page is open. Nothing is saved
  between visits.

### Text form

All stages use the passage in lower case with its punctuation kept, which matches how the Galaxy slides write
"friends, rom…" (my call; this replaces the earlier plan to strip punctuation, which only mattered for graph labels and
can be revisited in stage 6). Spaces in reads are shown as `·`. Stage 1 shows the original passage with capitals and
line breaks.

### Stage 1: The genome

- **Shows:** Mark Antony's speech from *Julius Caesar*, Act 3 Scene 2, from "Friends, Romans, countrymen, lend me your
  ears" through "So are they all, all honourable men", in its original form. It is public domain.
- **Text:** treat this passage as a genome, one long string of letters. A real genome uses only A, C, G and T, and a
  human one is about 3 billion letters long.
- **Activity:** none beyond reading. A small "genome length: N letters" label.

### Stage 2: Illumina sequencing

- **Text:** sequencers can't read a genome from end to end. Illumina machines copy the DNA, break the copies into
  short pieces at random, and read each piece. Real reads are 100–300 letters long (the Galaxy tutorial uses 150);
  ours are around 24 so they fit on screen. The pieces overlap because each copy breaks in different places, and that overlap
  is what assembly uses. Reads also contain occasional errors (this sets up stage 4).
- **Activity:** a "Sequence it" button. When pressed, the passage is shown as several stacked copies (as many as the
  coverage). Each copy splits at its cut points, and the pieces tumble into a shuffled pile of read tiles. The pile is
  exactly the stage 5 read set, so students meet those reads here first. The animation runs in a few seconds and can
  be replayed. With reduced-motion settings it shows the end state straight away.

### Stage 3: Overlap, layout, consensus (a simple sentence)

- **Sentence:** "i come to bury caesar, not to praise him." (from the passage). Its longest repeated stretch is " to "
  (4 letters), so with overlaps of 5 or more letters there's only one way to assemble it.
- **Reads:** fixed by hand, not random: about 6–7 reads of 10–13 letters, shuffled. Neighbouring reads overlap by at
  least 5 letters. No errors.
- **Text:** one line each for the three steps: *overlap* (find reads whose ends match), *layout* (stack them),
  *consensus* (read down each column).
- **Mechanic:** the approved prototype (`mockups/olc-drag-v2.html`), with one read per row, snapping to letter columns,
  green/red agreement colouring, a majority-vote consensus line, and Check/Hint/Reset buttons. There are no vertical
  grid lines.
- **On success:** one line naming what they did ("You found the overlaps, laid the reads out and read off the
  consensus: that's OLC").

### Stage 4: Sequencing errors

- **Sentence:** "friends, romans, countrymen, lend me your ears". This is the Galaxy slides' own example, and the stage
  says so.
- **Reads:** fixed by hand: about 8–9 reads of 10–13 letters, shuffled. Two of them carry the same errors as the
  Galaxy slides: "c" in place of the "t" in "countrymen" (read as "councrymen", which contains Galaxy's "…crymen…"), and "send" in place of "lend". Each error
  column is covered by at least two correct reads, so the majority outvotes it.
- **Text:** sequencers sometimes misread a letter. Having several reads over the same spot lets the majority win.
- **Mechanic:** as in stage 3. The error letters show red once enough reads are stacked, and the consensus is still
  correct.
- **On success:** say that the red letters were sequencing errors, outvoted by coverage.

### Stage 5: Coverage (added after the prototype, at the user's request)

Two puzzles in one stage, both with a coverage row under the consensus that shows how many reads cover each letter.
Columns covered by 0 reads are shown in red, and columns covered by 1 read in orange.

- **Not enough reads:** "the evil that men do lives after them;". No read covers " do ", so the reads assemble into
  two pieces (contigs). Check accepts the two pieces in either order and at any distance, because the reads can't tell
  you either. It rejects the pieces if they're pushed together with no true overlap.
- **Only one read:** "so let it be with caesar. the noble brutus". The only read covering the middle of "noble" says
  "nobke", an obvious misspelling (user's request). Every other letter is covered by at least two reads, so the
  coverage row drops to 1 only under the error. Nothing outvotes it and nothing turns red. Check then reveals the error
  and explains that low coverage lets errors through unnoticed.

### Changes after user review (all puzzles)

- Each puzzle opens with "Assemble this sentence using the reads:" and the true sentence. The whole passage instead
  says to assemble the speech from stage 1.
- Removed the "Reads N / total placed" counter, the "Layout: green letters agree · red letters disagree" key, and the
  "majority vote in each column" note.
- **Hint:** the first press places the read that starts the sentence, lined up with any reads already on the board.
  Later presses show the text hints.
- **Colour toggles** beside the title: Standard, Red–green safe (blue/orange) and Blue–yellow safe (teal/pink). In the
  two safe palettes, disagreeing letters are also given a wavy underline. The choice is remembered in the browser.

### Stage 6: The whole passage

- **Reads:** the stage 2 pile, made by **tiling** (my call, after the builder check). There are 4 copies of the
  passage, and each copy is cut at random points into pieces of about 16–32 letters (average about 24). Pieces
  shorter than 10 letters at the ends of a copy are merged into their neighbour. Every cut must be bridged by a read from
  another copy that extends at least 5 letters on both sides of it. (An earlier rule, keeping all cuts at least 5
  letters apart, turned out to be impossible to meet with 4 copies, so the prototype uses the bridging rule.) This
  gives exactly 4× coverage everywhere, no gaps, and about 75–80 reads. 3 reads each carry one substituted letter;
  with 4× coverage the other 3 reads always outvote it. A fixed seed means every student gets the same set. If the
  seed breaks a rule, change the seed, not the rules. Reads that differ in length are fine: the Galaxy slides' reads
  differ too, and real DNA fragments vary in length. Fixed-length reads at random starts were rejected: in simulation
  under 1% of seeds left no gaps, and they needed more rows than the board has. (4× is kept because stage 6 needs it;
  see below.)
- **Text:** the same job as before, just for the whole passage.
- **Tray:** deliberately cramped. All ~75–80 reads sit shuffled in one dense block. A "reads placed N / total"
  counter.
- **Text edition:** the MIT Shakespeare text of the passage (444 letters in lower case, punctuation kept, lines joined
  by single spaces).
- **Board:** reads can sit anywhere on a grid of letter columns and 8 rows (4× tiling needs 4 when packed tightly; 8
  leaves room for students' looser packing). Several reads can share a row as long as
  they don't overlap each other there. A drop that would collide snaps back to where the read came from. The board is
  as wide as the passage plus a margin, so it scrolls sideways. While dragging near its left or right edge, it scrolls
  automatically. The consensus line sits in the same scroll area so it stays lined up. Same colouring and majority
  vote as stages 3–4.
- **Check / Hint / Reset:** as before. Hints stay general.
- **Comparisons line** under the board: "How many comparisons would a computer make? [Show me]". Clicking it reveals,
  in plain words:
  - For these reads: a computer doing OLC checks every read against every other read, which is about 2,800–3,200
    pairs for 75–80 reads. The number is computed from the actual read count; no formula is shown.
  - For a human genome: about 600 million reads (3 billion letters, 30× coverage, 150-letter reads), which gives
    roughly 2 × 10¹⁷ pairs. Use one plain, checkable comparison to make that size concrete, for example the time at a
    stated number of comparisons per second.
- **Close of the page** (after stage 5's activity): a GTN-style **Key points** box with three bullets:
  - Sequencers give us short, overlapping reads, and assembly puts them back together.
  - Overlaps tell us the order, and coverage lets the majority outvote sequencing errors.
  - OLC compares reads in pairs. It's intuitive, but the work explodes as the number of reads grows.

  Then one line, "Next: De Bruijn graphs", linking the Galaxy De Bruijn tutorial until stage 6 exists.

## Credit to Galaxy

The Galaxy material is CC-BY 4.0, so the page credits it and states that it was adapted.

- **Credits in the footer only.** The per-stage credit lines were removed at the user's request because they repeated
  the footer. The footer also notes that the "friends, romans" sentence and its errors come from the Galaxy slides.
- **Footer** with full citations:
  - Simon Gladman, *An Introduction to Genome Assembly* (Galaxy Training Materials).
    https://training.galaxyproject.org/training-material/topics/assembly/tutorials/general-introduction/tutorial.html
  - Simon Gladman, Helena Rasche, Saskia Hiltemann, *De Bruijn Graph Assembly* (Galaxy Training Materials).
    https://training.galaxyproject.org/training-material/topics/assembly/tutorials/debruijn-graph-assembly/tutorial.html
  - Hiltemann, Rasche et al. (2023) Galaxy Training: A powerful framework for teaching! *PLOS Computational Biology*.
    doi:10.1371/journal.pcbi.1010752
  - Batut et al. (2018) Community-driven data analysis training for biology. *Cell Systems*.
    doi:10.1016/j.cels.2018.05.012
  - "Content adapted from the Galaxy Training Network, licensed CC-BY 4.0. Changes: rebuilt as an interactive
    drag-and-drop activity."

## Constraints

- **One file:** `assembly-game.html` in the project folder, with everything inline and no network requests (the links
  to Galaxy are ordinary links).
- **Easy to edit (user's request):** the top of the script has two blocks.
  - A **settings** block: the passage, coverage (`copies`), read length range, seed and number of errors.
  - A **stages** list, with one plain block per stage: progress-bar label, title, text, activity type
    (`passage`, `sequencing`, `olc` or `none`), its data, and a credit line.

  Adding, removing or reordering a stage means editing that list and nothing else. An `olc` stage holds a list of
  puzzles, so one stage can contain several boards.
- **All student-facing text lives in one plain-HTML "TEXT" block** at the start of `<body>` (user's request, for a
  human editing pass). This covers stage text, puzzle intros, hints, success and error messages, board labels, the
  comparisons text, key points and the footer. Each piece has a `data-key` that the stages list refers to. Words in
  `{curly brackets}` are filled in automatically.
- **Removed at the user's request:** the footer sentence saying the puzzles can't be played with a screen reader
  alone. Keyboard placement itself is unchanged.
- **Code style** (user's global rules, carried over to JS): linear top to bottom, short lowercase comments directly
  above each step, few small named functions, descriptive names joined with `_`. One drag-and-drop board function is
  reused by stages 3, 4 and 5, not copied three times. No classes or framework layers.
- **Keyboard placement** (user's decision): every read can be placed without a mouse, using the shared board function
  in stages 3–5.
  - Tab moves between reads (tray and board) and the buttons.
  - Enter or Space picks up the focused read, which is then shown lifted.
  - The arrow keys move it: left/right one letter column, up/down one row. A read picked up from the tray starts in
    the first free row at the left of the board.
  - Enter or Space drops it. The same snapping, collision and colouring rules apply as for a mouse drop.
  - Escape cancels and puts the read back where it was. Delete or Backspace sends a placed read back to the tray.
  - A visible focus outline is always shown.
  - A one-line key hint sits beside the board ("Keyboard: Tab to a read, Enter to pick up, arrows to move, Enter to
    drop").
  - Check results and success messages go in a polite live region, so screen readers read them out.
  - Full screen-reader play of the puzzle itself is out of scope, and the footer says so in one line.
  - The stage 2 animation respects reduced-motion settings.
- **Browsers:** current Chrome, Edge, Firefox and Safari.
- **Text tone:** plain, brief, second person. At most two sentences of instruction per stage.

## Left to the builder

- Colours, fonts and exact spacing. Keep the look of the prototype (warm off-white, purple accent, monospace reads).
- The exact wording of instructions, hints, success lines and the human-genome comparison, within the limits above.
- The exact cut points of the stage 3 and stage 4 reads, within the rules above.
- The style of the stage 2 animation.

## De Bruijn stage: built as an exploratory prototype (stage 7)

The user asked for it to be built as they described it so they can experiment, with:
- the same speech, cut into **its own reads of 8–10 letters** (settings `dbg_copies` = 6, `dbg_read_min`/`dbg_read_max`,
  `dbg_errors`, `dbg_seed`, `dbg_k`);
- a k slider and number box (k from 2 to the longest read).

Built: k-mer nodes sized by count, arrows for k−1 overlaps, a force layout seeded in reading order, a "hide k-mers
seen only once" checkbox, hovering to highlight a k-mer in the speech, a status line (k-mers / pieces / forks plus one
sentence), drag/zoom/pan and Re-centre. D3 v4.8.0 is pasted in at the end of the file, copied from the local R package
`trackViewer`.

**Known behaviour:**
- With these reads the graph is one tangled piece up to k = 6 and breaks into pieces from k = 7. No k gives a clean
  path.
- A simulation during the build showed a clean graph needs a k of at least 15, because of the " honourable m" repeat,
  and roughly 12× coverage with 30–50-letter reads to reach it.
- Whether to chase that is the user's call after experimenting.

## Earlier outline for the De Bruijn stage (superseded by the prototype above)

Agreed so far, kept here for the next round:

- **Look:** an interactive graph with a word-cloud feel, below or after stage 5, built from the *stage 5 reads*.
- **Nodes:** each distinct k-mer is a node, sized by how often it occurs. Arrows join k-mers that overlap by k − 1
  letters. This is how the Galaxy De Bruijn slides draw it too.
- **k control:** a slider and a number box. Small k gives forks and loops from repeats; large k breaks the graph into
  pieces; around k = 15–17, 4× coverage gives one clean piece. The builder-check simulation showed 2× could not do
  this, which is why stage 5 uses 4×. The longest repeat is " honourable m".
- **Extras:**
  - a "hide k-mers seen only once" checkbox, which removes errors (Galaxy's coverage cut-off);
  - hovering a node highlights its occurrences in the passage;
  - a status line showing the number of k-mers, pieces and forks, plus one plain sentence on what that means;
  - drag, zoom and pan.
- **Before building:** revisit whether punctuation should be stripped for k-mer labels, and run the brainstorm again
  for this stage.

## Next: judging an assembly (N50 and friends), planned stage after the explorer

The Galaxy assembly lecture moves next from building contigs to judging how good an assembly is. Plan a stage (or
two) that uses the contigs the explorer (stage 11) already produces, so students see the numbers change as they move
k and coverage:

- **Basic counts**: number of contigs, total length, longest contig. Fewer, longer contigs are better, but only if
  they are right.
- **N50**: line the contigs up longest first and add their lengths until you pass half the total; the contig that
  crosses the halfway mark gives the N50. Show it as a bar of contigs with a halfway marker, so the definition is seen
  rather than read. **L50**: how many contigs it took to get there.
- **NG50**: the same, but against half the *genome* length (known here: the speech), so a fragmented assembly that
  is missing pieces cannot look good. A small extra, only if it stays clear.
- **Correctness, not just length**: a long contig built through a repeat can be wrong (misassembly). Compare each
  contig with the speech (we know the true genome) and mark contigs that do not occur in it; tie back to stage 10.
- **Scaffolding (optional, later)**: paired reads that span a gap tell the order and rough distance of two contigs;
  the gap is filled with Ns. Links back to the coverage-gap puzzle ("we can't tell how far apart they are").
- Tools named for context only: QUAST computes these numbers for real assemblies (Galaxy tutorial).

Interaction ideas (to design with the user): drag contigs into longest-first order to find the N50 by hand, then a
button shows the computer's answer; sliders for k and coverage beside a live N50 readout. Keep the TEXT short and the
lesson self-standing, as in the other stages.

## References

- Approved drag prototype: `mockups/olc-drag-v2.html`
- Early flow mockup (superseded): `mockups/page-flow.html`
- Galaxy Training Network assembly tutorials and slides (links above)

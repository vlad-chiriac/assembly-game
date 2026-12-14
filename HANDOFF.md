# Handoff: the just-dna branch (2026-12-10)

Branch `just-dna`, made from `revision` at `12c25db`. Not pushed or merged. The whole game now uses DNA: the
Shakespeare passage, its sequencing slideshow and the Macbeth fork graph are gone.

## Stage order (18 stages)

| # | Stage | Notes |
|---|---|---|
| 1 | Illumina | the Illumina slideshow, unchanged |
| 2 | Genome | new: "A small viral genome", phiX174 and the stretch as a FASTA record |
| 3 | Paired reads | now before the OLC stages, so its texts no longer mention Shakespeare |
| 4 | Phred scores | |
| 5 | Trimming | |
| 6 | Coverage | new, small: 5 of the old sequencing slides, ending "every base is in 4 reads, so 4× coverage"; opens the OLC block (was the end of the reads block) |
| 7 | OLC | 12-base reads overlapping 6-7 bases, with a tip to look for 5 or more matching bases |
| 8 | Coverage & errors | gap puzzle: 10-base reads, a 4-base gap (DNA has no spaces to leave out) |
| 9 | Whole stretch | the whole-passage board on the phiX stretch |
| 10 | Active recall | OLC questions, now about bases |
| 11 | K-mers | opens at k = 25 (one straight chain), with a 5 button |
| 12 | DNA k-mers | moved up from later; k 4 and 5 on 26 bases, to show chance repeats |
| 13 | Repeats | a made-up 24-base line with GATC twice; k 4 / 5 / 6; ends with "beat the assembler": your own line |
| 14 | Build a graph | k = 5 on purpose, so the graph forks; reads 8-12 bases |
| 15 | De Bruijn graph | opens at k = 25, 6× coverage, reads 40-60 bases |
| 16 | Active recall | De Bruijn questions |
| 17 | Assembly report | N50 on the DNA k-mers line, unchanged |
| 18 | Active recall | practice questions: every block in order, 10 questions |

## Decisions

- The genome is phiX174 (NCBI NC_001422.1) bases 3381-3530, 150 bases. Its longest repeat is AAAGAGATTGC, 11
  bases, twice. phiX has no repeat longer than 12 bases anywhere, so at k = 25 every phiX graph is a single line.
- 500 bases (3381-3880) was tried and dropped: at 15× the De Bruijn stage had about 500 boxes and blocked the page
  for 2.5 s of a 36 s run (hitches up to 0.36 s; none at 150 bases), its default seed ended on 2 contigs, and the
  whole-stretch board had 89 reads. 150 bases makes the same points.
- The repeats stage (13) no longer uses phiX: k = 11 made boxes too long to read. Its line is made up,
  GATCACTGAGGATCGTACATGCCA, shaped like "to be or not to be, that is the question": it starts with GATC and has it
  again later, and no other 4-mer repeats (no 5-mer at all). At k = 4 the graph is one loop and one straight tail,
  giving two contigs (ATCACTGAGGATC, ATCGTACATGCCA); at k = 5 or 6 it is one contig. Its texts fill the repeat and the k's in from `repeats_line` and
  `repeats_ks`.
- phiX is not the practical's data: it is the control virus Illumina adds to every run, and the page offers no
  download.
- The build-a-graph stage keeps k = 5. At k = 25 nothing forks, and the stage is about choosing at forks. Its line
  is phiX bases 60-105 of the stretch: no 5-mer repeats (so the best-supported walk can spell it) but a few 4-mers
  do (so the graph forks). The repeats line could not be used there: its 11-base repeat means a k-mer appears twice.
- De Bruijn stage at k = 25: tested over 30 random read sets. At 6× it gives one contig in 6/30, at 10× 21/30, at
  15× 28/30; at k = 11 it never does (the repeat). So the challenge ("find a k and a coverage that give one contig")
  is solved by raising coverage, and k below 12 fails.
- The DNA k-mers stage and the report stage still use k 4 and 5 on a 26-base line: their point is that short k-mers
  repeat by chance in DNA.
- Credits: the Julius Caesar line is replaced by a link to the phiX record.
- New student text was marked `[stand-in]` until the writing pass of 2026-12-12, which rewrote every such text in the
  teacher's style (`docs/2026-12-08-review/style-examples.md`) and removed all the tags.
- Phred stage in the Trimming stage's layout: a two-line intro, then four cards, one idea each: what a score means
  (the Q10-Q40 table), the weakest base (Read 2 with numbers, and the question), scores as characters (Read 2 as the
  file stores it), and the whole Q0-Q41 table, all shown from the start. The two records no longer share a selection;
  a base picked in 4.3 (and its character in 4.4) is yellow with a black edge, so it isn't taken for 4.2's green
  right answer. Dropped: the accuracy column, the FASTQ-lines paragraph (the paired
  stage covers it) and the record labels.
- Every success text (one starting with ✔) sits on the green card, in every stage.
- Each activity in a stage sits on its own card (`.step-card`), and `build_stage` numbers the cards' headings after
  the stage: 3.1-3.2 (slides, board), 4.1-4.4, 5.1-5.3, 8.1-8.3 (the three boards), 11.1-11.2 (chop, graph),
  12.1-12.2 (graph, both strands), 17.1-17.2 (read the report, force a join). Stages with one activity have no cards.
  A card's read-aloud button reads its heading and the text under it.
- Report stage (17.1): the graph panels stand still. A k with repeats (k = 4) is a tangle like stage 15's: stage 15's
  physics settle it out of sight from a seeded scatter, then it is frozen. A k that gives one contig (k = 5) is a
  snake of rows in reading order. The contigs and the QUAST table sit on the same two columns as the panels.
- Report stage: no N50 clicking game. The table shows every number, N50 included, and a ? beside each statistic opens
  a tutorial card (over the graph panels) explaining it (`n50-help-*`, named after the row keys). 17.2 Force a join is
  offered as soon as the chosen k has a repeat, and the evidence question follows the join straight away.
- FASTA headers (stage 2's genome, stage 12's line) sit inside the sequence block, as the first line.
- Stage 3's slideshow card has its own class (`read-slides`): no fixed panel height (that is for stage 1's flow-cell diagrams), so the panel is as tall as the read records, which start at the top. 3.2 shows from the start, not only after 3.1's last slide. On the board the selected read carries a ↶ button just right of it (drawn above other reads) that reverse-complements it (same as R and the select + button).
- Slideshow layout (2026-12-12). Stage 1's card is never taller than the window (`max-height: 100svh - 24px`): the
  panel gives up height first (down to 9.5rem) and the flow-cell camera refits, so text, picture, caption, legend and
  read rows are in view together. Text stays above the picture. A side-by-side layout (text column beside the
  picture, as in scrollytelling) was built and measured, and it made every picture smaller: the page column is at
  most 920px, so the picture column was only 520-580px wide, and stage 1's pictures are wide (drawn widths 1.3-1.5x
  bigger stacked, at 1280x600 to 1920x1080). Stage 3's slideshow was side by side on wide windows for a while (its
  last slide then fitted a 720px-tall window: 617px against 732px stacked); the teacher did not like it, so it is
  stacked again (2026-12-12). Sources: Pudding's
  responsive and sticky scrollytelling notes, the scrollama README, and the data.europa.eu guide on scaling charts.
- The cluster slide keeps 40 screen pixels over the strands for its name (`flow.name_room`), from the start, so the
  camera does not move when the name comes in.
- The seed box is gone: one fixed seed (`const seed = 42`) drives everything random, so every student gets the same
  reads.
- Files are saved with LF line endings (`.gitattributes` stores bytes as they are). Commit 34ca994 went in with CRLF
  by mistake (Python text mode on Windows); the next commit puts LF back.
- Trimming chart (5.3): no read-count row under the x axis (its 40s read like Q40s); the y axis is labelled Q0-Q40.
- Research-based changes (2026-12-12). The research is in `~/.claude/knowledge/` (pedagogy, layout, naming).
  - **Matching tints.** A label and the term it names in the slide text share a highlighter tint: pale Okabe-Ito sky
    blue, yellow, reddish purple and bluish green (`--link-0` to `--link-3`), in the order the text names its terms
    (`link_tint` in `make_slides`). The label's point takes the tint too (`--fill`). Linking text and picture raised
    engagement and recall in Zhi et al. 2019.
  - **Labels beside strands face outwards.** On the side away from the middle of the strands (`box_outward`), so on
    the copy slide "copy" stands left of the copy and "washed away" right of our strand.
  - **Warm-ups.** The OLC, De Bruijn and report blocks open with three questions on the block before (stage field
    `warm_up`, run by `show_recall`), for spaced retrieval. Since 2026-12-12 they have their own questions
    (`warm-reads-`, `warm-olc-`, `warm-dbg-`): the same ideas asked a new way. They used to re-ask the recall
    stage's questions one stage after it. The reads warm-up sits on stage 7 (OLC), not 6, so it isn't asked straight
    after trimming.
  - **Fading said out loud.** The coverage boards say most reads are placed for you; the whole stretch says nothing
    is. The first OLC board's demo is the worked example.
  - **Parts you will meet.** A short list above the Illumina slideshow names its parts before it starts
    (pre-training).
  - **Node rule.** The k-mer graph text states the convention: a k-mer is always a box, an overlap of k − 1 bases an
    arrow; some textbooks draw it the other way round.
  - **Stages button.** It shows where you are ("7 of 18") under its name: NN/g found hidden menus are found far less
    often on desktop.
  - **Text width.** Stage text, key points, warm-ups and board text stay under 75 characters a line. Slideshow text
    keeps the card's width, so the picture still fits a short screen.
  - **Easier reading.** Letter spacing .12em (was .05em).
  - **Name.** "From Reads to Genome", subtitled "An interactive guide to short-read genome assembly, using the DNA of
    a small virus".
  - **Evaluation kit.** `docs/2026-12-12-evaluation/concept-test.md`: an 8-item before/after concept test and a
    think-aloud guide.
  - Already in line with the research, so unchanged: the prediction questions are optional and the answer always
    follows on Play; processes are animated and structures are still pictures.
- Labels, caption and box motion (2026-12-12, second round).
  - **Labels say more where it helps.** Each label names its term in bold, then, where the picture alone does not
    show it, what the thing is or does ("copy: complementary to our strand", "oligo, now acting as a primer"). Bare
    terms stay where the slide's one sentence already defines them (insert, our strand, name, third line). A 2021
    eye-tracking study (Frontiers in Psychology 12:736922) found larger, explanatory labels helped retention. "Our
    strand: washed away" says "no longer needed", not "to bind elsewhere": the template is washed out of the flow
    cell; it is the *other* strand of the fragment that seeds its own cluster (denature slide).
  - **Caption** (`.slide-now`): moved from above the legend to the top of the picture, right under the buttons, where
    the eye is when Play is pressed; light words on a dark bar, in the main text size.
  - **Slide 8 oligos.** One label, just "oligo", with a line to the oligo our strand lands on and the three lawn
    oligos to its left (`oligos_near`, side `over`: only above them, lines fanning down from its bottom edge). What
    each line crosses counts against a place (`box_lines` in `best_spot`), so the lines keep off the strand. The lawn is now drawn one
    path per surface strand (`.flow-oligo`) so boxes can find them; each strand run path has a class for its part
    (`.strand-capture`, `.strand-insert`, ...).
  - **Slide 9 oligo label** points at the oligo (the first run of the surface strand), not the whole strand, so it no
    longer climbs with the polymerase.
  - **Box motion.** A box on a moving target looks for a better place every `box_moving_ms` (it used to wait until
    the target stopped), glides `box_glide_ms` from wherever it was drawn (a glide started during another no longer
    jumps), and shows a straight line, not a point, on the way. A target that jumps (`box_jump`) is followed by a
    glide too. `piece_of` points a box at a short piece of a line, so on the swinging strand the dot stays on the
    strand (a slanted line's own rectangle is mostly empty).
  - **Flow camera** opens with the glass and its name in view (`flow.band`), whatever the panel's shape.
  - The stacked card still fits 1280×600 and up (panel floor now 9.5rem). On a 390px phone the detail slides were
    already taller than the screen; they still are.
- Flow and text review (2026-12-12, third round). A read-through in stage order, as an educator, with Bloom's levels.
  - **Terms before use.** The slideshow's last slide no longer says "reverse-complement" (3.1 builds that term up);
    denature no longer mentions a cluster before slide 10 defines it; the tip slide doesn't name an unnamed strand.
  - **One name.** Once slide 8 names oligos, the bend, copy and pick slides and the bend caption say oligo, not
    surface strand (code comments still say surface strand).
  - **Accuracy.** 3.1's complement slide: Read 2 has the partner of each base in Read 1 only where the two reads
    cover the same bases.
  - **Purpose up front.** The intro ties the genome sizes to why we assemble; the genome stage says the stretch is
    what the assembly stages rebuild.
  - **Coverage opens the assembly block.** Stage 6 moved from the reads block to the OLC block (its number is the
    same); the coverage-and-errors stage refers back to it.
  - **Final recall** covers every block in order (a coverage question added) and ends with two that weigh evidence:
    pick a k from read and repeat lengths; judge two assemblies by total length, not N50. Key points add coverage.
  - **Create.** The repeats stage ends with "beat the assembler": students write a 12-30 base line (`own_line_min`,
    `own_line_max`, stage field `own_line`) and the stage says whether k breaks it. Nothing is saved or downloaded.
  - **Prediction prompt** above the trim chart's Trim all button. The slideshow keeps its three predictions (copy,
    reverse, complement); a fourth was not added, as the teacher took the Read 1 one out.
  - Smaller: k-mers text tidied ("Switch to k = 5"), the De Bruijn stage is "De Bruijn graph" in the menu (two
    stages were "Whole stretch"), plainer success lines, unused `pair-capture` text removed.
- Fourth round (2026-12-14), from the teacher's notes.
  - **3.1 (FASTQ)** shows the bases first, then the name ("Sequence name"), quality and plus line, one per Play.
    The records are laid out exactly as on the next slides; each line has a tinted label just past the read's end
    pointing back at it ("Quality score" for the scores), in the same tint as its word in the slide text.
  - **Stage buttons** sit above the stage too ("‹ Previous stage", "Next stage ›").
  - **3.3** is rebuilt: a longer insert (`pair_gap` unread bases) drawn base by base with `letter_grid`, and a
    question on what the pair tells us about the bases between the reads.
  - **Prototype checks at game standard.** 7.3 "Which join can you defend?" and 7.4 "Two reads fit" use phiX reads
    in a letter grid (green where bases agree, red where they clash); the tie uses phiX's 11-base repeat and a
    longer read settles it. 16.3 "Two reports" is computed from the stretch at `compare_k` with the report stage's
    `contigs_of`, `force_join` and `report`. The "Read detective" prototype is not in the game (3.2 covers it).
  - **Stage 2 is an overview** ("One genome, start to finish"): the FASTA record, then one line per block with its
    stage numbers, built from `stages` (texts `plan-<block>`). It names the QC session, Unicycler/SPAdes and QUAST.
  - **Coverage is stage 6, the end of the reads block** (after trimming, before OLC). It is about the reads a run
    gives, not about OLC, and it hands its reads straight to the first OLC board. Five slides on the shared
    `letter_grid`: one copy of the 30-base olc stretch, cut (1×), its reads shuffled, `cover_copies` copies cut in
    different places with a coverage row (2×), then a copy 2 read crossing a copy 1 cut, its matching bases green.
    `make_cover_reads` cuts the copies (`cover_read_min`/`max`, every cut crossed by `join_overlap` bases), and
    `olc_puzzle` uses those same reads, so stage 7's DNA board says "These are the 6 reads from the two copies in
    the Coverage stage". The old whole-genome slides (`seq-slide-*`, the crossing question) are gone.
  - Stage 8 is "Gaps & errors" in the menu ("Gaps and errors" as its title), so it doesn't read as a second
    Coverage stage.

## Checks done

- All 17 stages build with no console warnings or errors; no `{placeholder}` left unfilled.
- OLC puzzles 7-9 solve with the right success texts.
- Build stage: 8 rebuilds, no fallback warning.

## Open

- A teacher read-through of the texts the 2026-12-12 writing pass rewrote (they are no longer tagged).
- Timing: the stage count is the same as before; a test run will show whether DNA boards are slower than English.
- The single-coverage puzzle (stage 8) can deal two identical reads (it did before too).

## Next: slideshow words next to the change (2026-12-10)

The problem: in both slideshows (stage 1, the Illumina slideshow, and 3.1) the slide text sits above the buttons and
the picture, so the words are a button row and a picture away from what just changed, and nothing joins them.

What the research says: words placed next to the part of the picture they describe (Mayer's spatial contiguity
principle) is one of the best-supported results (median d about 1.1). Words arriving with the change (temporal
contiguity) and cues that show where to look (signaling: lighting the change up, dimming the rest, arrows) help less
(d about 0.38, r about 0.17), but more for animations and for learners new to the topic.

Mocked on 3.1's slides 1 and 2 (pictures next to this file, `slideshow-mockup-A-as-now.png` to `-F-label-in-pointy-box.png`):
- A, as now: text above, buttons, picture.
- B, label at the change: buttons on top; what changed turns the "look" colour and the rest fades; a few words sit
  right beside it (3.1's 12-base reads leave 7 empty columns on the right of each row for them); one small line of the
  rest under the picture. Slide 2 marks the 1 / 2 in the two read names.
- C, pointer card: the whole slide text in a card whose arrow points at the change, like the tutorial cards
  (`explain`). Clear, but with today's long texts it covers half the picture.
- D, numbered markers on the picture with the same numbers on short points under it (not chosen).
- E, side notes: a notes column beside the picture, each note level with the row it describes, joined by a dashed
  line; the picture gets narrower, and on a phone the notes drop under each row.
- F, B with pointy boxes: B's lit change, faded rest and short words, but each label sits in a small box whose point
  touches the change (C's card, a few words long). Decided by the teacher: the boxes are drawn on top of the panel and
  may cover things that don't matter to that box (on slide 2 the faded bases) or run past the panel's edge; they must
  never cover the change itself. Recommended: B/F's look built on `explain`'s anchoring (each slide names its target
  element and label; the box sits beside or under the target with its point at it), plus one short line under the
  picture.

The teacher likes B, C and E and has not picked one yet. Decided: every slideshow uses the same design and code
(`make_slides`), and the Illumina slideshow may change to fit. Costs to weigh: stage 1's diagrams fill the panel, so
B's labels would sit on the drawing and E's column would squeeze the flow cell (mock one flow-cell slide first); B and
E need each slide's text cut to a few words; C keeps the text but covers the picture.

Update 2026-12-11: the teacher chose F (pointy boxes drawn over the panel) for every slideshow, and boxes that point
at a change before it plays, then follow it. A throwaway test (not in the repo; scratchpad `spike/assembly-game-spike.html`)
has boxes on every slide and look → watch → explain steps on three (extend, Read 1, stage 3's reverse); the teacher
found the box code fine, "a bit jank", the words poor, and some targets wrong. In `docs/2026-12-11-slideshow-boxes/`:
`pedagogy.md` (research, and five pushbacks: steps only at event boundaries, the box holds still while its point
follows, words only when paused, three predictions in all, boxes and slide text never repeat; not yet answered),
`step-map.md` (every slide's steps and targets), `prose-brief.md` and `sol-box-prose.md` (Sol 6.2 medium's box words
for every slide, with science sources and target notes). Also found: on this genome stage 6's overlap slide
(`seq-slide-7`) marks no overlap (`mark_overlap` finds no pair).

Later on 2026-12-11 the boxes went into the real game (`just-dna`). The teacher found Sol's words "very AI-like", so
the box words (`box-*` keys, all `[stand-in]`) are reworded from the Galaxy Training pages *Illumina MiSeq sequencing*
and *Quality Control* (CC-BY 4.0, credited in the footer, not in the boxes); Illumina's documents and OpenStax were
used only for facts. `pointy_box` and its pickers sit just before `make_slides`; each slide carries `boxes` (still) or
`steps` (look, Play in the box, watch, explain). Steps: extend (2), copy (prediction), r1 (pauses at the phasing
cycle, then the quality and Read 2 boxes), turn (2), stage 3's reverse and complement (predictions) and assembled
(2). The Read 1 note and the strands and phasing cards are gone; their words are boxes now. The stage 6 overlap box
falls back to a read in copy 2 while `mark_overlap` finds nothing.

Then the box words were redone again, each from a named source sentence (GTN, NHGRI glossary, Illumina's NGS intro,
indexing guide, FASTQ page and Q-score note); `docs/2026-12-11-slideshow-boxes/box-sources.md` maps each box to its
source. The Illumina slides now mention the Index Read, say which strands stay by the surface strand holding them, and
say that a pair only overlaps when the insert is shorter than both reads together. Placement: a box is moved every
frame with its target (no CSS transition; `animate_progress` calls `move_boxes` right after it draws, so there is no
frame of lag) and sits where it covers least (`best_spot`: each side, slid along it and stood off up to 130px with a
stalk; things near the target weigh 4×, backdrops nothing). It looks again once the target settles and every second
while it is still, moving only for a clearly better place. Checked headless in Edge (scratchpad `boxtest`): across
all 37 boxes, the share of a box over things at its target fell from 13% to 0% on average (worst 3%).

After playtesting, the teacher found boxes with sentences too heavy, so most boxes are now short labels. The sourced
sentences moved into the slide texts above the panel, each in a `<span data-say="x">` with its key term in bold. A
label is a `label-x` key (the exact bold term, no `[stand-in]`) and links to the span with the same `x`, whose bold term is
underlined. (Hovering either one used to tint both; on 2026-12-12 that became a matching highlighter tint, see below.) The six prediction questions stay as full boxes (`box-*` keys). The
slide texts are longer for it (Read 1 most), which pushes the panel down a little.

Box review (2026-12-12). Bugs fixed: the overview labels never showed (the box loop used `d3.timer`, but d3 loads after
the main script; it is a requestAnimationFrame loop now), and every label was drawn 14px lower than placed and in grey,
because the box kind `label` matched the page's `.label` heading class (now `term`). Placement: every box stands off
its target (first gap 26px), and its line ends in a dot;
`best_spot` also tries places away from the target, anywhere in the panel, joined by a line; side `beside` keeps a box
across a target's thin way (left or right of a standing strand), never off its ends (slides 8 and 9); later boxes keep
clear of earlier ones; a box fades with its target; pickers keep their pick while it stays in sight. Content: no
labels on the first three slides, on slides 5 to 7 (the legend names those parts) or on the detail slides index and
tip; slide 9's second label says "washed away" (Illumina's wording: the original strand is washed off the flow cell,
it does not bind again).

Pedagogical box review (2026-12-12). A label stays only where it names a part the learner could not otherwise find
in the picture, and points at exactly that part (signalling; labels help retention). Dropped, with their `data-say`
spans unwrapped: labels repeating a row heading (Read 1/Read 2 on slides 12-13 and the first FASTQ slide, Read 2 on
the sliding step, whole insert, each copy) or the legend (forward/reverse strand), labels naming a process rather than
a part (base calling, same place, copied again, Index Read, the cut/kept and turn labels), and labels pointing at one
thing for a whole (single read, genome, reads, 1× coverage). Kept: insert, our strand, oligo, copy, washed away,
bridge, phasing, quality score, name, mate number, third line, both overlaps, and the prediction questions. Play is
no longer in a box: it sits in the button row and starts each step of a step slide. The step tinting of sentences is
gone (and later the hover link too); in its place a caption just above the legend (`.slide-now`, the
`now-*` keys) says what the picture is doing during each step or motion, in time with it (temporal contiguity). It
is empty before Play, keeps two lines so nothing moves, and shows every caption at once without motion. The cluster
on slide 10 is named in the picture, a bracket over its strands with "Cluster" above, drawn like the adapter's
(`scene.name` in `flow_slide`), not by a pointy box. Read 1's phasing step now starts at the first cycle where the
lagging light shows a different colour (the same base twice looked the same) and once that cycle's glow shows.

# Handoff: the revision branch (2026-12-09)

**Status:** built and checked on branch `revision` (from `restructure`); never push or merge. Design:
`docs/superpowers/specs/2026-12-09-revision-design.md`.

## Next round: length, students, and freedom to rethink

- **Reconsider the length and cut it down later.** Everything was built long on purpose: the full standard first,
  trimmed to the session time afterwards. The game is now long. The Illumina slideshow alone has 16 slides (21 with
  More detail), and Real DNA has six stages. Decide what to cut once the game has been timed.
- **Test it on students before cutting.** Watch where they slow down, skip text or get lost; the game is for
  understanding, not assessment. Time each stage and note which animations they replay. Let that decide the cuts.
- **The animations, slide numbers and slide order may be rethought.** Nothing in the slideshows is fixed. Slides can
  be merged, split, reordered or dropped, and animations redone, if that teaches better or stops the page jumping
  (see the jump audit below). The stage numbers in this file and TODO.md would need updating to match.

## Jump audit: what makes the page move (2026-12-09)

Why: a page that jumps is disorienting. Not fixed yet; fix the quick wins first.

Read-only audit at commit 1d46a7c; line numbers are from that version.

### 1. Worst jump sources, ranked

1. **Slideshow Continue moves sideways (stages 1, 3, 13).** `make_slides` `draw()`, lines 6183–6199 and 6231. Play takes Continue's place; after it plays, Replay sits there and Continue appears to its right. On still slides Continue is back in the first place. Labels change width ("Zoom in", "Continue ▶", "Start again", "Assemble the reads ▶"), and Replay shows only on the last slide (6184).
2. **Slideshow button row moves up and down.**
   - The text box reserves 48px (`.slide-text`, 351), or 3 lines in strand slides (163). Texts run 39–445 characters: 2–5 lines on a desktop, up to about 10 on a phone.
   - `.slide-below:empty { display:none }` (142): Illumina slides r1, phasing, turn and r2 add read rows under the panel (`read_slide`, 6971), and the finale takes them away again.
   - Stage 3's panel has only `min-height: 120px` (352). It holds one copy, then all copies, a pile, or the crossing question, and `cut()`/`to_pile()` change its height mid-animation.
3. **Rows re-centre in the fixed panel (stage 13).** `justify-content: safe center` (156). Each `files_slide` (7283) adds a FASTQ line, so rows already read slide up half a line per Continue. In stage 1, the legend shows on some prep slides only (7249), which shrinks the picture.
4. **Overlap boards (4, 5, 6, 13).** The tray sits above the board. `start_drag` moves the tile to `body` (2497) and `render()` moves tiles between tray and board (2598). When a tray row empties, the message and board jump up under the read being dragged. The message between them (2385) reserves 22px but holds 1–3 lines. Stage 6's timeout card is inserted above the board (2731).
5. **Phred (14).** Clicking a base in the characters record fills two messages above it (7395–7401, `pick` 7412), so that record moves down under the pointer.
6. **Stages 9 and 16: `.more` appears at the top** (4814/4816, revealed 4989/4996) during a tutorial card. The whole stage drops by a paragraph plus the k row.
7. **Pools and read boxes grow above the next button and the graph.** `.kpile` has only `max-height` (382); `.reads-box`/`.dbg-reads` likewise (377–379). This affects stages 8 (plus a message, 3947), 9, 10 (4205), 11 and 16. In the fork graph the pool height also changes with k.
8. **Stage 11.** The legend above the graph appears at the end of the build (5390) and hides on clear (5468). The message card toggles via `.tint-card:empty` (139).
9. **Stage 16 strand step.** `show_reads(true)` (4726, 4802) adds 4 rows above the buttons; the clicked button drops away.
10. **Recall (7, 12, 18).** Explanations open inside the answer buttons (`.answer i`, 326–328), pushing Continue down.
11. **Trimming (15).** Unhiding the "after" figure (7587) halves the width and height of the "before" chart (`.trim-charts figure`, 177).
12. **Assembly report (17).** Join redraws a shorter contig list (`draw`, 7651), moving Join up under the pointer. The note, evidence and check rows come and go.
13. **Global.**
    - No `scrollbar-gutter`: the scrollbar appears when a stage outgrows the window, and the centred page shifts sideways.
    - Hovering the progress bar can wrap the open block (119–120, `open_stages` 5994). The bar gains a row and the stage drops.
    - `make_force_graph` resets the height on every rebuild (3492), so a graph the student dragged taller snaps back.
14. **Scrolls.** The coverage stage scrolls to the next puzzle as soon as one is solved (7801), before the success text can be read. Paired `on_finish` jumps there instantly (7365). The rest is fine: `show_on_screen` scrolls only when its target is off screen, and every `focus()` uses `preventScroll`.

Fonts and fills are fine: bold appears only in monospace, and coloured borders replace transparent ones of the same width.

### 2. General fixes

- **Reserve space; don't insert.** Use a class like `.reserve { visibility: hidden }`, not `hidden`. Line 471 (`[hidden] { display:none !important }`) makes `hidden` collapse the space.
- **Fixed slots in the slideshow row:** `Back | Play/Replay | Continue | … | count`. The Play slot is always there (invisible on still slides). Continue stays put, disabled until played. Give both a `min-width` for the longest label, and give the count `margin-left: auto`.
- **Measure once, then lock.** In `make_slides`, render each slide's text and `below` once, take the tallest and set it as `min-height`. Do the same for stage 3's panel. Drop `.slide-below:empty`.
- **Top-align growing content** (`flex-start`), or render all FASTQ lines at once with the ones not yet shown invisible.
- **Messages:** `min-height: 2lh`–3lh when above something clickable, or move them below it or into an overlay (as `.graph-msg` does).
- **Trays and pools:** lock the first rendered size (`el.style.minHeight = el.offsetHeight + "px"`). For `.kpile`, use `height`, not `max-height`.
- **Page:** `html { scrollbar-gutter: stable; }`. Make the progress bar's open block float over the page (absolute).
- **Scrolling:** no auto-scroll on solve; offer a "Next puzzle ▼" button instead.
- **`overflow-anchor`** is already on by default (not in Safari) and only helps when content changes above the visible part of the page. It won't stop these shifts on screen, so reserve space.
- **To catch shifts while testing:** turn on DevTools → Rendering → Layout Shift Regions, or log a `PerformanceObserver` for `"layout-shift"`.

### 3. Quick wins vs bigger changes

**Quick (CSS or a few lines):**
- scrollbar gutter
- fixed slideshow button slots
- `min-height` on the strand slide text and on `.slide-below`
- `flex-start` in strand panels
- message `min-height` (Phred, boards)
- `.kpile` height
- the "after" trimming chart and the stage 11 legend reserved with visibility
- no auto-scroll on solve
- a locked tray height
- keeping the user's graph height

**Bigger:**
- measuring the tallest slide in `make_slides`
- a fixed stage 3 panel with the cut and pile animations kept inside it
- a placeholder in the tray while dragging
- moving the `.more` reveal in stages 9 and 16 below the graph (or showing the k row from the start, disabled)
- recall explanations in a fixed message area
- stage 16 rows all rendered at the start
- reserved heights for the stage 10/11 read boxes and the stage 17 contig list
- a progress bar that opens as a popover

## What changed (one commit each)

- `957b102` the "use your own text" feature removed.
- `3dabe2b` shared phiX data: the Illumina slideshow's and paired stage's fragment (`fragment_at`, `fragment_length`, `read_length`), the DNA
  k-mer line (bases 29-54) and `dna_ks` [4, 5]; texts take `{overlap}`, `{repeat}` and the lengths as placeholders.
- `d68edfa` board flags: `hide_sentence`, `preplace` (reads over the puzzle's `focus` columns left in the tray),
  `one_at_a_time` (stage 5), `ask_weakest` (DNA overlaps), the paired board starts with A R1 placed.
- `ee6fed5` Illumina slideshow (since cut further, see below): a core route of 16 slides; More detail shows index, tip, bend, copy and split (21 slides;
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
  (Q0-Q41, no outlines; only a clicked base's score is lit). A base's highlight runs down over its + line and score (CSS `::after`), and
  clicking the score picks the base.
- Trimming: draggable scissors (`add_scissors`, also arrow keys) grey out and strike through the bases after them; a
  Trim button checks the cut (adapter start; fastp's rule, with the Q18 dip mid-read left alone).
- DNA k-mers ends with a strand step (`strands` on the stage, `show_strands`, `strand_reads`, `strand_k`): four reads,
  two off the other strand, give four pieces; adding each read's reverse complement gives the stretch and its reverse
  complement as two whole contigs.
- Phred, after feedback: no "This one" button (each click answers which base to confirm), the record sits under the
  Q10-Q40 table. From 4.3 on (4.3's characters record, both stage 5 records) a fastq record can have a button
  (`swap: true` in `fastq_record`) that swaps its qualities between the ASCII characters and Q scores ("Q40"); it
  sits just after the quality row's last cell. Never before 4.3, where the characters are first explained: stage 3
  and 4.2 show Q scores with no button. `numbers: true` starts a record on Q scores.
- Assembly report: a small graph for each k at the top (click it to pick k; the repeated k-mer in the repeat colour),
  the contigs as letter rows as in the k-mer stages, and the QUAST table to their right.
- Slideshows (all decks on `make_slides`): a slide that animates shows **Play animation** in place of Continue, so a
  student can read the text first. Continue appears only once the animation has finished, and Play becomes
  **Replay animation** (a replay glides from the same starting view). Timers register with a shared hold
  (`make_hold`, `slide_hold`, `slide_timer`, `animate_progress`, `play_cycles`); CSS and web animations are paused
  until Play.
- Illumina slideshow: the "predict the first base" question before Read 1 is removed. The first slide's **Zoom in**
  button plays the zoom at once, with no Play or Replay button on that slide.
- Which slides get a Play button (review, timed in the browser). Slides marked `auto` play at once with no Play
  button: short moves whose end picture makes the point. The others wait for Play: there the movement is what the
  text explains, and it runs 2-10 s.

  | Deck | Plays at once (`auto`) | Waits for Play |
  |---|---|---|
  | Illumina | every prep slide (2-9: camera glides, pieces fading or docking, under 1.7 s); 16 reverse strands cut away (1.6 s); 21 the two reads move into place (1.8 s) | 10 attach (2.2 s), 11 extend (3.4 s), 12 bend (2.2 s), 13 copy (2.4 s), 14 split (1.8 s, kept with the other bridge steps), 15 cluster (about 16 s), 17 Read 1 (6 s), 18 phasing (6 s), 19 turn (4.4 s), 20 Read 2 (6 s) |
  | Stage 3 | all (the cut and the shuffle, under 1.3 s) | none |
  | Stage 13 | (the four file slides do not move) | reverse (1.1 s), complement (1.6 s), overlap (3.9 s): each is the operation the text asks students to watch |

- Camera review (Illumina). Between the prep slides the camera moved when something was added: zooming out 2.4×
  when the adapters arrived, and shrinking the picture when the strands lifted apart. Now the view from the focus slide
  to denaturing (`prep_viewbox`) leaves room for both, so slides 5-9 keep one camera. On the flow cell, the camera
  zooms in and out to frame the objects marked for it: every strand unless it says `framed: false`, and an enzyme
  only if it says `framed: true`. So the polymerase no longer drags the camera up as it climbs (the extend slide);
  the view keeps a fixed margin round the strands for it. The camera still follows the strands' shape (2× in as the
  copy bends over, 2× out as the strands stand up). Holding it still was tried and dropped: one frame for the whole
  bridge makes the letters about 6 px, too small to read.
- Cluster slide: an endless lawn (a plate far larger than the view, rounds of bridging until a 50-strand block was
  full) was tried and reverted at the teacher's request: the finite patch round the cluster reads better.
- Paired reads slideshow: lines of the FASTQ record not shown yet keep their space (`.fastq-unshown`), and the
  records sit at the top of the panel, so the bases no longer move down as the name, + and scores are added, or
  when the consensus row appears. In every slideshow the text box keeps the height of the longest text (measured
  on a hidden copy, again when its width changes), so the picture and the buttons stay put.
- Slideshow buttons sit between the text and the picture (text, buttons, panel, rows under it), so they stay put
  whatever the picture and the read rows under it do. This also settles the audit item where the buttons dropped
  as read rows appeared (Illumina slides 12-16).
- Illumina read rows: the base just read fills with its dye's colour (white letter, dark halo) instead of an
  outline. The primer's letters sit in front of each read, outlined in the primer red, and a line under the row
  names the primer and the insert.
- Illumina slides 11 (pick) and 14 (turnaround): strands being cut away hand the camera over to the strands that stay
  as they fade (no jump on the last frame), and the lawn fades back in under them instead of popping in.
- Stage 3 crossing question: copy 1's two reads sit on two lines (still under their place in the original), so they
  read as two separate reads.
- Stage 5: a hidden sentence shows a short blank line per letter (dots between words kept) instead of question
  marks, which looked like a broken font.
- Slideshows: once a slide has played, Replay animation sits after Continue (Back | Continue | Replay); before it
  plays, Play animation keeps its place where Continue will be.
- Illumina slide 11 (pick): the reverse strands' fade waits for Play animation. Slides 12-13 (and Read 2): the
  read's letters are not shown until Play starts the cycles.
- F and R tags: from the split onwards every strand carries a small tag at its free end (dark F = forward, light
  R = reverse; a copy gets its tag once it starts growing), and the legend under the picture names both.
- T's dye is no longer red, so it cannot be mistaken for the primer: purple (standard), reddish purple (red-green
  safe), dark grey (blue-yellow safe).
- Slide 13 (phasing): one strand in three falls a base behind (phasing) and one jumps a base ahead (pre-phasing) in
  the last cycles. The cycles pause for 5 s where this first happens, while one note, with an arrow to each strand's
  light, says that strands sometimes go out of phase and the signal can get muddled. The slide text names both.
- Pacing review (Astra, review only): `docs/2026-12-09-pacing-review.md`, 10 ranked changes. In a follow-up it
  softened its stage 6 advice: keep the timed board for the first student trial and watch when students say
  "I know how to do this, but finding the next read is taking ages" before tuning the timer or showing the pair count.
  Its final word on stage 6: keep it and keep the 90 s for the first trial, but (1) in the explanation put stage 4's
  read count and pairs beside stage 6's and ask "double the pile: about twice or four times the pairs?" (keep the
  point that real OLC assemblers use shortcuts), and (2) show that explanation on completion too, and rename
  "Give up: solve it for me" to "See how the search scales". Student-test question: afterwards, can they say why
  doubling the reads roughly quadruples the possible pairs?
  Slides 12 (Read 1) and 13 (phasing) run the same cycles; 13 differs only in its last cycles, so they are a
  candidate to merge (or 13 behind More detail) when cutting for time.
- Stage-by-stage teaching review (Astra, review only): `docs/2026-12-09-stage-by-stage-review.md`. Keep the broad
  order. Most important: the handover from stage 9 (stop at an ambiguous repeat) to stage 10 (follow the strongest
  branch) could teach "always take the thickest arrow"; at the first fork in 10, have students point to a read
  supporting one continuation, then ask what evidence would settle the repeat in 9 (stage 17 can call on this before
  showing the forced join was wrong). Keep phasing in stage 1 (it gives the Phred scores in 14 and the chart in 15 a
  cause): shorten the repeated clean cycles, start the second viewing just before the lights disagree, and bring the
  picture back when a score is first used. Stage 11: more room to compare, less replay (the game's own model: at 15x,
  k = 14 gives the whole 444-letter speech, k = 25 gives 43 contigs; at 6x, k = 30 leaves one 48-letter contig, a good
  "one contig of what?" before N50). Protect 13-15 as a sequence; the FASTQ "+" slide and the full ASCII table are
  easier cuts than either trimming exercise.
- Reading settings: the cream background (was easier reading's) is now the default for everyone. Easier reading
  keeps the rest: larger text, more space between letters, words and lines, and code as plain text.
- The big FORWARD / REVERSE arrows are gone; the F and R tags at each strand's free end (and their legend, no longer
  `[stand-in]`) mark the two kinds. The split slide's note points at the tags; the cluster fades the bases' tiles.
- Illumina review, simplified route (the teacher's rule: cut what might confuse a new student, a small lie is fine):
  pick and turn (cutting the reverse, then the forward strands away) only show with More detail; the extend slide no
  longer says the original strand is washed away. Two adapters (Adapter 1 / Adapter 2, `--prep-adapter-2`, two
  kinds of surface strand) only with More detail; without it they share one colour and the label says Adapter
  (`.only-detail`, `.only-simple`, `.detail-on` on the card).
- Page layout: the stage list is a menu (2026-12-12): a ☰ Stages button at the left edge, which stays in view as the
  page scrolls, opens it from the left over a dimmed page. Each block's name sits over its stages; picking a stage
  goes there and closes the menu, as do Esc, × and a click on the page. Its text size follows the window's height
  (`clamp(11px, 1.75svh, 14px)`), so all 18 stages fit with no scrolling (checked at 1280x600 to 1920x1080, 1024x640
  and a 390x700 phone). It is run by a11y-dialog 8.1.5 (MIT), pasted in before the page's script as D3 is after it:
  it keeps the keyboard inside the open menu and gives focus back to the button. The stage column gains the old
  sidebar's width (920 px instead of 842 px at 1280 px wide). The Text / Buttons / Colours settings are a narrow
  column at the right edge, one button per line, all as wide as the widest; the two side columns share the spare room
  equally, so the stage (up to 920 px wide) sits in the middle of the window. Under 1180 px the settings sit above the stage; under 720 px (phones) everything stacks, settings first.
- Read slides keep the camera still: the growing reads are `framed: false` (the camera frames the strands being read),
  the primer fades in place instead of sliding in, and a slide glides from the last slide's view whenever the views
  differ by more than 0.5% of the width (it was 2%, so small changes jumped), holding the old view until Play.
- Read 1 and phasing are one slide (`phasing` slide removed): the cycles pause where strands get out of step, with
  the note pointing at them. Without More detail one strand falls behind and the text just says things go out of
  phase; with it, one falls behind and one jumps ahead, and the text and note name phasing and pre-phasing. On both
  read slides the primer fades in where it binds, as one piece (its letters show at once), then each cycle the newest base
  glows. With More detail each cycle first fades the last base's glow (its dye cut off, `cut_ms`) before the next base
  joins and glows, and the text says the dye blocks the strand until it is cut off; the letter is recorded once the new
  base glows (`lead` in `play_cycles`). (A moving polymerase and dye was tried and dropped as janky: few teaching
  animations show the enzyme moving, while the dye being cut off is the step most of them show.) Simplified route: 13 slides (11 is Read 1, 12 Read 2, 13 the two reads); with
  More detail, 20.
- Bloom's taxonomy review of the whole flow (Astra, review only): `docs/2026-12-09-bloom-review.md`. Main points:
  the strongest climb is stage 3 (crossing read) -> 10 (forks) -> 17 (questioning N50); stage 17 could ask which
  assembly to report before the reference is shown (Evaluate); the opening is the longest stretch with no learner
  decision; stage 6's repeated placements are the first cut for a shorter session; the Active Recall blocks mostly
  test recognition and understanding.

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

### Slideshow review (2026-12-14)

- Illumina slideshow: denaturation is its own slide on the short route; Read 1 explains the fluorescent dyes.
- The slideshow now follows the trimming stage's short insert (`illumina_pair()`, 8 bases at phiX 40), so both reads
  run 4 bases into the adapter. The read rows show no primer; the adapter bases are drawn apart and coloured (`through`
  in `strand_row`), with a caption, text and a pointy box (`label-through`). The adapters' letters next to the insert
  start AGATCGGAA, so the read-through is the trimming stage's adapter; `read_slide` warns if a row's letters differ
  from the strand in the picture.
- Short route: the bare minimum plus why it matters later (fragment length, adapter read-through, phasing and falling
  quality, Read 2 lower quality). More detail adds tagmentation, i7/i5, P5/P7, the cut oligo, the blocking cap,
  read length, substitution errors, 5′/3′.
- 3.1 and the 3.2 board still use the 19-base practice fragment (`practice_pair()`).

- Code review (2026-12-14): best-practice research and a code review are listed in TODO.md under "Code review". Nothing was changed; the user put content polish first.

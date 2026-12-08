# Layout and pacing review (Claude)

Measured on the live game at 1366×768 (laptop), checked at 500 px wide. Positions are px from the top of the page; the
laptop screen shows 0–768 before scrolling.

## Timing (typical novice)

| Stage | Min | Notes |
|---|---:|---|
| 1 Illumina film | 8 | 20 slides, ~35 words each, animations 1.6–8 s |
| 2 Genome | 1 | |
| 3 Sequencing | 4 | 153-word intro, then 8 slides; 2 min if the intro is cut |
| 4 OLC | 5 | demo + first board |
| 5 Coverage & errors | 9 | three boards stacked on one 2,883 px page |
| 6 Whole passage | 3 | |
| 7 Recall | 3 | |
| 8 K-mers | 5 | |
| 9 Repeats | 5 | |
| 10 Build a graph | 7 | |
| 11 Whole passage graph | 6 | |
| 12 Recall | 3 | |
| **Before the break** | **~59–65** | |
| 13–18 Real DNA | ~20 | |

Agrees with Astra (65 / 22). The hour is full before anyone gets stuck; the easiest savings are stage 3's intro
(~2 min), stage 5 (~3 min) and the film (~2 min).

## Findings, most important first

1. **The Continue button sits below the fold and moves.** Film: Continue at y=909 on every slide (screen ends at 768),
   so learners scroll before the first click; on slides 17–20 it jumps to 1053, 979, 1049 as the read rows under the
   panel change height. Sequencing slideshow (stage 3): Continue at 775, then 1226 from slide 6 (the card grows by
   400 px). Paired reads (stage 13): 825. Fix: put the slide buttons and counter directly under the caption, above the
   panel (same place on every slide), or reserve a fixed height for the rows under the panel.
2. **Stage 3's intro repeats the film.** 153 words (Illumina, fluorescent labels, fragments, reads, read length) push
   the slideshow to y=550. The film now teaches all of this. Cut to one or two sentences (reads are ~24 letters so they
   fit on screen; press Continue). Already in TODO.
3. **Stage 5 shows all three boards at once.** Gap, single-read and errors boards are stacked (306, 955, 1667), so the
   page is 2,883 px and learners can see the later cases before solving the first. Show each board after the one
   before is solved, and consider pre-placing most reads on boards 2 and 3 so only the decisive read is left.
4. **Graph stages put the result below the fold.** Stage 11: Assemble at 876, graph at 916, so the assembly plays off
   screen unless the learner scrolls. Stage 10: graph at 626 with three step buttons on three rows above it. Scroll the
   graph into view when its step starts, or put the step buttons on one row.
5. **Step buttons are laid out differently on similar stages.** Stage 8: "Chop ▶" and "Build graph ▶" unnumbered and
   far apart (653 and ~960). Stages 9 and 15: "1. Chop" on one row, "2. Build" and "3. Walk" on the next. Stage 10: 1, 2
   and 3 on three rows. Stage 11: 1, 2, 3 on three rows with reads and k-mers between. Use one pattern: numbered steps
   on one row above the graph, the k-mer pile and sequence above that.
6. **Stage 8 puts reading before the object.** 118-word intro, activity at y=502, Build graph at ~960. Move the
   window explanation next to the highlighted letters (it appears as you chop).
7. **Film text written for the old order.** The first slide says "In the first game, you started with a whole speech"
   but the film now comes first; the intro says "Press Continue" while the first button says "Zoom in". (Text review
   item 3 has the rewrites.) The page title and subtitle still say "Assembling Shakespeare / Short-read genomic
   assembly with Shakespeare" although the game opens and closes with real DNA.
8. **Stage 17 asks for a change before the baseline.** The "Try an unsupported join" button (291) is above the bars
   (355). Put the bars and the N50 question first; reveal the join after the first answer. (Astra's point; confirmed.)
9. **Narrow windows.** At 500 px, stage 5's page is 6 px wider than the window (a small sideways scroll); boards and
   trays pan inside their own frames as intended. Astra also found a graph that stays at its old width when the window
   is narrowed after opening (stage 9).

## Fixed during the review (committed 09afc74)

- Tutorial cards nudged the page even when what they pointed at was already on screen (the rule kept targets inside
  the middle 80% of the screen, so a read near the top edge made the page jump up). They now scroll only when the
  target or the card is off the screen. Seen on the stage 4 OLC demo: card 2 moved the page up 32 px for no reason.
- The gap board's Hint (stage 5, first board) showed nothing after placing the first read: its hint text had no
  `<li>`, so the hint list was empty. Wrapped in `<li>`, words unchanged.

# Re-review (Claude), 2026-12-09

Written independently of Astra's (`astra-rereview.md`); Astra did not see this one.

## Context from the teacher

- Session: intro lecture 15–20 min, game 30, break 5–10, game 30, cap-off lecture ~10, then coding.
- The coding is page 2.2 of the course (Genome Assembly), mostly copied from the screen: FastQC, fastp, FastQC,
  Unicycler on short paired reads only (`-1 R1 -2 R2`; SPAdes, a de Bruijn assembler), QUAST (total length, GC,
  contigs, N50), Bandage optional (the `.gfa` graph, "links between contigs"). Long reads only in extension 2.3.
  The page explains none of k-mers, graphs, repeats or coverage: the game is where that understanding happens.
- Non-negotiable: the game never uses the students' dataset and gives no way to get data into Unicycler.
- The teacher is happy to build long at a high standard, then cut.

## The teacher's points

1. **OLC and k-mers are the standard.** Agreed: one idea per step, demo then do, and each method's failure motivates
   the next. They are not "finished" in time terms (~60–65 min before the break against a 30-minute half).
2. **Finish film slides 16–20 to the standard of 1–15.** Rebalance instead. Slides 4–15 spend most of the film on
   library prep; indexes, tips, primer sites, denaturing and bridges never come back. Adapters do (fastp trims them),
   but only if the game says so: an adapter appears inside a read when the insert is shorter than the read.
   Sequencing by synthesis (one base per cycle, by colour, across a cluster) is crammed into `pair-step-r1`, and the
   film never shows where errors come from (strands in a cluster falling out of step, colours blurring, quality
   dropping along the read), although the error board and Phred both depend on it.
3. **Stage 3 as a simple reinforcement of Illumina.** Half right: cut the 153-word intro, but the slides are the only
   place that shows many copies, random break points, coverage and why overlaps exist. Its job is one molecule → a
   dataset. Add the analogy explicitly (letter = base, passage = genome, copies = cells' DNA, read = one cluster,
   typo = miscalled base). Stage 2 is one sentence; merge it into stage 3.
4. **Real DNA feels AI-made.** Structure, not only text: six topics with one toy each, nothing motivates the next;
   two reverse-complement boards in a row (13, 14); stage 15 re-teaches repeats; N50 on made-up contigs; the quiz
   tests RNA transcripts (never taught) and scaffolds (only in a hidden panel).

## Real DNA aimed at the practical

| Practical step | Game stage |
|---|---|
| two files, R1 and R2 | paired reads, one reverse-complement board |
| FastQC | Phred scores, one quality decision |
| fastp | adapters and trimming (where the film's adapters pay off) |
| Unicycler (SPAdes) | k-mer graph at more than one k; repeats stop the walk |
| Bandage | contigs as nodes, linked where a repeat stopped the walk |
| QUAST | contigs, total length, N50, on contigs the learner built; an unsupported join raises N50 |

Drop the RNA transcript questions; long reads at most a one-line teaser for 2.3.

## Smaller

- No classroom test run yet: big structural changes are cheap now, polishing before a test run is not.
- The film promises "first with a speech, then with real DNA" and R2, but Shakespeare reads are single-end, so
  paired reads disappear for about an hour.
- Break point: after the OLC recall (stage 7) splits the game most evenly (~34 / ~48 min at current estimates).

## Checked from Astra's review

- **Stage 5 shows the answer.** Confirmed: boards without their own `assemble` key print the target sentence
  (`area.querySelector(".sentence").textContent = dots(sentence)`), including the gap board.
- **Film strand naming.** Confirmed in `flow_geometry`: the followed template is the lower strand; `forward` is
  `partner(reverse)`, i.e. the lower strand again, so the strand labelled FORWARD is the reverse complement of the
  insert as displayed, while `pair-card-strands` says it "carries the same sequence as our fragment". R1, copied from
  it, matches the displayed insert.

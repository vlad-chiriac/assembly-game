# Re-review of Assembling genomes

**The most consequential problem is on an otherwise excellent board.** In stage 5 the original sentence is visible above the gap. A learner can read exactly what belongs there and still receive the intended lesson that the missing sequence is unknowable. Ask them to decide where the evidence runs out *before* revealing the original. That same decision could give the whole game its shape, from the first shuffled reads to the last unsupported join.

## The teacher’s four judgments

- **OLC and k-mers as the target standard — partly agree.** Stage 4 moves one read by one column and lets the learner see the disagreements disappear. Stage 10 asks “Which one is right?” and then takes you back to the reads that support an arrow. Those moments earn their length. Three near-identical placements or another animated chop earn much less. Preserve the decisions and shorten the work between them.
- **Finish the film to the standard of slides 1–15 — partly agree.** The early film lets me follow one dark fragment through a cut and onto glass. The late film already animates base calls and retains R1 during turnaround. Its unfinished business is explaining what survives as *data*. Giving the last five slides the detail budget of the first fifteen would make that harder.
- **Make Shakespeare simple reinforcement — agree on simplicity, disagree on its main job.** The film follows one fragment. Stage 3 is the first opportunity to discover why reads from *different* fragments can recover order. An Illumina recap would sacrifice the one lesson the film cannot deliver.
- **Real DNA needs a human pass — agree, after redesign.** The giveaway is the sequence of assignments. I flipped reads on one board, flipped more on the next, watched a familiar graph build, then inspected a quality table. None of my decisions carried into the next activity. Removing “[stand-in]” would leave that experience intact.

## The film and the handoff to Shakespeare

By slide 20 a learner should be able to point to a physical fragment, identify its two recorded reads, and say what the machine knows about their relationship. It knows they came from the same fragment. Their original genome address is missing. Copies in one cluster strengthen the signal for that fragment. Independently fragmented molecules supply the different boundaries that make assembly possible. Give that distinction more time than the barcode.

**Slides 1–15.** Keep the zoom, pairing, cut and tracked insert (1–4), compressing the two stops on the fragment if necessary. Keep the known primer starting point (5–6). Move sample indexing and the separate adapter-tip tour (7–8) into an optional route. Keep separation and attachment (9–10). Show one complete bridge-copy-separate cycle (11–14) as a replayable sequence, then hold on the cluster and its brighter signal (15). Identify bridge amplification as the method illustrated. A learner who needs the chemistry can still study each transition. [Illumina NGS glossary](https://www.illumina.com/science/technology/next-generation-sequencing/beginners/tutorials/glossary.html)

**Slides 16–20 each need a distinct job.**

| Slide | What to show or change |
|---|---|
| 16 · Select a strand | Keep the chosen template visibly linked to the insert. Resolve an actual contradiction in `pair-card-strands`. It calls the forward strand the one with “the same sequence as our fragment”, but the film data give the strand labelled forward the reverse complement of the displayed insert. Its newly synthesised R1 matches the insert’s start. Make the names, arrows and letters agree. |
| 17 · Read 1 | Slow down one cycle. Let the learner predict the partner of a visible template base, then connect the added base, cluster signal and recorded letter. In `pair-step-r1`, “every strand adds the same base” obscures which molecule grows. Polymerase extends the primer. Drop the detour back to index sorting. |
| 18 · Turnaround | Track two things through the wash. The newly synthesised strand leaves, while the recorded R1 row persists. Then point to the opposite template. This gives `pair-step-turn`’s “Read 1 is washed off” a precise physical meaning. |
| 19 · Read 2 | Mark the other starting end and the direction in which R2 is recorded. Two ends can cover different positions. Opposite orientation alone does not explain all differences between the rows, as `pair-step-r2` suggests. Save the actual alignment for stage 13. |
| 20 · Read pair | Freeze the two rows with a shared fragment identifier. Ask what can be recovered about their origin. Leave the genome position and any unread middle visibly unknown. This is the output the rest of the game needs. |

At 1169 × 730, Continue moved from page y=888 to 1032 when R1 appeared, then back to 958. Put the caption, counter and controls together in a stable position and reserve space for both rows. Aim for five minutes on the core route. The earlier eight-minute estimate is too expensive before the first learner decision.

**Stage 2** earns one brief look at the passage. Point to a space or comma and count it as one base. Then cover the source. **Stage 3** earns three beats from `seq-slide-3` through `seq-slide-8`. Shuffle one tiled copy and ask for an order. Introduce a second copy cut elsewhere. Ask the learner to place one crossing read that settles a join. Keep the real versus on-screen read lengths. Cut the sequencing-machine introduction and distinguish library fragmentation from the instrument reading a fragment. Exact onefold tiling here means every position was seen once. The average depth in `recall-olc-5` can conceal gaps.

## What still needs work before the break

Keep the printed target for stage 4’s guided demonstration. Hide it for stage 5’s independent gap and single-coverage decisions, then reveal it to explain how a plausible consensus can still be wrong. Pre-place all but the decisive reads on boards two and three. In stage 6 the default 76-read board waits for 90 active seconds before offering “Give up: solve it for me”. Make the pair-count comparison available after a few placements. The student who recognises the scaling problem early has achieved the objective.

Stages 8–11 quietly change what an arrow means. A learner first sees successive windows, then observed transitions with repeats merged, then a candidate overlap explicitly marked “never seen”. Show one example of that distinction at the first fork and ask which arrow has read support. Scope `recall-dbg-2` to the graph it tests. Keep one hand-built fork in 10 and one consequential choice in 11. Have the learner predict a case where a longer k loses connections, then show the resulting contigs. That earns `recall-dbg-7` and counters the repeated experience of fixing loops by increasing k. Make the second free-play graph in 9 and routine growth animations in 11 optional.

## Real DNA, stage by stage

Give the block one case to settle. Two contigs might join. Which reads support that claim, how trustworthy are their bases, and what happens to the assembly statistics if we join them anyway?

| Stage | Verdict |
|---|---|
| **13 · Paired reads** | Keep the film’s pair and the five-base ACTGA overlap. Demonstrate one placement. Bring “What if the mates don’t overlap?” onto the main route. The eight unread bases in the 32-base example are the clearest way to distinguish evidence of linkage from knowledge of the missing letters. |
| **14 · DNA overlaps** | Keep this as the independent strand challenge and retire the second full board from 13. The first Hint told me “That’s the start of the sentence.” More importantly, `dna-success` identifies the depth-one column for me. Let me select the least corroborated base and explain why. Identify the reads as simulated from a real PhiX sequence and remove `dna-overlaps`’s assertion about “every run”. |
| **15 · DNA k-mers** | Shorten to a prediction on a prepared graph. TTTC occurs twice and its second occurrence ends the displayed stretch. Ask why a walk can continue there anyway. Replaying Chop, Build, Walk at both k values buys little after stage 9. Put the replay in optional practice. |
| **16 · Phred** | Keep one quality decision. Clicking the final T in R2 gave Q10 and a 10% estimated error chance. Ask which call the learner would want another read to corroborate. This links the single-coverage lesson to a different kind of evidence. Leave character encoding and FASTQ inspection available for the practical. |
| **17 · N50** | Keep this as the ending. I selected 7 bp on the original bars, made the unsupported join, then selected 15 bp. Both assemblies totalled 20 bp. Show these results side by side and ask which join the learner would report. Reveal the join control after the baseline answer. |
| **18 · Recall** | Q2 and Q5 retrieve taught ideas. Q1 depends on the optional scaffold panel. Q3 introduces low-abundance transcripts in the assessment, and Q4 uses that new scenario to test junction support. Move both to a taught RNA extension, or replace them with the disputed DNA join. Q6 marks a different genome wrong while conceding “Possible”. Ask which operation to try first. Q7 tests the blanket “21 letters or more” in `dna-kmers-more`. Test why changing k affected *this* repeat. |

## Order of work and the classroom clock

1. **Fix what counts as evidence.** Hide the stage 5 answer, resolve the film’s strand contradiction and align the final questions with required activities.
2. **Choose the core route before editing captions.** Build the three-beat Shakespeare transition and one DNA case. Preserve the teacher’s habit of asking a question whose answer can be found in the next action. Defer further topics in TODO until a classroom objective calls for them.
3. **Budget for discussion and test the cuts.** The handoff estimates 60–65 minutes before the break and 20–22 after it. A novice timing trial is still needed. Target 5 minutes for film, 3 for the analogy, 16 for OLC including recall, and 25 for graphs including recall. That leaves 11 minutes in the hour. Target 16 minutes for the DNA case and four for discussion. If TODO’s 30-minute Shakespeare target is binding, this proposed English route still exceeds it by 14 minutes. Make the second whole-passage graph and extended recall optional, then time learners before promising 30.
4. **Test one novice on the teaching, one dyslexic learner on the interaction.** Can they justify stopping at the gap with the source hidden? When they slow down, are they comparing letters, reading the prompt or looking for Continue? That observation should decide whether base shapes or a layout change deserves the next edit.

**Only the teacher can settle three choices.** Must students explain bridge chemistry unaided after class? Is 30 minutes for all Shakespeare stages a hard limit? Which post-break task will students actually perform next in the course — inspecting FASTQ, defending a contig join, or interpreting an RNA branch? The answers determine which optional material deserves classroom time.


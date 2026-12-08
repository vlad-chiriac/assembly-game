# Pacing and layout review · Assembling Shakespeare

## Timing

**Allow about 65 minutes before the break and 22 minutes for Real DNA afterwards.** The first block already exceeds the 60-minute game slot by five minutes, before a tutor stops to help the room. For a 55–57 minute core route, shorten the opening film by about two minutes, partially complete two of the coverage boards to save about three, and save another three to five across stages 9–11 by making the second repeat example optional and letting learners jump past familiar graph-building steps. Keep the first graph fork decision and both pre-break recalls.

These are planning estimates for an individual novice at the default settings. They include reading the prompts, watching one main run, trying a hint or recovering from a mistake, and a few recall retries. They exclude lecture time, class discussion and open-ended exploration. The estimate for stage 6 assumes the learner takes the timed exit. A slow reader or a pair debating every placement can readily take longer. I checked all 18 opening screens at 1366 × 768, 1920 × 1080 and 500 × 768, played examples across all four blocks, and checked animation timings against the game. The minute estimates have not been calibrated against a student cohort.

| Stage | Minutes | What takes the time |
|---|---:|---|
| 1 · Illumina film | 8 | Read 20 captions, track the strand and watch both readouts |
| 2 · Genome | 1 | Recognise the source passage and its length |
| 3 · Sequencing | 4 | Intro and eight frames comparing one copy with several |
| 4 · OLC | 5 | Learn pickup and placement, try a mismatch, finish six reads with tutorial help |
| 5 · Coverage & errors | 10 | Three boards with 5, 8 and 12 reads, then interpret gap, depth and consensus |
| 6 · Whole passage | 3 | Find a starting read, work for 90 seconds, inspect the comparison and solution |
| 7 · Active Recall | 4 | Seven questions, some retries and the key points |
| 8 · K-mers | 5 | Read the introduction, follow the first window, then connect a pair of graph nodes |
| 9 · Repeats | 6 | Follow the walk into a repeat and compare what changes with k |
| 10 · Build a graph | 8 | Sequence, chop, interpret arrow support and choose a branch |
| 11 · Whole passage | 7 | Count, assemble, follow tutorial pauses and inspect contigs at one setting |
| 12 · Active Recall | 4 | Eight questions, retries and key points |
| **Before the break** | **65** | **13 introduction + 22 OLC + 30 graphs** |
| 13 · Paired reads | 5 | Two-frame comparison followed by a four-read orientation puzzle |
| 14 · DNA overlaps | 5 | Apply the same operation independently with six reads |
| 15 · DNA k-mers | 3 | A familiar chop, build and walk on a short DNA sequence |
| 16 · Phred scores | 3 | Compare high and low scores and reveal the corresponding FASTQ characters |
| 17 · Assembly stats | 2 | Find the halfway contig, try the join and compare |
| 18 · Active Recall | 4 | Seven questions, some retries and key points |
| **After the break** | **22** | **Allow separately from the pre-break game slot** |

## Main findings

1. **Stage 5 consumes the most hands-on time before the first recall.** After learning alignment in stage 4, the learner faces another 25 placements across a 2,883-pixel laptop page. Only the first board is visible on arrival. A learner can spend several minutes aligning easy letters before reaching the one column the exercise is about. Keep one independent board. For each of the other two, pre-place all but the decisive read and keep its target column, consensus and coverage in view. Reveal each case in turn and keep the three resulting columns together for comparison at the end.

2. **Stage 1 asks learners to follow 20 film frames immediately after a lecture.** The opening image is visible on a laptop, but its first action and slide count begin around y=909. On a desktop that control sits at y=1023, close to the bottom of the taller screen. On reading-cycle slides, Continue works before the first base call appears. The motion can wait about two seconds before beginning and then shows another base every 420 ms. A quick click can skip the change the caption describes. Put the controls and slide count alongside the caption, keep the current fragment in view, and offer a short route through fragmentation, surface copying, one read cycle and the final pair. Let interested learners open the intermediate adapter and amplification frames. Allow replay of the current change. [Laptop opening screen](screenshots/layout-01-film-controls.png)

3. **Stage 6 looks like an assignment to finish all 76 reads.** At the default seed the board has about 22,645 pixels of horizontal workspace behind an 879-pixel laptop opening. The clock stays at zero until a read is placed. Searching the tray or reading the instructions can therefore postpone the 90-second comparison indefinitely. Put the limited goal and time beside the first read, give the learner a starting placement, and make the comparison available as soon as they have attempted one overlap. Keep the timed invitation as a fallback. The useful endpoint is the jump from 76 reads to 2,850 candidate pairs. Selecting the automatic solution currently empties the tray and displays the same success feedback as finishing by hand. Keep the comparison and what it demonstrated visible with the solved board. [Laptop after the first hint](screenshots/layout-06-timed-board.png)

4. **Stages 8–11 repeat the preparatory actions while the intellectual task gets harder.** Stage 8 teaches the sliding window. Stage 9 introduces loops and a second, independently explorable graph. Stage 10 then asks the learner to distinguish plausible edges using read evidence. Its legend, reads, choices and assembled result are at different heights. Show one alignment and its supported arrow together at the first fork. Keep the candidate, evidence and answer feedback in that view. Collapse stage 9’s second sentence into an optional comparison and allow already-demonstrated chopping and straight-line growth to complete in one action on stages 10–11.

5. **Stages 3 and 8 put the reading before the object it explains.** Stage 3's eight-frame activity begins at y=550 on the laptop and y=848 in the narrow window. Even the laptop's first Continue begins below the screen at y=775. Selecting Easier reading on the same laptop moves the start of the activity to y=808 and Continue to y=1033. Stage 8's activity starts at y=502 on the laptop. Its graph-building button begins at y=962, below the chop action and a second explanation. Lead stage 3 with the whole passage and one instruction, bring in the coverage explanation at the one-copy/many-copy transition, and put the film recap and further reading under a disclosure. In stage 8, introduce the window beside the highlighted letters, then reveal the overlap explanation beside the first graph edge. [Stage 3 at 500 pixels](screenshots/layout-03-narrow-first-screen.png) · [Easier reading on the laptop](screenshots/layout-03-easier-reading-laptop.png)

6. **Stage 11 gives the controls more screen space than the evidence during some tutorial pauses.** At 500 pixels wide, the slider and zoom instructions occupy roughly 160 vertical pixels while scrolling. With the seed explanation and Continue comfortably in view, the seed itself can be outside the visible part of the graph. The large graph also grows automatically for about 12 seconds, then a later traversal draws contigs in roughly three. Show the prompt directly beside the highlighted seed, collapse the zoom instructions after first use, and keep a small current-contig readout attached to the graph. Show one growth round and one traversal step at learner pace, then offer completion and replay. [Narrow graph and Continue prompt](screenshots/layout-11-narrow-graph-prompt.png)

7. **An open graph can lose its right-hand side when a learner narrows the window.** I opened stage 9 at laptop width, selected k=7, then narrowed the window. The visible graph became 410 pixels wide while its SVG stayed 877 pixels wide inside a clipped frame. Opening the stage fresh at 500 pixels produced a correctly sized SVG. Recalculate the viewport and refit the graph when its container changes size, preserving the selected k-mer, current step and manual zoom. This matters when a student tiles the game beside workshop notes. [Stage 9 after narrowing the window](screenshots/layout-09-resized-graph.png)

8. **Stages 13–15 need a shorter return from the break.** Stage 13's first controls are below the laptop fold at y=825. Its second frame reveals a four-read practice board. The next stage offers six more reads with the same turning control, followed by the familiar three-step graph workflow. Keep the jump from the final diagram to the practice board. Teach one reverse-complement placement there, use the six-read board as the independent challenge, and start stage 15 with a prepared graph and a prediction about the repeat. Offer reassembly from scratch for practice.

9. **Stage progress and activity progress are easy to confuse.** The four named blocks give a good overview, but the stage list is collapsed at rest. The numbered title gives the current stage without the total or the distance to the break. Stage-level Next remains usable during a recall question whose local Continue is disabled. A learner can reach the next block before seeing the key points, which appear only after the questions and retries. Keep unrestricted navigation and add the current stage, block total and next stage name beside stage navigation. At recall, keep the local answer, feedback and Continue together and make the key points accessible from the block menu. Put a visible stopping point after stage 12.

10. **Stages 16–17 show how little machinery a useful decision needs, with one ordering issue.** Stage 16 puts the clickable scores and lookup table in one card and leaves the file representation for a later click. Stage 17 puts the unsupported-join button *before* the baseline bars. A tired learner can change the assembly before identifying its original N50. Put the bars and baseline answer first, reveal the join action with that feedback, and keep the two results visible together. Preserve the short stage and optional FASTA disclosure.

## Per stage

Coordinates below are CSS pixels from the top of a freshly opened stage on the 1366 × 768 laptop. The footer contributes to page height. A page extending below the fold matters most when the learner has to scroll between an action and its evidence.

| Stage | What is on the first laptop screen, and what to keep or change |
|---|---|
| 1 · Illumina | Intro, first caption and part of the zoom diagram at y=386. Bring Zoom in and the counter beside the caption. On the last frame, give moving on at least as much prominence as replaying the film. |
| 2 · Genome | Passage starts at y=284 and the length note is visible at y=634. Fine as a short orientation. The learner only needs to recognise the passage. |
| 3 · Sequencing | Intro and upper part of the first panel. Move Continue and its count above the diagram and keep the one-copy and many-copy examples easy to compare. |
| 4 · OLC | Hint and Reset at y=380, tray at y=522, board at y=634. Only the upper board is in view. The watch-first demonstration is triggered when most of the board enters view. Put the first placement cue beside the tray so a learner knows to scroll to the board, and preserve its worked mismatch. |
| 5 · Coverage & errors | Only the gap case is visible. The next cases start at y=955 and y=1667. Stage the cases and leave one decisive alignment per worked example. |
| 6 · Whole passage | Timer and Hint at y=271, tray and part of board below. The scrollable tray contains most of the visual density. Set the stopping condition before the search begins. |
| 7 · Active Recall | Question, answers and local Continue fit. Fine placement for the first retrieval break. Keep retries and make the summary easy to find again. |
| 8 · K-mers | Read selection, highlighted sequence and Chop fit. The next question concerns a graph below the fold. Reveal it after the window demonstration, with the source letters still visible. |
| 9 · Repeats | Chop, Build and Walk are visible. The first graph starts at y=510 and its assembled contigs below y=900. Keep the current spelled sequence beside the walk and offer the Macbeth example on request. |
| 10 · Build a graph | Sequence and step buttons are visible. The legend starts at y=598 and the graph at y=626. Initially this leaves about 142 pixels for the graph. Bring the fork choice, supporting read and outcome into one view when the decision begins. |
| 11 · Whole passage | Sliders and source passage dominate. Sequence is at y=651, Assemble initially at y=876. Keep one default run and one result interpretation on the main route. Make parameter experiments optional. |
| 12 · Active Recall | First question and choices fit. Preserve the eight-question retrieval opportunity and signpost the break after its summary. |
| 13 · Paired reads | First diagram starts in the card at y=302. Continue is below the fold. Preserve the diagram-to-board jump on frame 2 and reduce repeated placement work there. |
| 14 · DNA overlaps | Hint, Reset, read selector, orientation button and tray are visible. Keep this for independent transfer. Keep the selected tile and its changed orientation visible together while the learner tries it. |
| 15 · DNA k-mers | Numbered buttons fit. The graph starts at y=534 and the assembled-contigs label is at y=934. Put the prediction and the resulting contig beside the graph. |
| 16 · Phred scores | Base buttons at y=328, lookup table and FASTQ reveal at y=620. Fine. Clicking a base highlights its table row, a good cue to reuse elsewhere. |
| 17 · Assembly stats | The join control at y=291 precedes the first bar at y=355. Have learners find the halfway contig before changing the assembly. |
| 18 · Active Recall | Question, alternatives and local Continue fit. Fine as a final check. Keep the recap accessible when the learner moves into the coding practical. |

At 1920 × 1080 the first film control fits near the bottom edge. The shorter recall, score and assembly-statistics activities fit comfortably. The long coverage and graph stages still extend beyond a screen. At 500 × 768 the recall cards reflow and remain usable. The narrow read trays and boards require local panning, and resizing a graph that was already open introduces the additional clipping documented above.

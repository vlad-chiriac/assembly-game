# Step map: every slide, its steps and what each box points at (2026-12-11)

Built from each slide's text (the `data-key` in `assembly-game.html`) and from its animation code. Rules from
`pedagogy.md`: a step only at a real event boundary; each step is **look** (paused, box points where the change
will happen), **watch** (moving, the box holds still and its point follows the part named), **explain** (paused,
what happened and why). Slides with no motion have one still box set. **D** = only with More detail.
**Predict** marks one of the few places where the look box asks a question instead.

The targets are what the code draws (classes and `data-key`s in brackets); the timings are the slide's own phases.

## Stage 1, the Illumina slideshow (`illumina_slides`)

The camera glides between the molecule slides by itself (`auto`); boxes show once the glide has ended.

| # | Slide (text key) | What moves (code) | Steps and boxes |
|---|---|---|---|
| 1 | overview (`pair-step-overview`) | still; the button reads Zoom in | still: the long molecule (`.prep-piece`) |
| 2 | whole | camera glides in (1.5 s) | still after the glide: one rung (`.prep-bonds`, an A facing a T) for the pairing rule; the two strands |
| 3 | cut | the pieces part (`prep-cut`, 1.6 s) | 1 step. look: the places the molecule will break. explain: fragments of different lengths; the darker one is ours |
| 4 | focus | the others fade, camera glides | still: the darker fragment = the insert |
| 5 | library | adapters slide in from each side (`prep-dock`, .85 s) | 1 step. look: the fragment's two ends. watch: an adapter. explain: an adapter, sequence known in advance (D: the two ends get different ones) |
| 6 | sites | red primer sites fade in | still: a red stretch = where the primer binds; reading starts at the insert's first base next to it |
| 7 D | index | orange index fades in | still: the index = the sample's barcode |
| 8 D | tip | adapter tips fade in | still: an outer end = the tip that will pair with the flow cell |
| 9 | denature | rungs let go, top strand lifts away (1.15 s) | 1 step. look: the rungs. explain: two single strands; we follow the lower one |
| 10 | attach | strand swings up, its tip lands on a surface strand (2.2 s) | 1 step. look: our strand's tip (`[data-key=template]` end). watch: the tip. explain: tip paired with a surface strand, so the strand is held by one end |
| 11 | extend | the surface strand grows along ours (t 0–.62), then ours washes away (.7–1) | **2 steps.** 1 look: the surface strand's free end; watch: its growing end (`[data-key=reverse]`); explain: a copy, base by base. 2 look: our original strand; watch: it washes off; explain: the copy stays, fixed to the surface |
| 12 D | bend | free end bends over to a second surface strand (2.2 s) | 1 step. look: the free end. watch: the tip. explain: a **bridge** |
| 13 D | copy | polymerase (`.flow-enzymes ellipse`) runs along the bridge (2.4 s) | 1 step. **Predict** at look: "which base goes opposite this A?" (they have the pairing rule from slide 2). watch: the polymerase. explain: partner bases, A–T, C–G |
| 14 D | split | strands part and stand up (1.8 s); now a note card points at F and R | 1 step, then the **note card becomes two boxes** on the F tag and the R tag (`pair-card-strands` split across them) |
| 15 | cluster | rounds of bridge, copy, let go (3 s + 2.4 s per round) | 1 step. look: one strand. watch: the newest copy. explain: copies stay together, so their light adds up to one spot |
| 16 D | pick | reverse strands cut away (1.6 s) | 1 step. look: the R tags. explain: only forward strands left |
| 17 | r1 | glide, primers bind, then a cycle every 0.42 s; at the first out-of-step cycle a 5 s pause with the phasing note | **3 steps.** 1 look: where the primer binds; explain: primer in place. 2 look: a strand's free end; watch: the glowing base (`.flow-light`) **followed every cycle**, and a second box on the read row (`.slide-below .strand-bases`); explain: one base per cycle, the colour recorded as a letter. 3 (the phasing pause, now a click, not 5 s): box on the out-of-step light (`.flow-light[data-lag="1"]`; D also `[data-lag="-1"]`), the phasing note's text; then the cycles finish and a box on the last letters (`.unsure`): less sure near the end. The note under the rows (`pair-r1-note`) stays as slide text |
| 18 D | turn | Read 1 washes off (t 0–.12); bridge (.14–.34); copy (.36–.68); part (.7–.84); forward strands cut (.86–1) | **2 steps.** 1 Read 1 washes off (its letters are already saved). 2 look: a forward strand; watch: bridge, copy, cut; explain: reverse strands left |
| 19 | r2 | as r1 on reverse strands | **2 steps** (primer; cycles with the box following the glowing base and one on the row: Read 2 starts at the other end and runs the other way) |
| 20 | reads | the rows move into the panel (`auto`) | still: Read 1's row, Read 2's row (one end; the other end, other strand) |

## Stage 3 (`compare_slides`)

| # | Slide | What moves | Steps and boxes |
|---|---|---|---|
| 1 | pair-files-seq | still | still: Read 1's bases; Read 2's bases (other end, partner strand, so they don't match yet) |
| 2 | pair-files-header | still (line 1 shown) | still: the 1 and the 2 after the space in each name (`mate_number`) |
| 3 | pair-files-plus | still | still: the `+` |
| 4 | pair-files-quality | still | still: a high Q score early in the read and a low one at the end |
| 5 | compare-reverse | each base slides to its mirror place, qualities with them | 1 step. **Predict** at look on Read 2's first base: "where will this base end up?". watch: that base. explain: same letters, opposite order; qualities moved with their bases |
| 6 | compare-complement | each base turns into its partner | 1 step. **Predict** at look on one base: "what will this A become?". explain: reverse complement = same strand and direction as Read 1; qualities unchanged |
| 7 | compare-assembled | Read 2 slides along (`slide`), then the consensus row appears | **2 steps.** 1 look: Read 2. watch: its first base. explain: the matching columns = the overlap (`.shared`). 2 look: under the reads. explain: the consensus counts the overlap once: the whole insert |

## Stage 6, coverage (`seq_slides`, this stage shows slides 1, 3, 5, 6, 7)

| # | Slide | What moves | Steps and boxes |
|---|---|---|---|
| 1 | seq-slide-1 | still | still: the genome row |
| 3 | seq-slide-3 | reads tumble into a pile (`auto`) | still after the tumble: the pile, no order |
| 5 | seq-slide-5 | still (pile faded) | still: the pile; every base read once |
| 6 | seq-slide-6 | copies cut, gaps open (`auto`) | 1 step. look: the copies. explain: each copy cut in other places |
| 7 | seq-slide-7 | still; marks the overlap | still: the marked letters in the two reads. **Bug:** on this genome `mark_overlap` finds no pair (copy 2 is cut at base 29, copy 1 at 28), so nothing is marked |

## Counts

About 35 slides: 9 with two or three steps, 13 with one step, the rest still. Predictions: 3 (copy, reverse,
complement). The two existing note cards (strands, phasing) become boxes, so every slideshow uses one kind of note.

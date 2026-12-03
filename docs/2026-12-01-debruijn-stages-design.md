# De Bruijn stages in the main game: design

Date: 2026-12-01. It builds on `docs/2026-12-01-assembly-game-design.md` (the OLC stages) and on the prototype
`mockups/dbg-puzzles.html`, which the user iterated on several times.

## Why

The OLC stages teach assembly by hand. The De Bruijn games in the prototype teach the other method in the same
spirit: k-mers, overlaps, a graph, and choosing a path through it. They now need to live in the main page
`assembly-game.html`, looking and feeling as finished as the OLC stages. The user will judge this by whether every
change they asked for in the prototype rounds is still there. Losing any of them is the main way this could fail.

## Goals

- Five new stages after "The whole passage" (OLC), each one a block in the STAGES list:
  1. **K-mers**: the "What is a k-mer?" intro, chopping one read, and chopping two reads.
  2. **Graphs**: one read's chain, and a branching graph.
  3. **Build a graph**: sequence, chop and build, with tutorial notes.
  4. **Repeats**: the build-and-walk animation.
  5. **Whole speech**: the existing four-graph explorer (today's stage 7), moved to the end.
- The same design language as the OLC stages:
  - the stage card, the purple accent and buttons, monospace tiles, and the colour-blind palettes;
  - a short intro per stage and no lecture text;
  - all wording in the TEXT block;
  - simple code in the user's style (see the CLAUDE.md rules quoted in the first design doc).
- Every item in the checklist below is built as written.

## Non-goals

- No changes to the OLC stages 1–6, apart from the "Next" line at the end of stage 6. It currently says De Bruijn
  isn't built yet and should now simply lead on to the next stage.
- No changes to how the explorer stage works.
- The prototype file is not updated to match. It stays as a record of the iterations.

## Anti-goals

- Reintroducing anything the user rejected:
  - the glue-and-connect puzzle;
  - the one-stroke puzzle;
  - the click-to-walk puzzle;
  - per-k-mer Cut buttons;
  - vertical snake layouts;
  - permanently coloured letters in the chain graph;
  - joining the two reads' chains at "caesar";
  - explanation lines under plots;
  - per-stage credit lines.
- Text that reads as AI-written or long. The user does an editing pass on the TEXT block, so keep it short and plain.
- Complicated code or new libraries. D3 v4.8.0 is already pasted in at the end of the page.

## Approaches

| Approach | Trade-off | Decision |
|---|---|---|
| **New stages inside `assembly-game.html`, one activity type each, with one shared graph helper** | Single file, offline, same look and stage list | **Picked** (only sensible way; user agreed to separate stages) |
| Separate page linked from the game | Breaks the single-file, offline rule; looks different | Rejected |
| Embed the prototype in an iframe | Inconsistent look; text not in the TEXT block | Rejected |
| One big "De Bruijn" stage holding everything | Short progress bar, but a very long scroll that loses the step-by-step feel | Rejected by user |

## How it fits the page today

- Stages are blocks in the `stages` list. Each has `short`, `title`, a `text` key, an `activity` and an optional
  `after` key. The build loop calls one function per activity type.
- Stages whose layout needs the box width are built the first time they're shown, through `build_later`, as the
  explorer already is. Every new graph stage must do the same.
- New activity types: `kmers` (intro, chop one read, chop two reads), `graphs`, `build_graph` and `repeats`. The
  explorer keeps `debruijn`.
- **One shared graph helper**, ported from the prototype's `make_force_graph`. It draws k-mer boxes with arrows
  using D3 physics, lets you drag nodes, labels each arrow with its weight (×n), and lights up overlaps on hover. It
  has a "still" mode for layouts that must hold their positions. The page's existing explorer code stays as it is.
- Shared small helpers come from the prototype: `kmers_of`, `make_cells`, `chop` (the window sweep), `add_to_pile`,
  `letter_width`/`n_width`, `show`. Each is written once, near the other activity helpers.
- Colours that carry meaning use the palette variables (`--agree-*`, `--clash-*`, `--accent`), so the colour-blind
  toggles apply. Hover overlaps use the OLC agree colour for the k-mer before (green) and the accent for the k-mer
  after (purple), as in the prototype.

## The stages, and the user's checklist

### K-mers

- **Intro box, "What is a k-mer?"** (prototype text): a k-mer is a run of k letters ("bury" is a 4-mer, "bur" a
  3-mer). A window slides along a read one letter at a time, so a 21-letter read has 18 4-mers, and each k-mer
  overlaps the next by k − 1 letters. De Bruijn assemblers chop reads into k-mers rather than comparing whole reads.
- **Chop one read** ("i come to bury caesar", k = 4):
  - one **Chop ▶** button sweeps the window along the read by itself, about 250 ms per step;
  - each k-mer drops into a pile;
  - no per-k-mer Cut button and no clicking letters;
  - it ends with "A read of 21 letters gives 18 4-mers." (built from the numbers).
- **Chop two reads** ("i come to bury caesar" and "so let it be with caesar"):
  - each row has its own Chop ▶ button, and both feed one pile;
  - a k-mer already in the pile gets ×2 and turns yellow;
  - as each shared k-mer appears, its letters are highlighted (orange) in **both** original reads;
  - a closing line gives the number of shared k-mers.

### Graphs

- **One read's chain:**
  - two buttons pick the sentence (the two reads from "Chop two reads");
  - the **finished** graph appears at once, not built step by step;
  - the k-mers run down a **45° diagonal**, each one step down and to the right of the one before, with arrows
    between them; it uses the graph helper's still mode;
  - letters are **plain**; hovering a k-mer shows its overlap with the k-mer before (green, in both boxes) and with
    the one after (purple, underlined on the hovered one);
  - the two reads' chains are never joined or linked;
  - there's no text under the graph, and it draws itself with no user input.
- **Branching graph** ("double, double toil and trouble; fire burn and cauldron bubble", *Macbeth*):
  - each distinct k-mer is drawn once, with free jiggly physics and draggable nodes;
  - arrows carry the weight of each neighbouring pair (×n labels and thickness);
  - buttons for k = 3, 4, 5 and 6 (opens on 3), with a "N different k-mers, F forks" readout and hover overlaps;
  - **New, the consensus sentence underneath**, recomputed for each k. Start at the first k-mer and follow arrows,
    using each arrow as many times as its weight. If there is only ever one unused arrow to take, show the
    reassembled sentence. Otherwise show how far it got and that it forks after a given k-mer ("can't tell which
    way"). This is the one line allowed under this plot, because the user asked for it.

### Build a graph

The line is "friends, romans, countrymen", with k = 4.

- **1. Sequence ▶:**
  - 3 copies are cut at random spots into reads of about 6–10 letters;
  - 2 reads get one wrong letter each;
  - the cuts are re-rolled until every neighbouring k-mer pair (5 letters) sits inside some read, and the correct
    pair each error competes with is in at least two clean reads;
  - each copy is shown as a row of read columns.
- **2. Chop into k-mers ▶:** the window slides over each read in turn. Each read's k-mers stack **underneath that
  read**, and all k-mers also go into a **k-mer pool** below, with ×n counts.
- **3. Build the graph ▶:**
  - The graph starts from the first k-mer and grows down the **45° diagonal**.
  - Every k-mer that could come next (it starts with the current k-mer's last 3 letters) appears beside the next
    step as a dashed "candidate".
  - Each candidate arrow carries a bold **count label on top** (×1, ×2…, or "×0 never seen"). Thickness grows clearly
    with the count, and only ×0 arrows are dashed.
  - **One candidate:** it is picked automatically.
  - **Several candidates:** the student clicks one. Wrong picks are refused with a one-line reason:
    - ×0: "no read has these side by side";
    - a k-mer already used: it would loop;
    - fewer reads than the best candidate: probably a sequencing error.
- **New, tutorial notes:**
  - They appear over the graph, which is greyed out underneath, with a short text and a purple **Continue ▶**
    button. This is the format for every tutorial-style explanation in these stages.
  - **First 3 automatic picks:** explain that only one k-mer in the pool starts with those 3 letters, so there's no
    choice.
  - **First 3 forks:** explain what ×1 and ×2 mean (how many reads hold those two k-mers side by side). Point back to
    the original line, shown above the graph, with an arrow, and highlight the 5-letter pair there and in the reads
    that support it.
  - After a note is dismissed, the student makes the pick as normal.
- **New, speed:** after the explained picks, a couple of normal-speed automatic picks run (about 600 ms), then later
  automatic picks speed up (about 200 ms).
- **New:** no explanatory text under the plot. Progress shows in the original line above the graph, where letters
  already assembled are highlighted. Prompts, refusals and the final ✔ go in the line above the graph.

### Repeats

- It's an animation, not a clickable game.
- An editable sentence ("to be or not to be"), a k box (2–10, default 4) and **Build ▶**.
- Build runs four steps in turn:
  1. chops the sentence with the window, gluing repeats in a pile (×n);
  2. draws the graph node by node and arrow by arrow, with weights;
  3. walks it from the start, never reusing a k-mer;
  4. ends with ✔ "Reassembled the whole sentence" or ✘ with the reason (stuck at a fork, naming the options, or the
     next k-mer was already used because the repeat makes a loop).
- At k = 4 "to be or not to be" fails; at k = 6 it succeeds.
- The result line sits above the graph, consistent with "no text under plots".
- It can use the shared graph helper, or keep the prototype's simple ring layout restyled to match. Builder's call;
  both are acceptable.

### Whole speech

- The existing four-graph explorer is moved to the end of the list, with its title kept as "De Bruijn graph" and its
  behaviour unchanged.
- Its intro gets one line framing it as the computer doing all of this for the whole speech.
- Its key points stay where they are.

## Constraints

- Single file, offline, with no new libraries. Wording goes in the TEXT block, with `{placeholders}` where numbers
  are computed.
- Graph stages build on first view (`build_later`).
- Keyboard: the Chop/Build/Continue buttons and the k buttons are ordinary buttons. Clicking candidate nodes is
  mouse/touch only, which is acceptable for this round.
- Check in the browser that every stage works and that the console shows no errors.

## Left to the builder

- Exact sizes, spacing and animation timings within the ranges above.
- How the overlay is drawn: a semi-transparent layer over the graph box, with a card holding the text and the
  Continue button.
- How the arrow back to the original line is drawn: an SVG or CSS arrow from the card to the line.
- The keys and first-draft wording of new TEXT entries. Keep them short; the user will edit them.
- Whether "Repeats" uses the shared graph helper or a restyled ring.

## References

- Prototype with all iterations: `mockups/dbg-puzzles.html`
- Main page: `assembly-game.html`
- First design doc: `docs/2026-12-01-assembly-game-design.md`

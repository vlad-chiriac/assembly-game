# To do after the modular-genome refactor (stopped before its own final tests)

**Status: items 1-11 all done and checked in the browser (2026-12-01).** Kept as a record.

State: `assembly-game.html` was rewritten to `docs/2026-12-01-modular-genome-spec.md` by an implementer that was
stopped near the end (mid browser-testing). Backup of the page before the refactor:
`C:\Users\vlad\AppData\Local\Temp\claude\30775108fddaf217\235ecdda-9a1a-4d07-a6f9-249314739e3f\scratchpad\before-modular.html`.
Baseline of the default game (seed 42) is in localStorage key "baseline" at http://localhost:8765.

1. Check in the browser: console clean; default + seed 42 matches the baseline (except puzzles, see 2); custom texts
   (300 chars, 125 chars, with `<b>&|?` and emoji); seed change; fastforward on every stage.
2. Generated puzzles for Shakespeare too: each generator takes a preferred line from SETTINGS, used when it occurs in
   the genome (OLC "i come to bury caesar, not to praise him.", gap "the evil that men do lives after them;" with the
   gap at " do ", single-read error "so let it be with caesar. the noble brutus", errors "friends, romans, countrymen,
   lend me your ears"); the seed decides cuts, read lengths and errors. Custom text: seeded chunk. Keep the Galaxy
   credit line.
3. Stage 11: move "Throw away k-mers seen only once" into the sticky header, rename "Discard low-coverage k-mers",
   add an info icon with a hover explanation noting low coverage here means seen once.
4. Custom-text mode: coverage slider 1-10 affecting stage 6 (whole passage) and stage 11 (explorer) only; stages 4, 5
   and 9 keep their fixed coverage.
5. Custom-text mode: a stage that cannot be generated from the text gets a greyed, unclickable progress button with a
   hover notice "Not available with your own text".
6. Seed box stays for now (user may drop it later).
7. Scroll indicator: a thin purple (accent) bar along the side of the main white stage panel, filling as you scroll,
   shown only on stages long enough to scroll.
8. Stage 9 graph builder: the candidates' colouring (overlap letters green in the current k-mer and each candidate,
   the new letter orange) must stay on for the whole time a fork is waiting for a pick. Today it is lost when the
   graph redraws (fg.update() after notes/refusals or physics updates recreates the letter spans), so re-apply it
   after every redraw until the pick is made.
9. Error highlight everywhere: every k-mer (and read letter) that comes from a sequencing error gets the red wavy
   underline and the "Sequencing error: should be ..." tooltip in every stage where errors appear: OLC boards (error
   letters in tiles), stage 9 reads, pool, candidates and graph nodes (check candidates/ghosts get it too, and that it
   survives redraws), stage 11 all panels, contigs list, and the reads list at the top of stage 11.
10. Stage 11 graphs: the same drag physics as stages 9 and 10 (dragging a k-mer pulls its neighbours along with
    jiggle, via a d3 force simulation), instead of moving only the dragged box.
11. Stage 11: a coverage slider next to the k slider in the sticky header (copies of the speech cut into reads,
    1-10, default the current 6); changing it re-sequences the explorer's reads and rebuilds all four graphs. This is
    stage 11's own control, separate from item 4's custom-text coverage slider (which then only needs to drive
    stage 6).

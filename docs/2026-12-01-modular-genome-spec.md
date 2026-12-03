# Modular genome, seed, palette and clean-up: spec

File: `assembly-game.html` (single offline page; the last ~40 lines are minified D3 v4.8.0: never edit those).
Full verified audit (77 findings, with locations and suggestions): `C:\Users\vlad\AppData\Local\Temp\claude\30775108fddaf217\235ecdda-9a1a-4d07-a6f9-249314739e3f\scratchpad\audit.json`.
Code style: the user's CLAUDE.md rules (linear, few short named functions with a short lowercase comment above each,
snake_case names, short plain comments, no classes, no meta-programming). Wording students read lives in the TEXT
block (`#words`, `data-key` divs); keep new wording short and plain.

## What the user asked for (all must be done)

1. **Your own text as the genome.** At the very bottom of the page, in one plain line with the other options (no card,
   not fixed, small muted text like the current toggle): a tickbox "Use your own text". When ticked, stage 1 ("The
   genome") shows an editable textarea (maxlength 500) prefilled with the current genome text, a "Use this text"
   button and a one-line message area. Pressing it normalises the text, checks it (see Limits), and if fine
   regenerates every stage from it. Unticking goes back to the Shakespeare passage. **Stage 10 (Repeats) is left as
   it is**: it already has its own sentence box and is not tied to the genome.
2. **Seed box** next to the toggles: a small number input, default 42. The default must reproduce exactly the reads
   and sentences used now. Today there are three seeds: 42 (OLC reads), 7 (explorer reads), 3 (build-a-graph reads).
   Keep one master `seed` and derive the others in SETTINGS as `seed + offset` with offsets -35 and -39, commented
   ("with the default seed 42 these give the reads the game was designed around"). Changing the seed regenerates
   everything (like 1). Every random stream is created fresh from these seeds on each regeneration, so the same
   genome + seed always gives the same game (no shared stream consumed by animations: use Math.random() for
   cosmetic delays).
3. **Rename** "Show everything finished" to **Fastforward** (TEXT key and variable names: `fastforward`).
4. **OLC board colours:** per placed read, its overlapping letters (columns with 2+ reads) are green only if all of
   them agree with the column majority. If at least one disagrees, its agreeing overlap letters are yellow and the
   disagreeing ones red.
5. **One palette for meaningful colours**, defined once as CSS variables on `:root`, all redefined in the two
   colour-blind palettes (`html[data-palette="rg"]`, `"by"`). Default values = the colours used now. Include only
   colours that carry meaning: agree (green), partial (new yellow), clash (red), the shared/repeated yellow (#ffe08a),
   the orange highlight (#f6b26b), the error underline (clash ink), the green path, the coverage-depth colours. Do
   NOT include the purple accent, copy tints (c0-c3), neutral greys/backgrounds. No meaningful hex colour may remain
   hard-coded elsewhere in CSS or JS.
6. **Check everything is sensible, clean, modular, reusable.** Apply the audit's confirmed findings (below).

## Architecture

- `genome` becomes `let`, set by one short `set_genome(text)` / a `make_game()` step that (re)computes everything
  derived from genome + seed: `passage_reads`, `dbg_reads`, all puzzle content, the build-a-graph sentence and reads
  seed, example reads, `fill_values`. Then every stage is marked unbuilt and the current one rebuilt.
- Stage intros/afters (`words(s.text)`, `words(s.after)`) must be rendered in `build_stage`, not once at load, so
  placeholders refresh.
- Puzzle content is separated from puzzle layout. STAGES blocks keep the layout keys (intro, hints, success, wrong,
  show_depth, timer) and name their content (`content: "olc"`); content comes from a `puzzles` object filled by
  `make_game()`. For the Shakespeare passage the content is the current hand-made puzzles, kept verbatim in SETTINGS
  (`default_puzzles`), so the default game is unchanged. For a custom genome it is generated (below).
- Shared helpers, each written once (replace the duplicates the audit lists): `cut_reads(text, n_copies, min, max,
  random)`, `add_errors(reads, n, random, text)`, `shuffle(list, random)`, `random_letter`, `pick(random, list)`,
  k-mer pair counting via `kmers_of(text, k + 1)` (no `"a|b"` string keys), `find_all(text, piece)`,
  `spell(path)` (first k-mer + last letter of each after it), one `edge_point(a, b, half_height)`, one arrow-width
  formula used by graphs and legend, one `dots`, one marker helper.
- No in-band separators that user text could contain: puzzle gaps are an array of target pieces (not `"|"`), ties
  and empty columns in the consensus are not plain characters like `"?"`/`"_"` that could occur in the text.
- Escape user text before it goes into innerHTML (`esc()`), including `show(ch)` and words() values.
- Strings: normalise to NFC, lower case, collapse whitespace, drop characters outside the Basic Multilingual Plane
  (emoji) so slices and per-character spans agree.

## Generated content for a custom genome (seeded)

Pick chunks at word boundaries. Each generator returns the same shape as the hand-made puzzle, plus enough for the
TEXT placeholders. If the genome cannot support a puzzle, fall back gracefully (smaller chunk, relaxed rule) and never
hang or throw; log a console.warn when a search loop gives up.
- OLC: ~40-letter chunk tiled with ~12-letter reads overlapping 5-6; shuffled; rows = number of reads.
- Coverage gap: ~38-letter chunk, a 3-5 letter gap near the middle, each side tiled separately; sentence = chunk;
  target = [left, right].
- Coverage single: ~42-letter chunk; layer 1 tiled with 12-letter reads overlapping 4; pick an a-z letter in a
  stretch covered once; layer 2 tiled offset, dropping reads that cover that letter; one wrong letter there. The
  success TEXT uses `{wrong_word}` / `{right_word}` (default: nobke / noble).
- Errors: ~46-letter chunk, 3 copies via cut_reads, 2 errors in different columns, never at read ends; rows = 6;
  hints use `{n_errors}`.
- Whole passage: reads from passage_reads; rows = copies * 2 (the give-up solution puts copy c on row 2c).
- K-mers / Graphs example reads: two ~20-24 letter windows sharing a 4-mer if possible, else overlapping windows;
  TEXT example word `{kmer_example}` `{kmer_4}` `{kmer_3}` (default "bury caesar", "bury", "bur").
- Graphs branching line: ~60-letter chunk with the most repeated 3-mers; TEXT names it with placeholders (default the
  Macbeth line and "(Macbeth)").
- Build a graph: chunk of 27-48 letters with no repeated 4-mer and the most repeated 3-mers (fallback: fewest repeated
  4-mers); the sequence() re-roll keeps its rules but relaxes `forks >= 3` and `error_fork` when impossible, and
  falls back to the best attempt with a console.warn.
- Wording: TEXT that names the speech/Shakespeare/specific words uses placeholders (e.g. `{genome_name}`: "speech" by
  default, "text" for custom), and the footer's "friends, romans" credit only shows for the default passage.

## Limits for custom text

After normalising: at most 500 characters (textarea maxlength 500 too); at least 120 characters and at least 40 a-z
letters, else show a short message under the box and keep the current genome.

## Bugs to fix (from the audit)

All confirmed `bugs` findings, notably: simulations that never stop (pause graphs on hidden stages, restart when
shown); async loops in stages 9/10 that keep running after a rebuild (stop them when their elements are detached);
stage 10 crash on empty text or k longer than the text (guard only, behaviour otherwise unchanged); Escape not
cancelling a keyboard move; selection surviving a rebuild in stage 11; pointer arrows left on screen when changing
stage; pointercancel during drag; the fastforward finisher busy-wait (make seq/chop/grow awaitable functions and
await them); stack() pitch measured while hidden; `drag_from` left set; stage 11 same node in two panels;
use-before-declaration in callbacks; double d3.timer in explorer; ResizeObservers never disconnected; silent search
loops; hint with no start read.

## Clean-up (from the audit)

Remove dead code, CSS and TEXT keys (`.ring`, `.card.up`, `camera_target`/`edge_push` if any remain, `dbg-hidden`,
`msg-place-all`, `repeats-drawing`, unused `chain`, `g.remove`, etc.); rename leftovers (`hover`/`unhover` in the
explorer → click/selection names, `.dbg-hover` → info line, `.kbd` → muted note class); move the link-strength rules
out of make_force_graph into per-link `strength` set by each stage; declare the graph's options in one place; split
the 180-line grow handler into a few named steps; consistent `k` naming; settings that a teacher may change (k for
stages 7-9, copies/errors for build, example texts) in SETTINGS.

## Must not change

Behaviour and look of every stage with the default passage and seed 42 (same reads, same puzzles, same lessons),
except the requested colour/label changes. All features from earlier rounds stay: notes with arrows, hover zoom,
fastforward, error squiggles and tooltips, click-to-find toggles, resizable graph boxes, stage 10 loop showcase.

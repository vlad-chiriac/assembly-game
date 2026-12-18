# Building the genome assembly game

This file is the rulebook for any agent that builds or changes this game. Read it before you write code or text.
Where a memory, handoff note, design doc or old code comment disagrees with it, this file is right. When a rule
changes, change this file in the same commit as the change, because a rule that lives only in a chat or a private
note is lost to the next agent.

## What the game is for

- The game is one offline page, `index.html`. It teaches short-read genome assembly: Illumina reads, read quality
  and trimming, coverage, greedy (overlap) assembly, k-mer graph assembly, and the assembly report. The DNA is a
  150-base stretch of the phiX174 genome, plus a few short made-up lines.
- The learners are biology students who are new to bioinformatics. They play it in a 3-hour workshop: a short
  lecture, about half an hour of game, a break, about half an hour more, a closing lecture, then a coding practical.
- In the practical they run FastQC, fastp, Unicycler on paired short reads (R1 and R2 files) and QUAST, mostly by
  copying commands from a course page. The game gives them the ideas those steps hang on: what a read is, why
  quality and trimming matter, how reads are joined, why repeats and k matter, and what the report's numbers mean.
- The game is not assessed. Its one measure is whether students come away understanding those ideas. Students
  usually get lost because genomics, bioinformatics and coding arrive at the same time, and learning two of these at
  once raises cognitive load (Pennell et al. 2019). Judge every stage by this question: does it leave one clear idea
  the practical can hang on, or add one more thing to get lost in?
- Prefer a few ideas understood over coverage of many, because novices need a working mental model before more
  facts, and facts with no model to hang on are lost (Carpentries key points; Wilson, Teaching Tech Together).
  Chemistry and file-format detail are optional depth: put them behind the slideshow's "More detail" switch or
  another opt-in, not on the main path.
- Build each stage to the full standard first, even if the game runs over the session time. Cutting to time is a
  separate, later step, ideally after a test run with students, because a well-made stage is easy to shorten and a
  rushed one has to be rebuilt. Say what time a change adds, so the cut can be planned.

## Non-negotiables

- **Never use the students' practical dataset.** The game's data is its own: the phiX stretch and made-up lines.
  phiX is allowed because it is the control virus Illumina adds to every run, not the practical's data. Because the
  practical must stay the place where students meet and work on real data themselves.
- **Never let sequence data leave the game in a form an assembler can read.** No FASTQ or FASTA downloads, no
  "save reads" or "copy as file" buttons, nothing that could be fed to Unicycler. Showing FASTQ and FASTA records on
  screen is fine. The editor-only text editor's download (`text-edits.tsv`, page text only) is allowed. Because the
  game must never become a way round the practical's own steps.
- **Pedagogy first.** When looks, consistency, code reuse or speed conflict with how a stage teaches, the teaching
  wins, because the game exists only to teach.
- **Research a design or teaching request before you build it, and push back when the evidence says so.** Look up
  the evidence (start with the Pedagogy rules below and the Sources), then say plainly where the request is right,
  where it is wrong and what would work better, with sources. Do this before building, not after. Then do what the
  teacher decides. Because a request can be a guess, and playtests have shown some requests were wrong (text-heavy
  tutorial cards did not work).
- **This file wins** over older notes, and is updated in the same commit as any rule change (see the top of this
  file).
- **Keep earlier changes when you rebuild.** When you port, rebuild or restyle a piece, first list every change made
  to it before (removed text, removed buttons, layouts, colours) and build against that list. Never fall back to an
  older version of a piece. Because otherwise decisions already made quietly come undone.
- **The first stage is "the Illumina slideshow", never "film"**, in on-screen text, identifiers, comments and commit
  messages. Because it is a slideshow the learner steps through, one slide at a time, not a film that plays.
- **Name stages by name, never by number** ("Greedy joins", "K-mer graph on phiX", key `olc`, `dbg`), here, in code
  comments and in commit messages. Because stage numbers change whenever a stage moves. The current order is
  `const stages` in `index.html`; the rail names are the TEXT keys ending in `-short`.

## Pedagogy

Put pedagogy first. Each step teaches one idea, and the visual cues stay the same across the game, so learners can
follow what changes.

### The default arc

Inside a block, stages loosely follow this arc. Bloom's levels are given in brackets (1 Remember, 2 Understand,
3 Apply, 4 Analyse, 5 Evaluate, 6 Create).

1. **Watch it modelled (1-2).** A slideshow or a worked demonstration shows the idea on a small case, with the
   learner pressing Play or Next. Example: the first Greedy joins board, where the tutorial moves a read until its
   letters line up.
2. **Do it (3).** The learner does the same thing on a board. Example: placing the remaining reads on a Greedy joins
   board.
3. **Decide from the evidence (4, sometimes 5).** The learner judges what the reads support. Examples: "Which read
   comes next?" and "Two reads fit" in Greedy joins; choosing at a fork in Forks in the graph; forcing a join and then
   weighing two reports in the Assembly report.
4. **Retrieve it.** An Active Recall stage closes the block: one question at a time, an explanation after every
   answer, and each missed question asked once more (`show_recall`). The last Active Recall goes over every block in
   order.

This is a default, not a template. The content decides the shape of a new stage or block, and stages are built and
revised with the teacher. A block may go back to watching when the picture changes (for example from letters to
k-mers), because a new representation needs modelling again. Optional Create (6) tasks are welcome where cheap, such
as writing your own line in Repeats and k to see whether a k breaks it.

Treat Bloom's levels as overlapping categories, not a ladder every stage must climb (Anderson & Krathwohl 2001). Use
them to check that a block contains a real decision, not to grade each step.

The blocks today, for orientation (`const stages` is the truth):

| Block | Stages (rail names) |
|---|---|
| Introduction | Illumina, Overview |
| Reads and quality | Paired reads, Phred scores, Trimming, Coverage |
| Greedy assembly | Greedy joins, Gaps & errors, Greedy on phiX, Active Recall |
| Kmer graph assembly | K-mers, Repeats and k, Forks in the graph, K-mer graph on phiX, Active Recall |
| Assembly report | Assembly report, Active Recall |

### Rules

Each rule has its reason. Research behind a rule is cited and listed under Sources.

- **Reach the first real decision early.** Because a long run of slides before any choice gives no sign of what the
  learner understood, and engagement alone does not predict learning; the interaction has to do the teaching
  (arXiv 2507.21090, 2025).
- **One idea per step.** Because these learners already carry genomics, bioinformatics and coding at once, and load
  added by how things are shown crowds out the idea itself (Pennell et al. 2019; Mayer).
- **Change one variable at a time.** When a stage offers two settings (k and coverage, say), let the learner vary one
  with the other fixed, and keep the earlier result in view for comparison. Because when two things change together
  the learner cannot tell which one caused the result.
- **Every block has at least one item that asks the learner to judge evidence**: which join the reads support, which
  read crosses a cut, which assembly to report. Because the question students carry into the practical is "what in
  the reads supports this assembly?", and only a judgement shows they can ask it.
- **Recall items are not all recognition.** In each Active Recall, at least one item asks the learner to use a rule on
  fresh evidence (a column of reads, a fork, a pair of reports), and wrong options must not give the answer away by
  their wording. Because using an idea on something new transfers better than picking a familiar phrase (Brame &
  Biel 2015; Pashler et al. 2007).
- **Always explain after an answer, right or wrong, and keep it low-stakes.** Because the explanation after a
  retrieval attempt is where a wrong idea gets corrected, and the game is for learning, not marks (Brame & Biel
  2015).
- **Space the retrieval.** Active Recall closes a block, the last one covers every block in order, and a later
  stage's checks may ask about an earlier block. Because recall spaced over time beats recall straight after
  learning (Brame & Biel 2015; Pashler et al. 2007).
- **Use consistent visual cues for what changes.** A colour or mark means the same thing everywhere: green where
  bases agree, red where they clash, a term and its label in the picture sharing one highlighter tint. If a familiar
  cue (an arrow, say) takes on a new meaning, say so where it changes. Because cues that show what matters help
  learners organise what they see (Mayer), and linking text to picture raised engagement, and recall too when
  combined with a slideshow layout (Zhi et al. 2019).
- **Worked example first, then fade, and say so.** Show one worked case, then let the learner do more with less help
  (boards that start with most reads placed, `preplace`, then Greedy on phiX with only the first read placed), and
  tell them when less is done for them. Because novices learn more from studied examples, and the benefit reverses
  as they gain skill (Tetzlaff et al., expertise reversal meta-analysis).
- **Predict before the reveal, but keep predictions few and optional.** Ask "what will happen?" before an animation
  or a check, then always show the explanation, whatever the answer. Because prediction prompts can raise learning
  (Hajian et al. 2021), but weaker readers and learners with little prior knowledge can do worse with them (POE and
  prior knowledge, 2024).
- **Segment: short steps the learner paces.** One step per Play or Next, with a sentence or two each where you can.
  Because learners do better when an animation comes in learner-paced pieces than as one continuous run (Mayer).
- **Put words next to, and at the same time as, the picture they describe; do not print the same words twice.**
  Labels sit on the picture, the caption changes with the motion, and on-screen text does not repeat what a label or
  the read-aloud voice already says. Because of the contiguity and redundancy principles of multimedia learning
  (Mayer; Multimedia principles review 2020).
- **Animate processes, show structures still.** Animate what changes (a cluster growing, a window sliding along a
  read); show a FASTQ record or a graph's shape as a still picture. Because animation helps most when the change
  itself is what must be learnt (Höffler & Leutner 2007; Berney & Bétrancourt 2016; Ploetzner et al. 2021).
- **Name the parts before the process that uses them.** Bold the term where it is first used and label it in the
  picture. Because learners follow a process better when they already know its parts (Mayer, pre-training).
- **Guide with the board, not with paragraphs.** Make impossible moves impossible, highlight where a piece can go, and
  give feedback on the board itself. Keep tutorial cards to a sentence or two. Because guidance built into the
  controls helps without feeling like instructions (Podolefsky et al. 2013), and a playtest showed that text-heavy
  tutorial cards were not read.
- **Concrete first, then the abstract, and make the move explicit.** Greedy joins opens with a line of Shakespeare
  before the DNA board, and says that the DNA works the same way. Because starting from the familiar helps (Fyfe et
  al. 2014), though it may transfer less than claimed (Concreteness fading critique 2020), so the move has to be
  stated, not left to the learner.
- **Show the clean case first, then the messy one, and say which is which.** Because real reads break the clean
  picture: repeats allow many walks through a graph, and errors and uneven coverage break it further (Medvedev & Pop
  2021).
- **Keep one graph convention: a k-mer is a box, and an overlap of k − 1 bases is an arrow.** Because teaching
  materials disagree on what a node is, even within one slide deck, and switching confuses novices (Galaxy assembly
  slides).
- **Never teach N50 as a score to maximise.** A longer N50 is better only when the joins are supported by reads; the
  Assembly report forces an unsupported join to show this. Because assemblers do misassemble at the N50 optimum
  (Xavier et al. 2014).
- **Points and badges are not the point.** Add game features only when they make the learner use the idea. Because
  gamification's effects on learning are small (Sailer & Homner 2020), and interaction that only holds attention
  does not teach (arXiv 2507.21090, 2025).
- **Where an idea is new, keep its stage simpler than the stages that reuse it**, even if that breaks consistency
  with them. Because the first meeting with an idea needs all the learner's attention.
- **Derive diagrams and animations from shared sequence and layout data.** Reuse the renderers and timing helpers,
  and keep coordinates that express a design choice separate from values that depend on the content. Because the
  learner can follow the same reads from letters to k-mers to graph to contigs only if they really are the same
  data (Langmead lab teaching materials; PhET Build an Atom), and a change to the data then updates every picture.
  How this is done in code is under "How the game is built".
- **Judge the game by understanding, not engagement.** If asked whether it works, propose a short concept test before
  and after a session and watching a few students think aloud. Because time on page and clicks do not show learning
  (arXiv 2507.21090, 2025).

## How the game is built

The game is one file, `index.html`, that opens offline in any browser. There is no build step, server or package
manager. The libraries are pasted into the file, each under a comment that names its version and licence, and are
never edited. Because a teacher must be able to copy one file to a lab PC and open it, with nothing to install.

From top to bottom the file holds:

- the CSS, in one `<style>`;
- the Lucide icon sprite, then the TEXT section (`<div id="words" hidden>`), which holds every word students read;
- the page's frame: the Stages menu, the stage rail, the reading and colour settings, the `#stages` box the stages
  go in, and the options at the bottom;
- Floating UI and a11y-dialog, pasted in;
- the game's own `<script>`, in parts under `// ====` banners: SETTINGS, STAGES, text helpers, random numbers and
  reads, the olc puzzles, the game (`make_game`), activities, the text editor, and building the page (`go`,
  `build_stage`, `build_activity`); it ends by calling `remake`;
- D3 v4, pasted in, last.

The pasted libraries sit on lines thousands of characters long. Never print them whole: cut each line to its first
200 characters, or search with line numbers and a little context.

### Stages and blocks

`const stages` lists the stages in the order they are played. The comment above it describes only some of the fields and
still lists a `"none"` activity that has no builder, so this list is the full one; when you add or change a field,
update this list, and the comment if you can. The fields:

- `block`: the TEXT key of a block's name (`block-olc`). A stage with a `block` starts a new block; the stages after
  it belong to that block until the next `block`.
- `name`: picks the stage's rail name and heading, the TEXT keys `<name>-short` and `<name>-title`. Stages may share
  a name: every Active Recall stage is `recall`.
- `text`: the TEXT key of the stage's opening text.
- `activity`: what fills the stage. `olc` (drag-and-drop boards) and `sequencing` (the Coverage slides) are built in
  `build_activity`; every other activity is a function listed in `builders` (`illumina`, `passage`, `paired`,
  `phred`, `trim`, `kmers`, `repeats`, `build_graph`, `debruijn`, `n50`, `recall`).
- `checks`: question keys, each shown as its own numbered card below the activity. `checks_after_activity`: true
  hides the checks and the text below the activity until the activity calls `set_checks_ready` with true.
- `points`: the TEXT key of the key points list in a box below the activity. `after`: the TEXT key of the text below
  it, often the bridge to the next stage.
- `tutorial`: true for a stage with tutorial cards; it adds a button that starts them again.
- `questions`: for an Active Recall stage, the start of its question keys (`recall-olc`).
- `puzzles`: for an `olc` stage, its boards in order. Each names its `content` (a key of `puzzles` made in
  `make_game`: `shakespeare`, `olc`, `gap`, `single`, `errors`, `whole`) and its options: the texts `intro`,
  `assemble`, `hints`, `success` and `wrong`, and `demo` (a pretend cursor places two reads), `place_first` (the
  first read starts placed), `preplace` and `leave_reads` (the board starts mostly placed), `show_depth`,
  `hide_sentence` and `timer`.
- for a `repeats` stage (Repeats and k): `line`, `ks`, `keys`, `header`, `strands`, `strand_step` and `own_line`.

The stage list, its blocks and the rail are made once from `const stages` (`sections`, `stage_buttons`,
`rail_buttons`). A block's name in the list steps through its stages. Each stage's heading shows its place in the
list, and `build_stage` numbers every step card in the activity and the checks after the stage, "n.i" (5.1, 5.2...),
in the order they appear. So never type a stage or step number into a heading, a text or a comment, and give every
step its own `tint-card step-card` with an `h3` so it is numbered. Because the numbers change whenever a stage or a
step moves, and only numbers made from the list stay right. Some older CSS comments still name stages by
number; change them to names when you touch them.

A stage is built the first time it is shown (`go` keeps `built`), so a graph knows the size of its box.
`build_stage` fills in the heading, the opening text, the activity, the checks and the text below; `build_activity`
gives back a function that shows the activity finished. `remake` makes the reads again from the genome and the seed
and starts every stage afresh.

### The text

Every word students read is a piece of HTML in the TEXT section, `<div data-key="...">`. Code holds no sentences: it
calls `words(key, values)`, which finds the piece by its `data-key`, fills in its `{placeholders}` and gives back the
HTML. A missing key shows nothing and warns "missing text" in the console. Placeholders are filled from `values` and
from `fill_values`, which holds the settings and the numbers `make_game` works out (`{copies}`, `{genome_length}`,
`{n_reads}`). Any number that comes from the data goes in as a placeholder, never typed into the text. Because a
change to a setting must change every sentence that quotes it.

- A button's label is a text too: `text_button(key, cls)`.
- Text that starts with ✔ is shown on a green card, wherever it is shown.
- A question (a stage check or an Active Recall item) is one piece: a `<p>` with the question and a `<ul>` of
  answers, the right one starting with ✔, each answer followed by its explanation in `<i>`. `show_question` shows
  the answers as buttons (shuffled when there are more than two); after any answer, the picked and the right answer
  show their explanations. A check's card heading is the text `<key>-title`.
- The text editor (Ctrl+Shift and the key left of 1, then the pencil) edits the text live and saves a table of
  edits, `text-edits.tsv`; its rows go back into the TEXT section.

How to write the words is under "Writing the words".

### Shared data, and pictures made from it

SETTINGS, at the top of the script, holds the data every stage uses, each value with a short comment:

- the genome: `phix_genome`, a 150-base stretch of phiX174 starting at `genome_from`, and the short lines cut from
  it or made up (`puzzle_lines`, `phix_kmer_line`, `repeats_line`, `default_build_line`);
- one `seed` for everything random, and an offset for each stream of random numbers (`dbg_seed_offset`,
  `puzzle_seed_offset` and the rest), so every student gets the same reads;
- coverage (`copies`, `dbg_copies`, `build_copies`, `cover_copies`), read lengths (`read_min` and `read_max`,
  `dbg_read_min` and `dbg_read_max`, `read_length`), errors (`n_errors`, `dbg_errors`) and k (`dbg_k`, `kmer_k`,
  `build_k`, `dna_ks`, `compare_k`).

`make_game` turns these into the reads and boards (`passage_reads`, `dbg_reads`, `puzzles`), each stream from
`make_random` with the seed plus its offset. Every board, graph, slide, check and number in the text is worked out
from this data, never typed in by hand. The checks in Greedy joins find their reads in the genome (`join_reads`); the
Assembly report's check builds its contigs at `compare_k` (`contigs_of`, `report`); the Illumina slideshow follows
the same short insert that Trimming cuts (`illumina_pair`).

Draw with the shared renderers (`letter_grid` for reads lined up under each other, `zoom_tiles`, `strand_row`,
`make_force_graph`) and time with the shared helpers (`sleep`, `animate_progress`, `should_animate`). Keep sizes and
positions that are a design choice in one settings object (the slideshow's `PREP_CONFIG`), apart from the values
worked out from the sequence (`flow_geometry`). When data breaks an assumption a stage teaches with (a cut no read
crosses, no room for the errors, a strand that does not spell its read), the code warns in the console with
`console.warn`. Give any new data the same check. Because a new seed or setting can quietly make a stage that no
longer shows its idea, and these warnings are what `?check` and the walk report (see "Checking and committing").

### Shared building blocks

- `make_slides(area, slides, options)`: a slideshow card with Back, Play and Continue, one slide at a time. A slide
  has its text key, a `render` function, a caption (`now`) that changes with the picture, label `boxes` on the
  picture, `steps` for a slide played in pieces, and a short version (`brief`) shown while "More detail" is off.
  Options: `title`, `card_class`, `detail_key` (adds the "More detail" switch), `replay`, `animate_first`,
  `on_finish`. It gives back `draw` and `finish`. The Illumina slideshow, Paired reads and Coverage use it.
- `make_steps(area, msg, steps, buttons, controls)`: buttons that run a stage's steps in order (chop, grow, walk).
  Each step is `{ run, clear }`; `run(gone)` does the step, stops when `gone()` turns true, and gives back false if
  the step cannot be done. Pressing a button again clears its steps and the later ones; the `controls` (k buttons,
  say) are locked while a step runs. Forks in the graph, Repeats and k and K-mer graph on phiX use it.
- Tutorial cards: `explain(box, html, target, dotted, near)` shows a card with Continue (and Back to the stage's
  earlier cards), with an arrow to each target, and gives back a promise that settles when it is closed.
  `first_time(name)` makes a card come up once; the stage remembers its cards so its restart button can show them
  again. `place_card(card, near, placed)` sets the card beside what it is about with Floating UI, and never below the
  screen; `point_arrow(card, target, cls)` draws the arrow, with a rim, again every frame as things move. Keep each
  card to a sentence or two (see the Pedagogy rules).
- Questions: `show_question` serves both stage checks and Active Recall; `show_recall` runs an Active Recall stage.
  A check that shows reads lined up is a function in `check_builders`, built on `join_check` (as `defend_check` and
  `tie_check` are).
- Boards: `make_board(area, puzzle)` draws one drag-and-drop board of an `olc` stage.
- `make_force_graph(el, height, still)`: the k-mer graph, boxes and arrows moved by D3's physics. `still` true keeps
  boxes where they are put, so overlapping letters line up. It gives back the graph `g`: add boxes and arrows with
  `add_node`, `add_link` and `join`, then `update`. Options on `g`: `frame` (the boxes the camera frames; null for the
  whole graph), `hover_zoom` (the camera zooms in around the cursor), `zoom_in`, `hover_overlaps`, `on_click`,
  `colours`. `finish(fold)` gives the finished look: arrowheads on, hover zoom and overlaps on, the whole graph
  framed, and with `fold` the boxes drift together. `walk_link` and `clear_walk` mark and clear a walk.

### Fast-forward

The "Fastforward" tick at the bottom of the page shows only while the text editor is open, like the Solve buttons
(`solve_button`). Ticking it sets `fastforward` and starts every stage afresh, and each stage calls its finish
function as it is built, so it opens finished: `sleep` waits no time, `should_animate` is false, `explain` shows no
card, and `first_time` does not use a card up. So every activity gives back a finish function that shows it finished
by the same path the learner takes, and routes its waits through `sleep` or `should_animate` and its cards through
`explain` and `first_time`. Because the teacher and the walk in `tests/` use fast-forward to see every stage
finished, and a stage that bypasses it either hangs the walk or shows a finished state the learner never sees.

## Adding to the game

Before you build, decide what the stage teaches: its one idea, where it sits in the Pedagogy arc, and the decision it
asks the learner to make. Then use the first of these that works, in this order: a stage from an existing activity, a
puzzle or activity option, a block, and only last a new activity function. Because an existing activity already works
with the stage frame, the checks, fast-forward, read aloud, `?check` and the walk, and already uses the game's cues;
a new one has to earn all of that again. Say in the commit message what time the change adds to the session.

### A stage from an existing activity

Gaps & errors (`coverage`) and Greedy on phiX (`whole`) are this kind: both reuse the Greedy joins board with their
own puzzles.

1. Write its text in the TEXT section, next to the text of the stages around it: `<name>-short` (the rail name, a
   word or two), `<name>-title` (the heading) and the opening text.
2. Add an entry to `const stages` where it belongs in the order: `name`, `text`, `activity`, and the fields that
   activity reads (the field list under "Stages and blocks"; the comment above `const stages` is partial). Add
   `block` only if the stage starts a new block.
3. Add its checks: for each, a question and its `<key>-title` in the TEXT section, and the key in `checks`. If the
   checks should wait until the activity is done, set `checks_after_activity` and make sure the activity calls
   `set_checks_ready`. A check that needs fresh evidence on screen (reads lined up, say) goes in `check_builders`.
4. Add `points`, `after` and `tutorial` if the stage needs them.
5. Put any new sequence or number in SETTINGS with a short comment, and use it in the text as a placeholder.
6. Update the block table under "The default arc".

### A puzzle or an activity option

Use an option when a stage needs an existing activity to behave a little differently. `preplace` and `leave_reads`
fade the worked example on the same board; `own_line` adds the Create task to Repeats and k.

- For an `olc` stage, add a board to its `puzzles` with a `content` and options. New content is a new entry in
  `puzzles` in `make_game` (`target`, `reads`, `rows`, `solution`), cut from SETTINGS with its own seed offset, with
  a `console.warn` if the seed gives a board that cannot teach.
- For any other activity, add a field that the activity reads from its stage entry (as `show_repeats` reads
  `own_line`), off unless the stage sets it, and explain it in the comment above `const stages`.
- One behaviour per option, named in plain snake_case words. Try every stage that uses the activity, with and
  without the option. Because an option that changes the stages that do not set it undoes decisions already made.

### A block

1. Add the block's name to the TEXT section as `block-<name>`, and set `block` on its first stage.
2. Build its stages with the recipes above, following the Pedagogy arc.
3. Close it with an Active Recall stage: `name` and `text` `recall`, `activity` `recall`, and `questions`,
   `points` and `after`. These are free names, not built from the block's name: `points` and `after` (optional) are
   TEXT keys that must exist, and `questions` is the start of the question keys. Copy the pattern of the real ones:
   Greedy assembly uses `recall-olc`, `whole-points` and `whole-next`; Kmer graph assembly uses `recall-dbg`,
   `dbg-points` and `dbg-next`; the last Active Recall uses `recall-practice` and `practice-points`, with no `after`.
   `show_recall` asks, in the order of the TEXT section, every question whose key starts with the `questions` value
   and a hyphen (`recall-olc-`), shows the explanation after each answer, asks each missed question once more, then
   shows the key points.
4. Write its questions as the `questions` value plus `-1`, `-2` and so on (`recall-olc-1`, `recall-olc-2`), in the
   question format. Follow the Pedagogy rules on recall: at least one item uses a rule on fresh evidence, and no
   wrong answer gives the right one away.
5. Add questions on the new block to the last Active Recall (`recall-practice`), which goes over every block in
   order.
6. Update the block table under "The default arc".

### A new activity function (last resort)

Write a new activity only when bending an existing one would hurt how the stage teaches, for example when the options
would make a first-meeting stage busier than its idea needs. Say why in the commit message. Then:

- Write one function, `show_<name>(area, stage, set_checks_ready)`, in the activities part next to the activities it
  is like, with a short comment above that says what the learner does. Add it to `builders` and to the `activity`
  list in the comment above `const stages`.
- Build it from the shared pieces: `make_slides`, `make_steps`, `explain`, `make_force_graph`, `letter_grid`,
  `show_question`, `text_button`. Take sequences from SETTINGS and `make_game`, and every word from `words`.
- Put each step in a `tint-card step-card` with an `h3`, so it is numbered.
- Give back a finish function, and route waits and cards through `sleep`, `should_animate`, `explain` and
  `first_time`, so fast-forward and the walk work.
- If two activities need the same behaviour, it lives in one function that both call, never in two copies. Because
  two copies drift apart, and then the same cue behaves differently in two stages.

## Code style

Code reads like the teacher's own R code, translated to JavaScript and CSS. A biology teacher must be able to read
it top to bottom and change a setting or a text without help, so readability comes before cleverness.

- **Names** are snake_case and say what the thing holds: `passage_reads`, `dbg_read_min`, `stage_buttons`,
  `error_cols`. A few older upper-case names (the slideshow's `PREP_CONFIG`) are not a pattern to copy.
- **Layout** is linear, top to bottom, in the file's parts: settings, data, activities, building the page. Settings
  that a teacher may change are plain `const` lines near the top, each with a short comment.
- **Few named functions.** Write one for a task repeated several times, or for a stage's activity; keep it short,
  define it just before the code that uses it where you can, and put a short comment above it. Small arrow
  functions inside `map`, `filter` and `forEach` are fine, and so are plain `for` loops.
- **Comments** are short, lowercase, start `//` with no space, and sit on the line directly above the step they
  explain, saying what it does or why in a few words. No comment on every line, no paragraphs in code, no doc
  blocks. A few capitalised `// ` comments in the slideshow code are older and are not the pattern.
- **Long calls** are broken over several lines, with the arguments aligned under each other.
- **Quick checks** are the game's version of printing `table(x)` after a step: a `console.log` of a few counts, and
  a `console.warn` when the data breaks an assumption.
- **Random data** (reads, cuts, errors) comes from the seeded streams (`make_random` with the seed and an offset),
  so every student gets the same; `Math.random` is only for what does not change the data, such as the tumble of
  reads or the order of answer buttons.
- **Keep it plain**: no classes, no layers of helper functions, no wrappers with many options, no meta-programming,
  no eval and no new Function.
- **CSS comments** are prose sentences that say what a rule is for and why.

Two short examples from `index.html`. First, settings: each value is a plain `const` with its unit, and the comment
above the group says why the values were picked.

```js
//reads for the de bruijn graph stage: the same genome, cut up again. Its longest repeat is 11 bases, so k of 12 or
//more gets past it; at k = 25 the stage opens with a few contigs, and more coverage (about 15) joins them into one
const dbg_copies = 6;      //coverage: how many copies of the genome are cut up
const dbg_max_copies = 15; //highest coverage on the slider
const dbg_read_min = 40;   //shortest read, in bases (the last read of a copy can be longer)
const dbg_read_max = 60;   //longest read, in bases
```

Second, the end of `make_passage_reads`: one step per line, a warning when the data cannot teach, and quick checks
printed straight after the step, as in the teacher's R.

```js
  if (!bridged) console.warn("not every cut is bridged by another read: try another seed");
  const reads = pieces.map(p => ({ copy: p.copy, start: p.start, text: genome.slice(p.start, p.end) }));
  const error_cols = add_errors(reads, n_errors, rand_int, 2);
  shuffle(reads, rand_int);

  //quick checks, shown in the browser console
  console.log("genome length:", genome.length, "reads:", reads.length, "errors:", error_cols.length);
```

## Writing the words

Text you write goes to students as it is, so write it final, in the voice of the rest of the TEXT section. Where it
lives and how numbers get into it is under "The text"; this section is how it should read.

- **Write as "we", and talk to the learner.** "We" for what we work out together ("we can't say what lies between
  them"), and "you" or a plain instruction for what the learner does on the board ("Drag the reads onto the board").
  Friendly, not chatty. Because that is the teacher's voice, and a stage in another voice reads as if someone else
  wrote it.
- **Full sentences in plain words.** "Seen", not "witnessed"; "shares a box", not "glued"; "unique", not
  "different". Because these learners meet genomics, bioinformatics and coding at once, and every unfamiliar word adds
  to what they carry (Pennell et al. 2019).
- **Explain a term where it is first used**: bold it, say what it is in one plain sentence, and label it in the
  picture (the Pedagogy rule "Name the parts before the process that uses them"). After that, use the same word every
  time: a contig is always a contig, and a k-mer is always a box. Because a second name for the same thing reads as a
  second thing.
- **Spend words on why; cut words where the picture already shows what.** The caption says what is happening during
  the motion, and the text says why it matters. Because printing what the picture or the caption already shows is the
  redundancy the Pedagogy rules warn against (Mayer).
- **Keep it short.** A stage's opening text is two to four short sentences; a tutorial card one or two; a button a
  few words; a slide a sentence or two per step, with the rest behind "More detail". Text is set at about 75
  characters a line (see "Look and interaction"), so a long paragraph becomes a tall block. Because learners do best
  with short pieces they pace themselves (Mayer, segmenting), and a playtest showed that text-heavy cards were not
  read.
- **Ask a question only where the learner is about to decide** ("This is a fork. Which one is right?"); otherwise
  state it plainly. Because a question with nothing to decide only makes the learner wait for the next sentence.
- **No labels in capitals.** Headings, buttons and labels are in sentence case, and no CSS turns student-facing text
  into capitals. Capitals are kept for names written that way (FASTQ, QUAST) and for the bases A, C, G and T. Because
  the game is set for easier reading (see "Accessibility"), and a word in capitals then always means a name or a base.
- **Feedback explains, kindly, right or wrong.** A wrong answer's explanation says why it is wrong ("No, more reads
  actually make errors easier to outvote."), and a right answer's says why it is right; neither scolds. Because the
  explanation after an answer is where a wrong idea gets corrected (see "Always explain after an answer" in the
  Pedagogy rules).
- **Names**: "the Illumina slideshow", never "film", and stages by name, never by number (see "Non-negotiables").
- **No stand-ins.** If a text must wait for the teacher, mark it `[stand-in]`, so `?check` reports it on its stage;
  never leave placeholder text unmarked.

Five before/after pairs show the voice.

- Plain words that keep the picture's convention (a k-mer is a box):
  - Before: "{kmer}" appears again: glued (×{n}).
  - After: "{kmer}" appears again, so it shares a box (×{n}).
- "We", and the idea named (overlap) instead of a roundabout description:
  - Before: No two reads share any letters, so nothing tells us which comes next.
  - After: With no overlapping sequence between reads, we can't work out how they fit together.
- The term named where it is first used, and the why spelled out:
  - Before: That's as far as these reads go. No read covers the gap, so we're left with two separate pieces
    (contigs), and we can't even tell how far apart they are or which comes first. More coverage would fill the gap.
  - After: That's as far as these reads go. No reads span the gap, so we're left with two separate pieces called
    contigs. Without overlapping reads to connect them, we can't tell what sequence lies between them. More
    coverage would help bridge the gap.
- Instructions the buttons already give, cut; the text says what to look for:
  - Before: A line with a repeat in it: "to be" appears twice. Press the three buttons in turn to chop it into
    k-mers, build the graph and walk it.
  - After: "To be" appears twice in this line. Let's see what that does to the graph.
- What the arrows and lines show, cut; the decision left in:
  - Before: A fork: {n} k-mers start with "{suffix}". The number on each arrow is how many reads hold the two k-mers
    side by side. "{pair}" is witnessed in {best} reads. In the reads, "{a}" is highlighted, and the k-mers that can
    follow it are marked with lines, as in the line above. A lower number usually means a sequencing error; "never
    witnessed" means no read has them side by side at all.
  - After: More than one k-mer could come after "{a}": {options}. Each one starts with "{suffix}", so each one fits.
    This is a fork. Which one is right?

Where a pair and the TEXT section differ, the TEXT section wins: follow the text around the stage you are writing.

## Look and interaction

The CSS comments in `index.html` say what each rule is for; keep them true when you change a rule.

- **Large screens first.** Build for desktop, laptop and tablet, and look at every change at 1024×768 and 1920×1080
  as well as the walk's sizes. Phones only need to show the content (below 721 px wide the page stacks). Tablets mean
  touch: no feature may work by hover alone (the graphs' hover zoom has the "Zoom controls" button; the notes on
  jargon also show on keyboard focus), and on a touch screen buttons with words are at least 44 px tall and icon
  buttons 36 px (the `pointer: coarse` rule). Because the workshop runs on lab PCs, laptops and tablets, and a
  hover-only feature does not exist on a touch screen.
- **Reading width.** Running text stays under about 75 characters a line (`max-width: 75ch`), in a stage column of at
  most 920 px. A stage with two panes or a board (`graph-split`, `side-by-side`, `board-wrap`, `wide-card`) widens to
  at most 1100 px, and only its cards with a pane or a board use the extra width; text cards and questions keep the
  reading width. Because lines of 50 to 75 characters read best and lines over 100 tire readers (Baymard; Dyslexia
  Scotland), and on a wider stage the text and the picture it describes end up too far apart to look between.
- **The same frame on every stage.** The page title, the Back and Next buttons above and below the stage, and the
  stage's heading box (`calc(75ch + 36px)` wide) sit in the same place on every stage, widened or not; beside the
  stage the rail and the settings share one width (`--side-w`), so the stage stays in the middle. `?check` reports
  any of these that moves. Because a frame that moves makes the learner hunt for it again on every stage.
- **Cards.** Each step is a `tint-card step-card` (soft fill, accent edge); key points are a quieter `keypoints`
  card; the stage's heading and its closing text are cards of the same style, and there is no card round the whole
  stage. The stage sits on a tinted strip between two guide lines (`.centre::before`). Pools of reads or k-mers are
  sunk a shade darker, so they do not look like somewhere to build. Because the same kind of thing looks the same on
  every stage (see "Use consistent visual cues" in the Pedagogy rules).
- **Lay out by the shape of the content.** On a large screen, a picture that answers the controls goes in the right
  pane of a `graph-split` (the text and controls on the left, the picture as tall as the window and kept in view), so
  cause and effect are in sight together. A wide picture goes under its text instead; measured on the game's
  flow-cell pictures, stacking drew them 1.3 to 1.5 times wider. Measure the drawn size of the shapes, not the size
  of the svg box. Because words next to the picture they describe help (Mayer, spatial contiguity), and a wide
  picture squeezed into a side pane is too small to read.
- **One button recipe.** Every button (`.btn`, the menu and rail buttons, the settings) is drawn by one CSS recipe
  from four values: `--b-bg`, `--b-fg`, `--b-edge` and `--b-lift`. A new kind or state of button changes only those.
  A plain button is a light fill with a soft edge; the chosen option, the current stage and the next thing to do
  are filled (`fill`, `on`, `aria-pressed`, `aria-current`); a button not usable yet keeps its words but gets a
  dashed edge, so it reads as "later", not "broken"; quiet icon buttons (read aloud, close) have no box. Icons come
  from the Lucide sprite (`icon_svg`). The reading settings are segmented controls (`.seg`, one pick per group).
  Make the next thing to do a `fill` button, as the walk in `tests/` presses those. Because one look on every stage
  tells the learner what can be pressed and what to press next.
- **The stage rail.** On any screen wider than a phone, a narrow rail of stage numbers sits at the left (names in
  hover notes, block gaps between, the current stage filled and marked `aria-current="step"`). Its menu button opens
  it as a sidebar over the page with every block and stage name; the rail keeps its width, so nothing on the page
  moves. On a phone the "Stages" button opens the same list in an a11y-dialog menu and says which stage of how many
  is shown. Keep the navigation in view: never hide it behind an icon-only menu on a large screen. Because hiding
  the navigation on desktop nearly halved how often people found it (NN/g), and content that jumps when a menu opens
  loses the learner's place.
- **Tutorial cards on screen.** A card sits beside what it is about (`place_card`), never below the screen; its arrow
  (`point_arrow`) has a rim of the panel colour so it still shows where it crosses text; a card can be dragged by its
  grip; and a card over a short graph scrolls, so its Continue button can always be reached. Because a card off the
  screen is not read, and `?check` reports one.
- **A stage opens at its top.** `go` scrolls to the top and sets `stage_opening`, so cards that come up as a stage
  opens do not scroll the page until the learner clicks, presses a key or scrolls. Because the learner should start
  at the heading, not halfway down a stage.
- **Animations play even when the device asks for reduced motion** (`reduced_motion` is false). Every animation goes
  through `should_animate` and `sleep`, so this stays one switch. Because lab PCs often have reduced motion turned on,
  and an animated process is part of what a stage teaches (see "Animate processes, show structures still").
- **Colours from the variables only.** Colours that mean something are CSS variables (`--match-*`, `--look-*`,
  `--error-*`, `--repeat-*`, the copy colours `--c0` to `--c3`, the dyes `--dye-*`, the highlighter tints
  `--link-*`, and `--accent`). Use them, never a typed colour, and look at any new picture in each palette: the
  colour-blind palettes (`data-palette` `rg` and `by`), the purple buttons (`data-accent`), the background tints
  (`data-bg`) and easier reading (`data-reading`). Colour is never the only cue: errors have a wavy underline,
  clashing letters are also underlined in the colour-blind palettes, and strands carry F and R tags. Because the
  settings only work if every picture draws from the same variables, and a cue carried by colour alone is lost to a
  colour-blind learner (WCAG 2.2, 1.4.1).
- **Libraries before hand-made widgets, each tried first.** The game uses Floating UI to place cards, a11y-dialog for
  the menu, D3 for the graph and Lucide for icons, pasted in as "How the game is built" describes. Prefer an
  established library to a widget written from scratch, but try it on a copy of the page first and look at every
  stage, and drop any library whose global styles reach the game's own buttons, cards or text. Because a library
  already handles the edge cases (focus, screen edges) that a hand-made widget gets wrong, and one that restyles the
  whole page undoes the button recipe and the cues every stage shares.

## Accessibility

What is in place, and must stay when you change or add a stage:

- **Keyboard.** Every control is a native `<button>`, so Tab, Space and Enter work. On a board each read is a tile
  with `tabindex="0"`, `role="button"` and a label ("read: ..."): Enter or Space lifts and drops it, and the arrow
  keys move it (`key_move`). A card's Continue button takes the focus, so Enter closes it; a card's grip moves with
  the keyboard too. Any new drag needs a keyboard way to do the same.
- **One focus ring** for everything that takes the keyboard (`:focus-visible`, 3 px in the accent colour).
- **Menus.** The Stages menu runs on a11y-dialog, which keeps the focus inside while it is open, closes with Esc and
  gives the focus back. The open rail closes with Esc and gives the focus back to its button. Both mark the current
  stage with `aria-current="step"`, and the rail button carries `aria-expanded`.
- **Read aloud.** `listen_button` puts a speaker beside every heading and on cards; it reads with an English voice on
  the computer, so it works offline, and pressing any button stops it. Give new headings and cards the same.
- **Messages that answer a move** (`.msg` and the like) are `aria-live="polite"`, one live region per change.
- **Pictures.** Decorative SVGs (icons, grips) are `aria-hidden="true"`; a picture that carries meaning gets
  `role="img"` and an `aria-label` from the TEXT section, or the same facts in the text beside it.
- **Reading settings**: 16 px main text; easier reading (18 px, wider letter and word spacing, line height 1.8);
  background tints (cream, peach, yellow, blue); the colour-blind palettes; purple buttons; touch sizes. They stay on
  show beside the stage, not behind a button.

Because PhET makes its simulations work with the keyboard and screen readers in the same way, with native buttons,
headings and a tab order set by teaching importance (PhET accessibility research); a11y-dialog does the menu's focus
handling, which is easy to get wrong (a11y-dialog); and 1.5 times line spacing, tinted backgrounds and short lines
help dyslexic readers (Dyslexia Scotland).

Known gaps. New code must not add to them, and fixing one when you work on that code is welcome:

- Read aloud throws when a button finds no text (`last` stays unset before `last.onend`), and it speaks each element
  as one utterance, which Chrome can cut short; it should speak one sentence at a time.
- No teardown per stage: restarting the tutorials or `remake` rebuilds stages without stopping their timers and
  ResizeObservers (the slideshow's text observer is never disconnected).
- Changing stage does not move the focus to the stage's heading or update `document.title`.
- The k-mer pool chips are spans that only a mouse can use (WCAG 2.2, 2.1.1), and the graphs have no short text
  description.
- In the slideshows the slide text and the caption are both `aria-live`, so each step is announced twice; only the
  caption should be.
- A board has no way to place a read with two clicks instead of a drag (WCAG 2.2, 2.5.7), and small controls have
  not been checked against the 24×24 px minimum (2.5.8).
- On tablets the graphs' "Zoom controls" button is the only way round the hover zoom, and it is small and easy to
  miss.

## Checking and committing

Check every change twice before you commit: the walk in `tests/` for errors and layout, and your own eyes for whether
the stage still teaches its idea, which no check can see.

### `?check`

Open the page with `?check` after its address (`index.html?check`). The tab's title starts "[check] ". From the very
start of the game's script, check mode collects into `check_log` every page error (the `error` event), every unhandled
promise rejection (also a "page error", with the reason's message), every `console.error` ("console error") and every
`console.warn` ("console warning": the data checks in SETTINGS and `make_game`, and "missing text" from `words`), and
still prints them to the console. On any
stage, type `check_page()` in the console. It gives back a list of problems, one line each, starting with the stage's
`name`:

- every page error, rejected promise, console error and console warning since the page loaded (all of them, at every
  call of `check_page` by hand; the walk reports each log line once, see "The walk");
- `[stand-in]` text in the shown stage;
- a stage heading wider than its box;
- the left and right edges of the page title, the top Back and Next row and the stage heading, where they differ
  from the first stage `check_page()` was called on;
- a tutorial card that reaches above or below the window;
- step cards that overlap.

Check mode only reports. Apart from the title, it changes nothing on the page. Without `?check`, `check_mode` is
false, none of it runs, and the page behaves exactly as it does for students; that must stay true. Any new check goes
inside `if (check_mode)` in `check_page`, only reads the page and adds lines to the list, and is never a button, never
visible to students, never a way to export data and never a special way through a stage. Because students must never
meet debug code, and a check that changes the page is testing a different page. Put a new kind of check in
`check_page`, not in the walk, so the console and the walk always agree.

### The walk

Before every commit that touches `index.html`, run both:

```sh
node tests/walk.mjs            # 1280 x 720
node tests/walk.mjs 1024 768
```

It needs Node 22 or later (for its built-in `fetch` and `WebSocket`) and Edge or Chrome in their usual Windows
places; if the browser is elsewhere, set `BROWSER` to the path of `msedge.exe` or `chrome.exe`. Each run takes about
25 seconds. It copies `index.html`, with `tests/walk_page.js` added before `</body>`, into a temporary folder (it
writes nothing into the repo), opens the copy with `?check` in a headless browser at that size, and turns on
fast-forward by clicking the Fastforward tick, as the editor does (the game's own handler then starts every stage
afresh). Then for each stage it calls `go`, presses every enabled button in tutorial cards and messages and each
`fill` button in the stage (at most twice), skips buttons whose words start with reset, back, hint, previous, next
stage, give up or assemble again, reports if it has left the stage, and adds `check_page()`'s findings. A log line
(page error, console error or console warning) is reported once for the whole walk, under the first stage that shows
it, because the walk compares the text after the stage name; if the start of a log line is changed to something
other than those three, the walk reports it at every stage again. A stage
that throws is reported and the walk goes on. It prints its size, the number of stages and clicks and the time, each
new finding, the temporary folder with screenshots of the stages that had findings, and last "N findings"; the exit
code is not zero when there are findings.

Passing means "0 findings" at both sizes. Fix a finding; never hide one by adding to the skip list or loosening a
check. If a finding is intended, tell the teacher. The walk uses the students' own path, the real buttons with
fast-forward (see "Fast-forward"); never add a test-only call that solves a stage, because then the walk passes
while the real buttons fail.

### Committing

- **Commit each checked change without asking**: one change per commit, after the walk passes at both sizes and you
  have looked at the stage. Never push or merge unless the teacher asks.
- **Commit only** `index.html`, `AGENTS.md`, `tests/` and `CLAUDE.md` if there is one, adding each file by name.
  Never `git add` `HANDOFF.md`, `TODO.md`, `docs/`, `mockups/`, `spikes/`, screenshots, `.claude/` or
  `.superpowers/`. Because those are working notes the teacher keeps out of the public repo.
- **LF line endings.** For each file you changed, `grep -c $'\r' <file>` must print 0. The repo stores files exactly
  as they are (`* -text` in `.gitattributes`), so a file saved with Windows line endings shows as changed on every
  line. On Windows, write files with LF (in Python, `open(..., newline="")`).
- **The message** is one short, plain line that names stages by name ("Greedy joins: ..."), followed where needed by
  what time the change adds to the session and, for a new activity, why an existing one would not do (see "Adding
  to the game"). End it with the co-author line your harness asks for. A rule change updates this file in the same
  commit.
- **Pushing.** When the teacher asks you to push, push the working branch's commits to `main`
  (`git push origin <branch>:main`), because the public page is built from `main`. Push nowhere else unless asked.
- **The repo is public.** No emails, personal names or student details in any committed file or commit message.

## Sources

Every source cited above, with a link, in the groups below; "Further reading" at the end lists sources no rule rests
on. Add a source here before citing it.

### Multimedia learning and animation

- Mayer, research-based principles for designing multimedia instruction (segmenting, pre-training, signalling,
  contiguity, redundancy):
  https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf
- Multimedia principles review 2020: https://pmc.ncbi.nlm.nih.gov/articles/PMC7940870
- Höffler & Leutner 2007, instructional animation versus static pictures, a meta-analysis:
  https://www.leibniz-ipn.de/en/research/publications/instructional-animation-versus-static-pictures-a-meta-analysis
- Berney & Bétrancourt 2016, animation meta-analysis:
  https://tecfa.unige.ch/perso/sandra/pdf/Earli2016_berney_betrancourt_FINAL.pdf
- Ploetzner et al. 2021, when animation helps: https://link.springer.com/article/10.1007/s11251-021-09541-w
- Zhi, Ottley & Metoyer 2019, linking text and picture: https://diglib.eg.org/handle/10.1111/cgf13719

### Practice, examples and prediction

- Anderson & Krathwohl 2001, the revised Bloom's taxonomy (book); overview by Krathwohl 2002, Theory Into Practice:
  https://doi.org/10.1207/s15430421tip4104_2
- Brame & Biel 2015, test-enhanced learning in undergraduate science: https://pmc.ncbi.nlm.nih.gov/articles/PMC4477741
- Pashler et al. 2007, IES practice guide, organizing instruction and study to improve student learning:
  https://www.govinfo.gov/app/details/GOVPUB-ED1_600-PURL-LPS117059
- Tetzlaff et al., expertise reversal meta-analysis:
  https://link.springer.com/content/pdf/10.1007/s10648-023-09745-1.pdf
- Fyfe et al. 2014, concreteness fading review: https://www.doi.org/10.1007/S10648-014-9249-3
- Concreteness fading critique 2020: https://link.springer.com/article/10.1007/s10648-020-09581-7
- Hajian et al. 2021, predict-observe-explain with just-in-time prompts: https://www.doi.org/10.12973/EU-JER.10.2.989
- POE and prior knowledge, 2024 (Frontiers in Education):
  https://frontiersin.org/journals/education/articles/10.3389/feduc.2024.1446941/pdf

### Interactive explanations, simulations and games

- Podolefsky, Moore & Perkins 2013, implicit scaffolding in PhET simulations: https://arxiv.org/pdf/1306.6544
- PhET Build an Atom, paired representations: https://phet.colorado.edu/en/simulations/build-an-atom
- Sailer & Homner 2020, gamification meta-analysis: https://link.springer.com/article/10.1007/s10648-019-09498-w
- arXiv 2507.21090, 2025, explorable explanations against static material: https://arxiv.org/html/2507.21090v1

### Learners new to bioinformatics

- Pennell et al. 2019, cognitive load in biostatistics and programming: https://lifescied.org/doi/10.1187/cbe.19-02-0041
- Carpentries instructor training, key points: https://carpentries.github.io/instructor-training/key-points.html
- Wilson, Teaching Tech Together: https://third-bit.com/t3/

### Teaching genome assembly

- Medvedev & Pop 2021, what Eulerian and Hamiltonian cycles have to do with genome assembly:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC8136698/
- Langmead lab teaching materials: https://www.langmead-lab.org/teaching.html
- Galaxy assembly slides (node conventions):
  https://training.galaxyproject.org/training-material/topics/assembly/tutorials/algorithms-introduction/slides-plain.html
- Xavier et al. 2014, whole genome mapping and misassembly at the N50 optimum:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC4118782/

### Layout, reading and accessibility

- Baymard, line length: https://baymard.com/blog/line-length-readability
- NN/g, hamburger menus on desktop: https://www.nngroup.com/articles/find-navigation-desktop-not-hamburger/
- Dyslexia Scotland, dyslexia-friendly formats: https://dyslexiascotland.org.uk/dyslexia-friendly-typed-formats
- PhET accessibility research: https://phet.colorado.edu/id/accessibility/research
- a11y-dialog: https://a11y-dialog.netlify.app
- WCAG 2.2 (1.4.1 use of colour, 2.1.1 keyboard, 2.5.7 dragging movements, 2.5.8 target size):
  https://www.w3.org/TR/WCAG22/

### Further reading

Background the rules above do not cite. If a rule starts to rest on one, cite it there and move it to its group.

- Vanderbilt Center for Teaching, retrieval practice: https://cft.vanderbilt.edu/?p=22452
- Worked-example effect: https://en.wikipedia.org/wiki/Worked-example_effect
- PhET simulations in chemistry classes: https://pubs.rsc.org/en/content/articlehtml/2013/rp/c3rp20157k
- Hohman et al. 2020, communicating with interactive articles (Distill):
  https://distill.pub/2020/communicating-with-interactive-articles/
- Bret Victor, Explorable Explanations: https://worrydream.com/ExplorableExplanations/
- Galaxy De Bruijn graph assembly tutorial:
  https://training.galaxyproject.org/training-material/topics/assembly/tutorials/debruijn-graph-assembly/tutorial.html
- Langmead, De Bruijn graph assembly notes: https://www.cs.jhu.edu/~langmea/resources/lecture_notes/17_assembly_dbg_v2.pdf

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

## Sources

Every source cited above, with a link. Add a source here before citing it.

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
- Vanderbilt Center for Teaching, retrieval practice: https://cft.vanderbilt.edu/?p=22452
- Pashler et al. 2007, IES practice guide, organizing instruction and study to improve student learning:
  https://www.govinfo.gov/app/details/GOVPUB-ED1_600-PURL-LPS117059
- Tetzlaff et al., expertise reversal meta-analysis:
  https://link.springer.com/content/pdf/10.1007/s10648-023-09745-1.pdf
- Worked-example effect: https://en.wikipedia.org/wiki/Worked-example_effect
- Fyfe et al. 2014, concreteness fading review: https://www.doi.org/10.1007/S10648-014-9249-3
- Concreteness fading critique 2020: https://link.springer.com/article/10.1007/s10648-020-09581-7
- Hajian et al. 2021, predict-observe-explain with just-in-time prompts: https://www.doi.org/10.12973/EU-JER.10.2.989
- POE and prior knowledge, 2024 (Frontiers in Education):
  https://frontiersin.org/journals/education/articles/10.3389/feduc.2024.1446941/pdf

### Interactive explanations, simulations and games

- Podolefsky, Moore & Perkins 2013, implicit scaffolding in PhET simulations: https://arxiv.org/pdf/1306.6544
- PhET simulations in chemistry classes: https://pubs.rsc.org/en/content/articlehtml/2013/rp/c3rp20157k
- PhET Build an Atom, paired representations: https://phet.colorado.edu/en/simulations/build-an-atom
- Sailer & Homner 2020, gamification meta-analysis: https://link.springer.com/article/10.1007/s10648-019-09498-w
- Hohman et al. 2020, communicating with interactive articles (Distill):
  https://distill.pub/2020/communicating-with-interactive-articles/
- arXiv 2507.21090, 2025, explorable explanations against static material: https://arxiv.org/html/2507.21090v1
- Bret Victor, Explorable Explanations: https://worrydream.com/ExplorableExplanations/

### Learners new to bioinformatics

- Pennell et al. 2019, cognitive load in biostatistics and programming: https://lifescied.org/doi/10.1187/cbe.19-02-0041
- Carpentries instructor training, key points: https://carpentries.github.io/instructor-training/key-points.html
- Wilson, Teaching Tech Together: https://third-bit.com/t3/

### Teaching genome assembly

- Medvedev & Pop 2021, what Eulerian and Hamiltonian cycles have to do with genome assembly:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC8136698/
- Langmead, De Bruijn graph assembly notes: https://www.cs.jhu.edu/~langmea/resources/lecture_notes/17_assembly_dbg_v2.pdf
- Langmead lab teaching materials: https://www.langmead-lab.org/teaching.html
- Galaxy assembly slides (node conventions):
  https://training.galaxyproject.org/training-material/topics/assembly/tutorials/algorithms-introduction/slides-plain.html
- Galaxy De Bruijn graph assembly tutorial:
  https://training.galaxyproject.org/training-material/topics/assembly/tutorials/debruijn-graph-assembly/tutorial.html
- Xavier et al. 2014, whole genome mapping and misassembly at the N50 optimum:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC4118782/

### Layout, reading and accessibility

- Baymard, line length: https://baymard.com/blog/line-length-readability
- NN/g, hamburger menus on desktop: https://www.nngroup.com/articles/find-navigation-desktop-not-hamburger/
- Dyslexia Scotland, dyslexia-friendly formats: https://dyslexiascotland.org.uk/dyslexia-friendly-typed-formats
- PhET accessibility research: https://phet.colorado.edu/id/accessibility/research
- a11y-dialog: https://a11y-dialog.netlify.app

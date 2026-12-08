# The teacher's rewrites: before -> after

## commit 781426b

### genome

**Before:**

A real genome uses only four letters (A, C, G and T); the human genome is about 3 billion (3,000,000,000) letters (bp, or base pairs) long. That's a lot, but it can get crazier. An onion, for example, has a genome size of ~16 Gbp (giga base pairs).

Imagine this {genome_name} as our genome: one long string of letters (in this case we're counting spaces and punctuation too for the sake of this analogy).

**After (teacher):**

A real genome is written using just four nucleotides, or "letters": A, C, G, and T. The human genome is approximately 3 billion base pairs (3,000,000,000 bp) long. That may sound huge, but some organisms have even larger genomes. For example, the onion genome is around 16 billion base pairs (16 Gbp), over five times larger than the human genome.

Imagine that {genome_name} represents our genome: one very long string of characters. For the purposes of this analogy, we're treating every character, including spaces and punctuation, as if it were a genetic "base".

### sequencing-one

**Before:**

To study a genome we have to "sequence" it. Sequencers process the DNA in various ways to get at the underlying genetic code, the ATCGs. We're going to be using Illumina sequencing for these examples, read more about it here (it's cool stuff, I promise). Illumina machines break the DNA into short pieces at
random and read each piece: a read. Real reads are 100–300 letters long; ours are about {read_mean}
so they fit on screen.

**After (teacher):**

To study a genome, we first need to sequence it, meaning we determine the order of its A, C, G, and T bases. Sequencing machines use various biochemical and computational tricks to reveal this underlying genetic code.

For these examples, we'll be using Illumina sequencing here (it's cool stuff, I promise). Illumina reads DNA one base at a time using fluorescent labels, allowing millions of DNA fragments to be sequenced in parallel.

Because of this, the DNA is first broken into lots of small, random pieces. Each piece is sequenced separately, producing a short sequence known as a read. Later, we'll try to reconstruct the original genome from this collection of reads.

Real Illumina reads are usually 100-300 bases long; ours are only about 24 {read_mean} letters so they fit on screen.

### seq-slide-2

**Before:**

The sequencer cuts it at random into short pieces and reads each one: reads.

**After (teacher):**

The sequencer breaks the genome into short pieces at random and reads each one. The resulting short sequences are called reads.

### seq-slide-3

**Before:**

The reads come out shuffled: {n} of them.

**After (teacher):**

The reads come out shuffled: {n} fragments, with no information about their original order.

### seq-slide-4

**Before:**

No two reads share any letters, so nothing tells us which comes next.

**After (teacher):**

With no overlapping sequence between reads, we can't work out how they fit together.

### seq-slide-5

**Before:**

With no reference genome to compare against (de novo assembly), the reads are all we
have. Every letter was read once (coverage 1), and that isn't enough.

**After (teacher):**

The reads are all we have to work with. Every letter was read only once (1× coverage), so there aren't any overlaps to guide us. Without a reference genome to compare against (de novo assembly), we can't reconstruct the original sequence.

### seq-slide-6

**Before:**

So we sequence many copies of the genome, each cut in different places.

**After (teacher):**

Instead, we sequence many copies of the genome. Because each copy is broken up randomly, the fragments start and end in different places.

### seq-slide-7

**Before:**

Now reads from different copies overlap: the same letters, read twice.

**After (teacher):**

Now reads from different copies overlap:

### seq-slide-8

**Before:**

Overlaps are how we put the reads back together. Your reads: {n_reads} of them, from
{copies} copies. Next: OLC.

**After (teacher):**

Overlaps are the clues that let us reconstruct the original sequence. Your dataset contains {n_reads} reads from {copies} copies of the genome. Next: OLC assembly.

### olc

**Before:**

One sentence from the {genome_name}, sequenced into short reads.
Drag them onto the board so letters that overlap sit in the same columns.

Overlap: find reads whose ends match. Layout: stack them.
Consensus: read down each column.



- Find a read whose start matches the end of the last one you placed.

✔ You found the overlaps, laid the reads out and read off the consensus: that's OLC.

**After (teacher):**

One sentence from the {genome_name} has been sequenced into short reads. Drag the reads onto the board so overlapping letters line up in the same columns.

Overlap: find reads that share matching sequence.Layout: arrange overlapping reads into their correct positions.Consensus: read down each column to reconstruct the original sequence.



- Find a read whose start matches the end of the last one you placed.

✔ Nice work! You found the overlaps, positioned the reads, and reconstructed the sequence. You're now an OLC assembler.

### errors

**Before:**

High coverage
Here every letter is covered by several reads. Assemble the line and see what happens where reads disagree.



- {n_errors} reads have a wrong letter. Place them anyway: the other reads outvote them.

✔ Assembled! The red letters are sequencing errors, outvoted by the other reads covering the same spot.

**After (teacher):**

High coverage
Here every letter is covered by several reads. Even when some reads contain mistakes, the correct sequence can still be recovered.



- {n_errors} reads contain an error. Place them anyway: the other reads will outvote it via consensus.

✔ Assembled! The red letters are sequencing errors, outvoted by the other reads covering the same spot.

### coverage

**Before:**

Coverage is how many reads land on each letter. The numbers under the consensus show it.
Sequencers also sometimes misread a letter. When coverage is low, two things go wrong.

**After (teacher):**

Coverage is how many times each letter has been read (covered). Sequencers can also occasionally misread a letter. When coverage is low, two problems can arise.

### coverage-gap

**Before:**

Not enough reads



- Build as much as you can. Not every read has a partner.

- You should end up with two separate pieces.

Do any of these reads really join those two pieces? Look for a true overlap.

**After (teacher):**

Not enough reads


Build as much as you can. You won't be able to connect all the reads into a single sequence. You should end up with two separate pieces.

Do any of these reads really join those two pieces? Look for a true overlap.

### coverage-gap-success

**Before:**

✔ That's as far as these reads go. No read covers the gap, so we're left with two
separate pieces (contigs), and we can't even tell how far apart they are or which comes first. More coverage would fill the gap.

**After (teacher):**

✔ That's as far as these reads go. No reads span the gap, so we're left with two separate pieces called contigs. Without overlapping reads to connect them, we can't tell what sequence lies between them. More coverage would help bridge the gap.

### coverage-single

**Before:**

Only one read



- Look at the coverage numbers under the consensus. Where do they drop to 1?

✔ Assembled, but read it again: {wrong_word}, not {right_word}. Only one read covered
that spot, so nothing could outvote the error, and nothing turned red. With low coverage, errors slip into the assembly unnoticed.

**After (teacher):**

Only one read



- Look at the coverage numbers under the consensus. Where do they drop to 1?

✔ The reads assembled successfully, but there's a mistake: {wrong_word}, not {right_word}. Only one read covered that position, so there was no way to detect or outvote the sequencing error. With low coverage, errors can slip into the assembly unnoticed.

### whole

**Before:**

Same job, whole {genome_name}: {whole_n_reads} reads. Every letter is covered by {whole_copies} reads, and a few reads have errors.



- Find a read whose start matches the end of one you've placed.

- Spread the copies over different rows: each letter should end up under {copies} reads.

✔ You assembled the whole {genome_name} by hand. Now imagine 600 million reads.

**After (teacher):**

Now assemble the whole {genome_name}: {whole_n_reads} reads. Every letter is covered by {whole_copies} reads, and a few reads contain errors.



- Find a read whose start matches the end of one you've placed.

- The finished assembly should have roughly {copies}× coverage throughout.

✔ You assembled the whole {genome_name} by hand. I respect the dedication/stubbornness. Now imagine 600 million reads.

### whole-after

**Before:**

Key points

- Sequencers give us short, overlapping reads; assembly puts them back together.

- Overlaps tell us the order, and coverage lets the majority outvote sequencing errors.

- Low coverage leaves gaps and lets errors through.

- OLC compares reads in pairs. It's intuitive, but the work explodes as the number of reads grows.

Next: De Bruijn graphs, which never compare reads in pairs.

**After (teacher):**

Key points


- Sequencers give us short, overlapping reads
- Assembly puts them back together.

- Overlaps let us reconstruct the original sequence, and coverage lets the majority outvote sequencing errors.

- Low coverage leaves gaps and lets errors through.

- OLC compares reads in pairs, which works but scales poorly.


Next: De Bruijn graphs, which avoid comparing every read against every other read.

### kmers

**Before:**

A k-mer is a run of k letters in a row. In "{kmer_example}", {kmer_4} is a 4-mer and
{kmer_3} is a 3-mer.

Slide a window k letters wide along a read, one letter at a time, and each stop gives one k-mer. Each k-mer
overlaps the next by k − 1 letters. De Bruijn assemblers chop every read into k-mers instead of comparing
whole reads.

**After (teacher):**

A k-mer is a fragment of sequence that is k letters long. The k is the length, and mer simply means a sequence fragment. In "caesar", caes and esar are both 4-mers, and aes is a 3-mer.
 
Rather than comparing entire reads with one another, De Bruijn assemblers break reads into k-mers. This lets them capture the overlap information needed for assembly much more efficiently because they allow us to keep track of overlaps without having to compare every read against every other read.
 
To get k-mers, we slide a window k letters wide along a read, one letter at a time, and each stop gives one k-mer. Each k-mer overlaps the next by k − 1 letters.

### graphs-chain

**Before:**

From k-mers to a graph
Each k-mer points to the next: the last k − 1 letters of one are the first k − 1 letters of the next.
Hover over a k-mer to see its overlaps: green with the one before,
orange with the one after. Click one to find it in the reads.

**After (teacher):**

From k-mers to a graph
Each unique k-mer becomes a box in the graph. Arrows connect k-mers whose sequences overlap. We're still using overlaps to assemble the sequence, but now we're looking for overlaps between k-mers rather than whole reads.

Hover over a k-mer to see its overlaps: green with a k-mer that can come before it, orange with one that can come after it. Click one to find it in the reads.

### compare-answer

**Before:**

A computer doing OLC checks every read against every other read.
For these {n} reads that's {pairs} pairs.

A human genome sequenced to 30× coverage with 150-letter reads gives about 600 million reads:
roughly 180,000,000,000,000,000 pairs. Even checking a billion pairs every second,
that would take about 6 years.
Real OLC assemblers use shortcuts, but the work still grows fast.
De Bruijn graphs avoid comparing reads in pairs altogether.

**After (teacher):**

In a simple OLC approach, every read has to be compared with many other reads to find overlaps. For these {n} reads, that's {pairs} possible pairs.

A human genome sequenced to 30× coverage with 150-base reads produces roughly 600 million reads: about 180,000,000,000,000,000 possible pairs. Even checking a billion pairs every second, that would still take around 6 years.Real OLC assemblers use clever shortcuts, but the number of potential comparisons still grows rapidly as datasets get larger. OLC works, but doesn't scale great.

## commit c004df8

### graphs-fork

**Before:**

A line that repeats itself
{fork_quote}. Each different k-mer is
drawn once, so repeated stretches make the graph fork and loop. Thicker arrows are joins that happen more than
once. Try a bigger k, and drag the k-mers about.

**After (teacher):**

A line that repeats itself
{fork_quote}. This line has repeats too, but they're followed by different letters each time. That creates a
fork: the graph shows every route, but not which one to take first.

Try a bigger k and see what happens to the forks.

### repeats-start

**Before:**

A line with a repeat in it: "to be" appears twice. Press the three buttons in turn to chop it into k-mers,
build the graph and walk it.

**After (teacher):**

"To be" appears twice in this line. Let's see what that does to the graph.

### repeats

**Before:**

Type a sentence, pick k and press the buttons again. The sentence is chopped into k-mers, identical k-mers
are glued together, and the graph is drawn and walked to put the sentence back together. Try k = 4, then
k = 6.

**After (teacher):**

Why the loop? Both copies of "to be" get chopped into the same k-mers, so they share the same boxes. When the
walk reaches the second "to be", it ends up back at the first.

A longer k-mer also includes some of the letters around "to be", which are different for each copy. Set k to 6
and run the steps again.

### repeats-chopped

**Before:**

{n} k-mers, {different} of them different. Now build the graph.

**After (teacher):**

{n} k-mers, {different} of them unique. Now build the graph.

### repeats-glued

**Before:**

"{kmer}" appears again: glued (×{n}).

**After (teacher):**

"{kmer}" appears again, so it shares a box (×{n}).

### repeats-ok

**Before:**

✔ Reassembled the whole sentence.

**After (teacher):**

✔ You reconstructed the whole sentence.

### repeats-loop-note

**Before:**

The walk went round and round. After "{kmer}" the arrows lead back to a
k-mer already used, so the graph spells "to be or not to be or not to be…" for ever. A De Bruijn graph only knows
which k-mers follow which, not how many times to go round a loop. Try a bigger k: once k is longer than the repeated
stretch, the loop disappears.

**After (teacher):**

We're stuck in a loop! The arrows have led back to a k-mer we've already visited, so
the graph will spell "to be or not to be or not to be…" forever.

## commit aa6825f

### repeats-k-note

**Before:**

The graph only knows which k-mer comes next, not how many times to go round the loop.
Longer k-mers can fix this: once they're longer than the repeat, each copy of "to be" gets its own boxes.

**After (teacher):**

The graph knows these sequences overlap, but it can't tell whether "to be" appears once,
twice, or more. If we use longer k-mers, the repeated copies become distinguishable. Once the k-mers are longer than
the repeat itself, each copy of "to be" gets its own boxes in the graph.

## commit b174b17

### build-fork-note

**Before:**

A fork: {n} k-mers start with "{suffix}". The number on each arrow is how
many reads hold the two k-mers side by side. "{pair}" is witnessed in {best} reads. In the reads, "{a}"
is highlighted, and the k-mers that can follow it are marked with lines, as in the line above. A lower number usually means a sequencing error; "never witnessed" means no read has
them side by side at all.

**After (teacher):**

More than one k-mer could come after "{a}": {options}. Each one starts with
"{suffix}", so each one fits. This is a fork. Which one is right?

### build-fork-reads-note

**Before:**

The same k-mers in the reads: each arrow points at "{suffix}" in a read.
The orange line under it runs on to the end of one of the {n} k-mers that start with "{suffix}"; the green
line over it marks the k-mer that ends with it, most often "{a}". The number on each arrow in the graph
counts the reads that hold both side by side.

**After (teacher):**

The reads can help. The number on each arrow is how many reads have those two
k-mers one after the other. More reads means more support.

### build-real-note

**Before:**

This is the whole graph: your path in green, and every other k-mer and overlap
in the pool faded. A real assembler builds all of this first, joining every overlap whether or not a read
witnessed it, and throws away rare k-mers (errors). Where the graph still forks, it stops and reports separate
pieces (contigs). Read counts like the ones you used are extra information that some assemblers use later
to untangle repeats.

**After (teacher):**

This is the whole graph: your path in green, and every other k-mer and overlap
in the pool faded. A real assembler builds all of this first, joining every overlap whether or not a read
has it, and throws away rare k-mers (errors). Where the graph still forks, it stops and reports separate
pieces (contigs). Read counts like the ones you used are extra information that some assemblers use later
to untangle repeats.

### build-legend-n

**Before:**

witnessed {n}×

**After (teacher):**

seen {n}×

### build-legend-0

**Before:**

never witnessed

**After (teacher):**

never seen

### build-never-note

**Before:**

"{b}" overlaps "{a}", so the graph joins them, but no read has
them side by side: never witnessed. That's because a De Bruijn graph is built in two steps. First, every
k-mer is joined to every k-mer it overlaps. Then a path is walked through the graph, following the arrows the reads
witness most.

**After (teacher):**

"{b}" overlaps "{a}", so the graph joins them, but no read has
them side by side: never seen. That's because a De Bruijn graph is built in two steps. First, every
k-mer is joined to every k-mer it overlaps. Then a path is walked through the graph, following the arrows with the
most support.

## commit 304e80c

### genome

**Before:**

A real genome is written using just four nucleotides, or "letters": A, C, G, and T. The human genome is approximately 3 billion base pairs (3,000,000,000 bp) long. That may sound huge, but some organisms have even larger genomes. For example, the onion genome is around 16 billion base pairs (16 Gbp), over five times larger than the human genome.

Imagine that {genome_name} represents our genome: one very long string of characters. For the purposes of this analogy, we're treating every character, including spaces and punctuation, as if it were a genetic "base".

**After (teacher):**

A real genome is written using just four nucleotides, or "letters": A, C, G, and T. The human genome is approximately 3 billion base pairs (3,000,000,000 bp) long. That may sound huge, but some organisms have even larger genomes. For example, the onion genome is around 16 billion base pairs (16 Gbp), over five times larger than the human genome.

Imagine that this {genome_name} represents our genome: one very long string of characters. For the purposes of this analogy, we're treating every character, including spaces and punctuation, as if it were a genetic "base".

### sequencing-one

**Before:**

To study a genome, we first need to sequence it, meaning we determine the order of its A, C, G, and T bases. Sequencing machines use various biochemical and computational tricks to reveal this underlying genetic code.

For these examples, we'll be using Illumina sequencing here (it's cool stuff, I promise). Illumina reads DNA one base at a time using fluorescent labels, allowing millions of DNA fragments to be sequenced in parallel.

Because of this, the DNA is first broken into lots of small, random pieces. Each piece is sequenced separately, producing a short sequence known as a read. Later, we'll try to reconstruct the original genome from this collection of reads.

Real Illumina reads are usually 100-300 bases long; ours are only about 24 {read_mean} letters so they fit on screen.

**After (teacher):**

To study a genome, we first need to sequence it, meaning we determine the order of its A, C, G, and T bases. Sequencing machines use various biochemical and computational tricks to reveal this underlying genetic code.

For these examples, we'll be using Illumina sequencing; read more about it here (it's cool stuff, I promise). Illumina reads DNA one base at a time using fluorescent labels, allowing millions of DNA fragments to be sequenced in parallel.

Because of this, the DNA is first broken into lots of small, random pieces. Each piece is sequenced separately, producing a short sequence known as a read. Later, we'll try to reconstruct the original genome from this collection of reads.

Real Illumina reads are usually 100-300 bases long; ours are only about {read_mean} letters so they fit on screen.

## commit f9c46ee

### page-sub

**Before:**

How a sequencer's short reads are put back together into a genome.

**After (teacher):**

Short-read genomic assembly with Shakespeare

### own-text-used

**Before:**

✔ Every stage now uses your text.

**After (teacher):**

✔ Your custom text is now used across the game

### errors

**Before:**

High coverage
Here every letter is covered by several reads. Even when some reads contain mistakes, the correct sequence can still be recovered.



- {n_errors} reads contain an error. Place them anyway: the other reads will outvote it via consensus.

✔ Assembled! The letters with a wavy line are sequencing errors, outvoted by the other reads covering the same spot.

**After (teacher):**

High coverage
Here every letter is covered by several reads. Even when some reads contain mistakes, the correct sequence can still be recovered.



- {n_errors} reads contain an error. Place them anyway: the other reads will outvote it via consensus.

✔ You've assembled the sequence! The wavy lines mark sequencing errors in individual reads. Other reads cover the same positions, so the correct letters outvote the errors in the consensus.

### coverage-gap

**Before:**

Not enough reads


Build as much as you can. You won't be able to connect all the reads into a single sequence. You should end up with two separate pieces.

Do any of these reads really join those two pieces? Look for a true overlap.

**After (teacher):**

Not enough reads


Build as much as you can. You won't be able to connect all the reads into a single sequence. You should end up with two separate pieces.

Look at the join between the two pieces. Can you find a read that actually covers it?

### coverage-single

**Before:**

Only one read



- Look at the coverage numbers under the consensus. Where do they drop to 1?

✔ The reads assembled successfully, but there's a mistake: {wrong_word}, not {right_word}. Only one read covered that position, so there was no way to detect or outvote the sequencing error. With low coverage, errors can slip into the assembly unnoticed.

**After (teacher):**

Only one read



- Look below the consensus. Where does the coverage drop to 1 read?

✔ The reads assembled successfully, but there's a mistake: {wrong_word}, not {right_word}. Only one read covered that position, so there was no way to detect or outvote the sequencing error. With low coverage, errors can slip into the assembly unnoticed.

### demo-3

**Before:**

That's one column out. Where reads overlap, the letters in each column must be the same:
these ones don't agree. (If only some
reads agree, the letters are this colour.)

**After (teacher):**

Completely mismatched letters are this colour. Partial agreements are this colour.

### demo-5

**Before:**

The consensus reads down each column of the board and keeps the letter most reads agree
on, so it spells the sentence as far as the reads reach. Your turn: place the rest of the reads.

**After (teacher):**

The consensus reads down each column of the board and keeps the letter most reads agree on, so it spells the sentence as far as the reads reach.

Your turn: place the remaining reads.

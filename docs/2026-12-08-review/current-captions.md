# Current text of each key (to rewrite)

### film-title
Illumina sequencing

### film-short
Illumina

### film
<p>A real genome is written using just four nucleotides, or "letters": A, C, G, and T. The human genome is approximately 3 billion base pairs (3,000,000,000 bp) long. That may sound huge, but some organisms have even larger genomes. For example, the onion genome is around 16 billion base pairs (16 Gbp), over five times larger than the human genome.</p><p>[stand-in] To read a genome, a sequencer copies short pieces of it and reads them one letter at a time. Press Continue to see how.</p>

### sequencing-title
[stand-in] Sequencing the speech

### block-dna
Real DNA

### dna-overlaps-title
Overlaps in real DNA

### dna-overlaps-short
DNA overlaps

### dna-overlaps
<p>[stand-in] These six reads come from the first 30 bases of phiX174, a small virus that Illumina adds to every run as a check. Some reads came off the other strand: turn them round before they will fit.</p>

### dna-assemble
[stand-in] Line the reads up so every column agrees. Turn a read round if its letters clash everywhere.

### dna-hints
<ul><li>[stand-in] Start with read 1. Find a read whose start matches its end.</li><li>[stand-in] Reads 2 and 5 came off the other strand: turn them round first.</li></ul>

### dna-success
[stand-in] ✔ All six reads agree. Look at the coverage: one base was read only once, so an error there could not be outvoted.

### dna-wrong
[stand-in] Check each read's strand and its place: every letter in a column should agree.

### dna-kmers-title
K-mers in real DNA

### dna-kmers-short
DNA k-mers

### dna-kmers
<p>[stand-in] DNA has only four letters, so short stretches turn up again by chance. Chop these 24 bases of phiX174 into k-mers and see what happens to the graph.</p>

### dna-kmers-more
<p>[stand-in] With only four letters, a short k-mer such as TTTC can appear twice just by chance. Both copies share one box, so the graph loops. Real assemblers use k-mers of 21 letters or more, so that most of them are found only once in a genome.</p>

### dna-kmers-chop
1. Chop into k-mers ▶

### dna-kmers-grow
2. Build the graph ▶

### dna-kmers-walk
3. Walk the graph ▶

### dna-kmers-thick-note
[stand-in] This arrow is thicker: TTTC is followed by the same letter in both places it appears.

### dna-kmers-loop-note
[stand-in] A loop! TTTC appears twice, so the walk comes back to a box it has already visited.

### dna-kmers-contigs-note
[stand-in] So the assembler stops at the repeat and reports separate contigs.

### dna-kmers-k-note
[stand-in] In English, a repeat is usually a word or phrase. In DNA, short k-mers repeat just by chance, because there are only 4 letters to choose from.

### dna-kmers-rerun-note
[stand-in] Try k = 6, then run the three steps again.

### dna-kmers-longer-note
[stand-in] No loop: with {k}-letter k-mers, nothing in this stretch appears twice.

### phred
<p>How sure was the sequencer about each letter? A <b>Phred score</b> gives the estimated chance that a base call is wrong. Every increase of 10 means a tenfold drop in that chance. Click a base in R2 to see its score.</p>

### phred-show-chars
[stand-in] Show them as a FASTQ file does ▶

### phred-chars
<p>[stand-in] A FASTQ file doesn't store these numbers. It stores one character per base instead, from a fixed table: the score plus 33 gives the character's code. The same bases now show their characters.</p>

### recall-practice-6
<p>[stand-in] A read's letters clash with every other read wherever you put it. What could be wrong?</p>
    <ul><li>✔ It came off the other strand. <i>Turn it round (reverse complement) and it may fit.</i></li>
    <li>It is from a different genome. <i>Possible, but first check the other strand: reads come from both.</i></li></ul>

### recall-practice-7
<p>[stand-in] Why do real assemblers use k-mers of 21 letters or more, not 4?</p>
    <ul><li>✔ Short k-mers turn up many times in DNA by chance. <i>With only four letters, a 4-mer is found every few hundred bases.</i></li>
    <li>Longer k-mers are faster to count. <i>Speed isn't the reason: short k-mers aren't unique, so the graph tangles.</i></li></ul>

### practice-points
<ul><li>Read pairs can link contigs across a gap.</li><li>Phred scores estimate the chance a base call is wrong.</li><li>N50 measures contiguity. Check read support for joins.</li><li>A real transcript can have low coverage.</li><li>[stand-in] DNA reads come from both strands, so an assembler checks each read and its reverse complement.</li><li>[stand-in] With four letters, short k-mers repeat by chance: real k is 21 or more.</li></ul>

# For reference only (do not rewrite): the Shakespeare repeats cards and paired-read captions

### repeats-start
<p>"To be" appears twice in this line. Let's see what that does to the graph.</p>

### repeats
<p>Why the loop? Both copies of "to be" get chopped into the same k-mers, so they share the same boxes. When the
       walk reaches the second "to be", it ends up back at the first. The assembler can't be sure what comes next, so it
       gives you separate contigs instead of the whole sentence.</p>
    <p>A longer k-mer also includes some of the letters around "to be", which are different for each copy. Set k to 6
       and run the steps again.</p>

### repeats-thick-note
This arrow is thicker because "to be" appears twice, so we've seen these two k-mers next
    to each other twice. The more often we see a connection, the more support it has.

### repeats-loop-note
We're stuck in a loop! The arrows have led back to a k-mer we've already visited, so
    the graph could spell "to be or not to be or not to be…" forever.

### repeats-contigs-note
So a real assembler doesn't guess. It stops where the path forks and gives you the
    pieces it's sure of, as separate contigs. Both pieces are right, but because "to be" is repeated, nothing in the graph
    says how they fit together. This is why <b>repeats make genomes so hard to assemble</b>.

### repeats-k-note
The graph knows these sequences overlap, but it can't tell whether "to be" appears once,
    twice, or more. If we use longer k-mers, the repeated copies become distinguishable. Once the k-mers are longer than
    the repeat itself, each copy of "to be" gets its own boxes in the graph.

### repeats-rerun-note
Let's try it. Scroll up, change k to <b>6</b>, then run the three steps again.

### repeats-longer-note
<p>No loop this time! These k-mers are {k} letters long and "to be" is only 5, so no
    k-mer appears twice and there's only one way through.</p>
    <p>So why not always use long k-mers? <b>A k-mer can't be longer than a read</b>, and real repeats often are. Longer
    k-mers also mean fewer from each read, so each connection has less support, and each sequencing error ruins more of
    them.</p>

### paired
<p>In the Shakespeare assembly, every read faced the same way. With <b>paired-end sequencing</b>, we read a DNA fragment from both ends. To look for an overlap on the board, we first need to put the two reads in the same orientation.</p>

### pair-step-r2
A primer binds near the free end of every reverse strand so the sequencer can record <b>Read 2</b> one base at a time from the fragment’s other end. The reads appear one below the other, but their letters differ because they come from complementary strands read in opposite directions.

### pair-film-flip
To put Read 2 in the same orientation as Read 1, we first reverse the order of its bases. We then replace each base with its partner, swapping A with T and C with G. The resulting sequence is called the <b>reverse complement</b>.

### recall-practice-1
<p>Two mates land uniquely on either side of a repeat, with the expected orientation and distance. What do they tell you?</p>
    <ul><li>✔ The flanks are likely linked. <i>The pair supports the join even if its reads don't cover the middle.</i></li>
    <li>Every base in the gap is known. <i>The mates only give the sequence at their ends.</i></li></ul>

### recall-practice-5
<p>One base has Q20 and another has Q30. Which has the smaller estimated chance of being wrong?</p>
    <ul><li>Q20. <i>A score of Q20 means an estimated 1% chance of error.</i></li>
    <li>✔ Q30. <i>A score of Q30 means an estimated 0.1% chance of error.</i></li></ul>


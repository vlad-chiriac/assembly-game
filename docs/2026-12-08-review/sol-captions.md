### film-title
Illumina sequencing

### film-short
Illumina

### film
<p>A real genome is written using just four nucleotides, or "letters": A, C, G, and T. The human genome is approximately 3 billion base pairs (3,000,000,000 bp) long. That may sound huge, but some organisms have even larger genomes. For example, the onion genome is around 16 billion base pairs (16 Gbp), over five times larger than the human genome.</p><p>Illumina reads short pieces of DNA one base at a time. Press Continue to see how the pieces are prepared and read from both ends.</p>

### sequencing-title
Sequencing the speech

### block-dna
Real DNA

### dna-overlaps-title
Overlaps in real DNA

### dna-overlaps-short
DNA overlaps

### dna-overlaps
<p>These six reads come from the first 30 bases of phiX174, a small virus used as a control in Illumina sequencing. Some reads came from the opposite strand, so you'll need to reverse-complement them to match their overlaps.</p>

### dna-assemble
Drag the reads onto the board so that overlapping bases line up in the same columns.

### dna-hints
<ul><li>Start with read 1. Look for a read that starts with the same bases that read 1 ends with.</li><li>Reads 2 and 5 came from the opposite strand. Use Reverse-complement read on each one.</li></ul>

### dna-success
✔ All six reads fit. Only one read covers base 18, so there is no second read to check it against.

### dna-wrong
Check where the reads overlap. If a read clashes across the overlap, try its reverse complement or move it to a different column.

### dna-kmers-title
K-mers in real DNA

### dna-kmers-short
DNA k-mers

### dna-kmers
<p>Start with 24 bases of phiX174 and chop them into 4-mers. Watch what happens to the graph when the same four bases turn up twice.</p>

### dna-kmers-more
<p>With only four bases to choose from at each position, there are just 256 possible 4-mers. Real assemblers often use k-mers of 21 bases or more because longer sequences are less likely to recur by chance.</p>

### dna-kmers-chop
1. Chop into k-mers ▶

### dna-kmers-grow
2. Build the graph ▶

### dna-kmers-walk
3. Walk the graph ▶

### dna-kmers-thick-note
A thicker arrow means the same connection was counted more than once.

### dna-kmers-loop-note
Both copies of TTTC share a box. The walk returns to that box when it reaches the second copy.

### dna-kmers-contigs-note
The graph leaves more than one way to walk through the repeat. The assembler reports the stretches it can follow unambiguously as separate contigs.

### dna-kmers-k-note
In the speech, we recognised a repeat as a word or phrase. In DNA, four bases can match by chance.

### dna-kmers-rerun-note
Set k to 6 and run the three steps again.

### dna-kmers-longer-note
Each {k}-mer occurs just once in this stretch. The walk now spells the whole sequence.

### phred
<p>Each base in Read 2 has a <b>Phred score</b>. A higher score means a smaller estimated chance that the base was read incorrectly. An increase of 10 makes that chance ten times smaller. Click a base to see its chance of error.</p>

### phred-show-chars
Show FASTQ characters ▶

### phred-chars
<p>FASTQ stores one quality character per base. The table shows how each Phred score maps to a character. In the FASTQ record, each character lines up with its base on the sequence line.</p>

### recall-practice-6
<p>A read clashes with the others wherever you place it. What should you check first?</p>
<ul><li>✔ Whether it came from the opposite strand. <i>Try its reverse complement to see if the bases line up.</i></li>
<li>Whether it has a single sequencing error. <i>A single mistake would cause a mismatch at just one position in an otherwise matching overlap.</i></li></ul>

### recall-practice-7
<p>Why do assemblers often use k-mers of 21 bases or more?</p>
<ul><li>✔ Longer k-mers are less likely to repeat by chance. <i>With only four possible bases at each position, the same 4-mer can occur in many places and create extra routes through the graph.</i></li>
<li>Longer k-mers give us more k-mers per read. <i>A longer window fits in fewer positions along the same read.</i></li></ul>

### practice-points
<ul><li>Read pairs can link contigs across a gap.</li><li>Phred scores estimate the chance a base call is wrong.</li><li>N50 measures contiguity. Check read support for joins.</li><li>A real transcript can have low coverage.</li><li>Reads can come from either strand, so check both a read and its reverse complement for overlaps.</li><li>Short k-mers often repeat by chance in DNA. Assemblers commonly use k-mers of 21 bases or more.</li></ul>

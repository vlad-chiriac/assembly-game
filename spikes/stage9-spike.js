//THROWAWAY SPIKE: stage 9 drawn with the stage 6-8 graph code (make_force_graph), in the 6-8 order:
//controls, sequence, reads, pool, message, spelled, graph, note. spike_merged (set by each html) keeps stage 9's
//sliders, boxes sized by count, purple fork edges and the passage as plain text with purple marks

//the passage as plain text, with every place a piece of text occurs marked (merged version)
function draw_marks(box, text) {
  box.textContent = "";
  let at = 0;
  if (text) find_all(genome, text).forEach(i => {
    if (i < at) return;
    box.append(genome.slice(at, i));
    const m = document.createElement("mark");
    m.textContent = genome.slice(i, i + text.length);
    box.append(m);
    at = i + text.length;
  });
  box.append(genome.slice(at));
}
//a clicked k-mer also marks the plain-text passage
const old_pick_kmer = pick_kmer;
pick_kmer = (sec, km) => {
  old_pick_kmer(sec, km);
  sec.querySelectorAll(".passage-text").forEach(p => draw_marks(p, sec.dataset.km));
  sec.querySelectorAll(".dbg-contigs span").forEach(s => s.classList.toggle("on", !!sec.dataset.km && s.dataset.text === sec.dataset.km));
};

function show_dbg_spike(area) {
  const step_names = ["1. The k-mers", "2. Join every overlap", "3. Weigh by the reads", "4. Merge into contigs"];
  const step_buttons = `<div class="choice">${step_names.map((t, i) => `<button class="btn" data-step="${i}">${t}</button>`).join("")}</div>`;
  //merged: the sliders stay in the sticky bar; the step buttons sit just above the graph, under the step's heading
  const controls = spike_merged ?
    `<div class="dbg-sticky"><div class="dbg-controls">
       <label>k = <input type="range" class="k-slider" min="2" max="${dbg_read_max}" value="${dbg_k}"> <b class="k-val"></b></label>
       <label>coverage <input type="range" class="cov-slider" min="1" max="10" value="${dbg_copies}"> <b class="cov-val"></b></label>
       <label><input type="checkbox" class="hide-once" checked> hide k-mers seen once</label></div></div>` :
    `<div class="choice">k = ${[3, 4, 5, 6, 8, 10, 12].map(k => `<button class="btn" data-k="${k}">${k}</button>`).join("")}</div>
     <div class="choice">coverage = ${[1, 2, 4, 6, 10].map(c => `<button class="btn" data-c="${c}">${c}×</button>`).join("")}
       <button class="btn hide-once on">hide k-mers seen once</button></div>
     ${step_buttons}`;
  area.innerHTML = `${controls}
    <div class="label">${words("label-sequence")}</div>
    ${spike_merged ? `<div class="sentence passage-text"></div>` : `<div class="sentence grid"><div class="letters seq"></div></div>`}
    <div class="label reads-label"></div><div class="spike-reads"></div>
    <div class="label">${words("label-pool")}</div><div class="kpile spike-pool"></div>
    <div class="msg ask"></div>
    ${spike_merged ? "" : `<div class="label">${words("label-spelled")}</div><div class="sentence grid spelled-list"></div>`}
    <div class="step-text"></div>
    ${spike_merged ? step_buttons : ""}
    <div class="arrow-legend">${words("build-legend-label")}
      ${[1, 2, 3].map(w => `<span>${legend_line(arrow_width(w))}${words("build-legend-n", { n: w })}</span>`).join("")}
      <span>${legend_line(1, true)}${words("build-legend-0")}</span></div>
    <div class="fg"></div><p class="graph-note"></p>
    <div class="contigs-part" hidden><div class="label">${words("dbg-contigs-label")}</div><div class="dbg-contigs"></div></div>`;
  const pile = area.querySelector(".kpile");
  const msg = area.querySelector(".msg");
  const graph = area.querySelector(".fg");
  const spelled_list = area.querySelector(".spelled-list");
  let k = dbg_k;
  let copies = dbg_copies;
  let hide_once = true;
  let step = 0;
  let reads = dbg_reads;
  let counts = new Map();
  let pair_counts = new Map();

  //the passage: a letter grid (6-8) or plain text (merged)
  if (spike_merged) draw_marks(area.querySelector(".passage-text"), null);
  else make_letters(area.querySelector(".seq"), genome);

  //the reads, as small letter boxes with their errors underlined
  function show_reads() {
    area.querySelector(".reads-label").textContent = `Reads: ${reads.length} (${copies} copies of the passage)`;
    const box = area.querySelector(".spike-reads");
    box.innerHTML = "";
    reads.forEach(r => {
      const col = document.createElement("div");
      col.className = "rcol";
      col.innerHTML = `<div class="letters"></div>`;
      box.appendChild(col);
      const cells = col.querySelector(".letters");
      make_letters(cells, r);
      const fix = fix_of(r, genome);
      if (fix) [...cells.children].forEach((c, j) => {
        if (r[j] === fix[j]) return;
        c.classList.add("err");
        c.title = words("error-title", { fix: show(fix[j]) });
      });
    });
  }

  //the pool: one chip per different k-mer, with its count; k-mers seen once faded when they are hidden in step 4
  function show_pool() {
    pile.innerHTML = "";
    [...counts.keys()].sort((a, b) => genome.indexOf(a) - genome.indexOf(b)).forEach(km => {
      const t = add_to_pile(pile, km, false);
      const c = counts.get(km);
      t.count = c;
      t.innerHTML = chip_letters(km) + (c > 1 ? `<span class="n">×${c}</span>` : "");
      const fix = fix_of(km, genome);
      if (fix) { t.classList.add("err"); t.title = words("error-title", { fix: dots(fix) }); }
      t.classList.toggle("faded", hide_once && step === 3 && c === 1);
    });
  }

  //where a k-mer starts: near its place in the passage (reading order), wrapped into rows
  const spot = text => {
    let at = genome.indexOf(text);
    if (at < 0) at = Math.max(0, genome.indexOf(text.slice(0, -1)));
    return { x: 40 + (at % 40) * 26, y: 40 + Math.floor(at / 40) * 70 };
  };

  //contigs (step 4): drop k-mers seen once (if hidden), keep joins seen in the reads, merge unbranched runs
  function contigs_of() {
    const kept = [...counts.keys()].filter(km => !hide_once || counts.get(km) > 1);
    const kmers = kept.map(km => ({ text: km, count: counts.get(km), outs: [], ins: [] }));
    const by_start = new Map();
    kmers.forEach(n => { const p = n.text.slice(0, -1); if (!by_start.has(p)) by_start.set(p, []); by_start.get(p).push(n); });
    const links = [];
    kmers.forEach(a => (by_start.get(a.text.slice(1)) || []).forEach(b => {
      const w = pair_counts.get(a.text + b.text.slice(-1)) || 0;
      if (a !== b && w > 0) { links.push({ a: a, b: b, w: w }); a.outs.push(b); b.ins.push(a); }
    }));
    const carries_on = n => n.ins.length === 1 && n.ins[0].outs.length === 1 && n.ins[0] !== n;
    const used = new Set();
    const paths = [];
    function walk(start) {
      const path = [start];
      used.add(start);
      let cur = start;
      while (cur.outs.length === 1 && carries_on(cur.outs[0]) && !used.has(cur.outs[0])) {
        cur = cur.outs[0];
        path.push(cur);
        used.add(cur);
      }
      paths.push(path);
    }
    kmers.filter(n => !carries_on(n)).forEach(walk);
    kmers.filter(n => !used.has(n)).forEach(walk);
    const contigs = paths.map(path => {
      const c = { text: spell(path.map(n => n.text)), first: path[0], last: path[path.length - 1],
                  count: Math.round(path.reduce((s, n) => s + n.count, 0) / path.length) };
      path.forEach(n => { n.contig = c; });
      return c;
    });
    const contig_links = links.filter(l => l.a === l.a.contig.last && l.b === l.b.contig.first)
      .map(l => ({ a: l.a.contig, b: l.b.contig, w: l.w }));
    return { contigs: contigs, links: contig_links, hidden: counts.size - kept.length };
  }

  //step 4 (merged): the contigs as chips under the graph, longest first, as in the original stage 9; hovering one
  //finds it in the passage and the graph, clicking keeps it lit (click again to let go)
  function show_contig_chips(sorted) {
    const box = area.querySelector(".dbg-contigs");
    const sec = area.closest("section");
    box.innerHTML = "";
    sorted.forEach(c => {
      const s = document.createElement("span");
      const fix = fix_of(c.text, genome);
      s.innerHTML = fix ? read_with_errors(c.text, fix) : esc(dots(c.text));
      s.dataset.text = c.text;
      s.addEventListener("mouseenter", () => preview(c.text));
      s.addEventListener("mouseleave", () => preview(null));
      s.addEventListener("click", () => pick_kmer(sec, c.text));
      box.appendChild(s);
    });
  }
  //a hovered contig, or else whatever is clicked
  function preview(text) {
    const shown = text || area.closest("section").dataset.km || null;
    draw_marks(area.querySelector(".passage-text"), shown);
    if (graph.graph) graph.graph.select(shown ? n => n.km === shown : null);
  }

  //draw the graph for the current step with the 6-8 graph code
  function draw_graph() {
    const fg = make_force_graph(graph, graph_height);
    fg.error_of = km => fix_of(km, genome);
    fg.hover_overlaps = true;
    const nodes = new Map();
    //one box per k-mer (or contig); merged: sized by its count, as in stage 9
    const add = (text, count) => {
      const s = spot(text);
      const n = fg.add_node(text, s.x, s.y);
      n.pull = 0.06;
      n.count = count;
      if (spike_merged) {
        n.size = Math.min(24, 10 + 2.5 * Math.sqrt(count));
        n.w = text.length * n.size * 0.62 + 10;
        n.h = n.size + 10;
      }
      nodes.set(text, n);
      return n;
    };
    let status = "";
    if (step < 3) {
      counts.forEach((c, km) => add(km, c));
      if (step > 0) nodes.forEach(a => nodes.forEach(b => {
        if (a === b || a.km.slice(1) !== b.km.slice(0, -1)) return;
        fg.add_link(a, b, step === 1 ? 1 : pair_counts.get(a.km + b.km.slice(-1)) || 0);
      }));
    } else {
      const as = contigs_of();
      as.contigs.forEach(c => { const n = add(c.text, c.count); c.node = n; });
      as.links.forEach(l => fg.add_link(l.a.node, l.b.node, l.w));
      //what the graph spells: every contig, longest first, as a letter grid
      const sorted = as.contigs.slice().sort((a, b) => b.text.length - a.text.length);
      if (spike_merged) show_contig_chips(sorted);
      else {
        spelled_list.innerHTML = sorted.map(() => `<div class="letters"></div>`).join("");
        [...spelled_list.children].forEach((box, i) => draw_spelled(box, sorted[i].text, sorted[i].text.length));
      }
      status = words("dbg-step4-status", { contigs: as.contigs.length, longest: sorted.length ? sorted[0].text.length : 0, hidden: as.hidden });
    }
    if (step < 3 && spelled_list) spelled_list.innerHTML = "";
    area.querySelector(".contigs-part").hidden = !spike_merged || step < 3;
    //forks: more than one arrow in or out (merged: purple box edge, as in stage 9)
    const n_in = new Map(), n_out = new Map();
    fg.links.forEach(l => { n_out.set(l.source, (n_out.get(l.source) || 0) + 1); n_in.set(l.target, (n_in.get(l.target) || 0) + 1); });
    const forks = fg.nodes.filter(n => (n_in.get(n) || 0) > 1 || (n_out.get(n) || 0) > 1);
    if (spike_merged) forks.forEach(n => { n.cls = "fork"; });
    if (step === 0) status = words("dbg-step1-status", { kmers: nodes.size, n: reads.length });
    if (step === 1) status = `${nodes.size} k-mers, ${fg.links.length} arrows, ${forks.length} forks.`;
    if (step === 2) {
      const seen = fg.links.filter(l => l.weight > 0);
      status = words("dbg-step3-status", { seen: seen.length, links: fg.links.length, unseen: fg.links.length - seen.length,
                                           max: Math.max(0, ...fg.links.map(l => l.weight)) });
    }
    msg.innerHTML = status;
    fg.update();
    //weights here run much higher than in stages 6-8: arrows thicken more gently; merged: box and letter size
    const restyle = () => {
      fg.links.forEach(l => { if (l.el) l.el.style("stroke-width", l.weight ? 1 + 1.6 * (Math.sqrt(l.weight) - 1) : 1); });
      if (spike_merged) fg.nodes.forEach(n => {
        if (!n.el) return;
        n.el.select("rect").attr("x", -n.w / 2).attr("y", -n.h / 2).attr("width", n.w).attr("height", n.h);
        n.el.select("text").style("font-size", n.size + "px").attr("dy", n.size * 0.35);
      });
    };
    const update = fg.update;
    fg.update = () => { update(); restyle(); };
    restyle();
    area.querySelector(".step-text").innerHTML = `<h3>${words("dbg-step" + (step + 1) + "-title")}</h3>${words("dbg-step" + (step + 1) + "-text")}`;
    area.querySelector(".arrow-legend").hidden = step !== 2 && step !== 3;
  }

  //anything changed: recount and redraw
  function redraw() {
    const sec = area.closest("section");
    if (sec && sec.dataset.km) pick_kmer(sec, sec.dataset.km);
    counts = count_kmers(reads, k);
    pair_counts = count_kmers(reads, k + 1);
    show_pool();
    draw_graph();
    area.querySelectorAll("[data-k]").forEach(b => b.classList.toggle("on", +b.dataset.k === k));
    area.querySelectorAll("[data-c]").forEach(b => b.classList.toggle("on", +b.dataset.c === copies));
    area.querySelectorAll("[data-step]").forEach(b => b.classList.toggle("on", +b.dataset.step === step));
    if (spike_merged) {
      area.querySelector(".k-val").textContent = k;
      area.querySelector(".cov-val").textContent = copies + "×";
    }
  }
  const new_reads = () => { reads = make_dbg_reads(make_rand_int(make_random(seed + dbg_seed_offset)), copies); show_reads(); };

  area.querySelectorAll("[data-step]").forEach(b => b.addEventListener("click", () => { step = +b.dataset.step; redraw(); }));
  if (spike_merged) {
    area.querySelector(".k-slider").addEventListener("input", e => { k = +e.target.value; redraw(); });
    area.querySelector(".cov-slider").addEventListener("input", e => { copies = +e.target.value; new_reads(); redraw(); });
    area.querySelector(".hide-once").addEventListener("change", e => { hide_once = e.target.checked; redraw(); });
  } else {
    area.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => { k = +b.dataset.k; redraw(); }));
    area.querySelectorAll("[data-c]").forEach(b => b.addEventListener("click", () => { copies = +b.dataset.c; new_reads(); redraw(); }));
    area.querySelector(".hide-once").addEventListener("click", e => {
      hide_once = !hide_once;
      e.target.classList.toggle("on", hide_once);
      redraw();
    });
  }
  new_reads();
  redraw();
}

//use the spike for stage 9 and open on it
builders.debruijn = show_dbg_spike;
const spike_stage = stages.findIndex(s => s.activity === "debruijn");
built[spike_stage] = false;
go(spike_stage);
document.body.insertAdjacentHTML("afterbegin", `<div class="spike-banner">THROWAWAY SPIKE: stage 9 ${spike_merged ?
  "merged (6-8 graph code and order, plus stage 9's sliders, sized boxes, fork edges and plain passage)" :
  "drawn exactly like stages 6-8"}</div>`);

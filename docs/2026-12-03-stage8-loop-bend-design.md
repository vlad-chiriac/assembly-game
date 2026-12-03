# Stage 8: the graph bends round when the path meets itself (design, draft 2026-12-03)

**Why:** in stage 8 every k-mer is held on a straight staircase (basic physics). When the path joins up with a k-mer
placed far away (a repeat, such as "is·" in "this" and "is"), the arrow between them stretches across the whole box,
the camera zooms right out, and the graph gets hard to pan, read and pick from. The user wants the graph to bend
round to meet itself, so the loop shows as a loop, without the old part wobbling while you pick.

## Goals
- When a pick joins the path to a path k-mer that is far away, the stretch of path between the two is laid round a
  loop so they end up side by side, and the graph glides calmly into that shape.
- Between joins the graph stays the tidy staircase: nothing moves while you are choosing.
- Works the same going forwards and going back from the seed.

## Non-goals
Changing how stage 8 teaches (notes, forks, picks, the seed, both directions); the other graph stages.

## Anti-goals
Old k-mers drifting or wobbling while you pick; different shapes for the same picks; long arrows across the box
after a join.

## Approaches
1. Loosen the chain and let the join arrow pull it round (physics only). Simplest, but the shape is emergent and old
   parts can wobble while picking.
2. **Picked:** work out the bend, then glide to it. A small layout step sets each k-mer's spot; the graph's existing
   pull-to-spot and speed limit move them there.
3. Bring back the rope physics (age-weighted holds). Bends, but gave the stretched arrows before and needs retuning
   for the backward phase.

## Design
- **When:** right after a pick, if the k-mer that just joined the path has an arrow (any arrow: witnessed, never
  witnessed or faded) to another path k-mer that is not its neighbour on the path and is more than about 3 steps
  away on screen.
- **The loop:** the stretch of path from that old k-mer to the new one (in path order) is spaced evenly round a
  circle, its size set by how many k-mers it holds (one step, 34 px, apart), so the two ends sit one step apart.
  The newest end stays where it is (it is where the student is looking); the circle is placed on its far side from
  the rest of the graph.
- **The rest:** path k-mers outside the stretch move by the same shift as the old k-mer at their end of the loop,
  so their part of the staircase stays straight and joins the loop. A faded side k-mer moves with the path k-mer it
  hangs off (keeping its offset).
- **Moving:** only spots (tx, ty) change; the existing pull and speed limit glide everything there. No other physics
  changes.

## My calls (check these)
- Candidates shown at a fork that point back to an old path k-mer do not bend the graph; only a pick that joins the
  path does (the arrow stays long while you choose, and the loop forms once the path really meets itself).
- A later join re-lays its own stretch round a new circle, even if that stretch holds an earlier loop (the earlier
  loop is opened out into the bigger one).
- "Far away": more than 3 steps (about 100 px). Closer joins are left alone.

## Check
Play stage 8 with real picks: no wobble while choosing; after each join the two k-mers sit side by side and no
arrow crosses the box; forward and backward phases; Save page still matches the file; console clean.

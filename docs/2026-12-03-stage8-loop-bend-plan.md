# Stage 8 loop bend: implementation plan

**Goal:** when a pick joins stage 8's path to a far path k-mer, lay the stretch between them round a circle and glide there.
**Spec:** `docs/2026-12-03-stage8-loop-bend-design.md` (approved 2026-12-03).
**Global constraints:** basic physics otherwise unchanged; nothing moves while choosing; same picks give the same shape.

### Task 1: `bend_loop()` in `grow_step` (assembly-game.html)

**Files:** modify `assembly-game.html` (stage 8 `show_build` → `grow_step`).

**Steps:**
- [ ] Add `bend_loop()` inside `grow_step`, called right after the chosen k-mer joins `path` (forwards: end; back: start).
- [ ] Find path k-mers joined to the newest by any arrow, not its path neighbour, more than 3 steps (~144 px) from its
      spot; take the nearest along the path.
- [ ] Space that stretch of path evenly round a circle (48 px apart, newest fixed, old end one step from it), centre on
      the side away from the rest of the graph.
- [ ] Shift path k-mers beyond the old end by the old end's move; side k-mers move with the path k-mer they hang off.
- [ ] Only `tx`/`ty` change; restart the simulation so everything glides.

**Verify:** play stage 8 with real picks in the browser: after the join at "is·" the two k-mers sit side by side, no
arrow crosses the box, nothing moves while choosing; console clean; Save page matches the file.

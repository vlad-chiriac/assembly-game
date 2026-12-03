#throwaway: build the two stage 9 spike pages from the game plus the spike script
import sys
game = open("assembly-game.html", encoding="utf-8").read()
spike = open("spikes/stage9-spike.js", encoding="utf-8").read()
css = """<style>
.spike-banner { position: sticky; top: 0; z-index: 70; background: #222; color: #fff; font: 13px system-ui; padding: 6px 12px; }
.spike-reads { max-height: 150px; overflow-y: auto; border: 1px dashed var(--line); border-radius: 8px; padding: 4px 6px; }
.spike-reads .rcol { margin: 2px 6px 2px 0; }
.kpile.spike-pool { max-height: 150px; overflow-y: auto; }
.km.faded { opacity: .3; }
.spelled-list .letters { display: flex; margin: 0 0 6px; }
.spelled-list:empty { min-height: 20px; }
.fg .node.fork rect { stroke: var(--accent); stroke-width: 2; }
.passage-text { font-weight: normal; font-size: 13px; line-height: 1.6; }
.passage-text mark { background: var(--accent); color: #fff; border-radius: 2px; }
</style>"""
for name, merged in [("stage9-same-as-6-8.html", "false"), ("stage9-merged.html", "true")]:
    block = css + "\n<script>\nconst spike_merged = " + merged + ";\n" + spike + "</script>\n"
    at = game.rindex("</body>")
    open("spikes/" + name, "w", encoding="utf-8", newline="").write(game[:at] + block + game[at:])

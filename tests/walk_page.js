//the walk, injected into a copy of index.html (by walk.mjs): goes to every stage, presses buttons, collects check_page() findings
//it ends by setting window.__done and window.__result for drive.mjs
window.__done = false;
window.__result = null;
window.addEventListener("load", async () => {
  const pause = ms => new Promise(r => setTimeout(r, ms));
  const findings = [];
  let clicks = 0;
  //log lines already reported
  const logged = [];
  //buttons that start with these words are never pressed
  const skip = /^\s*(reset|back|hint|previous|next stage|give up|assemble again)/i;
  const visible = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden"; };

  //the buttons to press now: solid buttons in the stage, and the buttons of cards and messages
  const buttons_now = n => {
    const solid = [...sections[n].querySelectorAll("button.fill")];
    const cards = [...document.querySelectorAll(".overlay .card button, .msg button")];
    return [...new Set([...solid, ...cards])].filter(b => visible(b) && !b.disabled && !skip.test(b.textContent));
  };

  await pause(1000);
  //fast-forward through the game's own tick, as the editor does (it starts every stage afresh)
  document.querySelector("#fastforward input").click();
  for (let n = 0; n < stages.length; n++) {
    //a stage that throws is reported and the walk goes on to the next one
    try {
      go(n);
      await pause(500);
      //presses every enabled button in a card or message (not only Continue) unless on the skip list, and each .fill button at most twice
      const pressed = new Map();
      for (let round = 0; round < 30; round++) {
        let pressed_now = 0;
        for (const b of buttons_now(n)) {
          const in_card = b.closest(".overlay .card, .msg");
          const key = n + "|" + b.textContent.trim() + "|" + [...b.parentNode.children].indexOf(b);
          if (!in_card && (pressed.get(key) || 0) >= 2) continue;
          pressed.set(key, (pressed.get(key) || 0) + 1);
          b.click();
          pressed_now++;
          clicks++;
        }
        await pause(400);
        if (pressed_now === 0) break;
      }
      //the walk must still be on this stage
      const found = [];
      if (current !== n) {
        found.push(stages[n].name + ": walk left the stage");
        go(n);
        await pause(500);
      }
      //the log lines come back at every call: keep each one once
      found.push(...check_page().filter(f => {
        const text = f.slice(f.indexOf(": ") + 2);
        if (!/^(page error|console error|console warning): /.test(text)) return true;
        if (logged.includes(text)) return false;
        logged.push(text);
        return true;
      }));
      const fresh = found.filter(f => !findings.includes(f));
      findings.push(...fresh);
      //a screenshot of the stage when it has something new
      if (fresh.length) {
        window.__shot = { name: "stage_" + n + "_" + stages[n].name, x: 0, y: 0, w: innerWidth, h: innerHeight };
        while (window.__shot) await pause(100);
      }
    } catch (e) {
      const text = stages[n].name + ": walk threw " + e.message;
      if (!findings.includes(text)) findings.push(text);
    }
  }
  //__done is always set, so the run never waits for the full timeout
  window.__result = { findings: findings, stages: stages.length, clicks: clicks };
  window.__done = true;
});

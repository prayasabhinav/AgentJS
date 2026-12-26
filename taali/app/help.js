// taali's Help: the contents and the text, opened from the header. Only what the page does is described here. Everything that can
// change elsewhere comes in as an argument and is read, not copied: the slots and their elements from the syntax, the sliders from
// app.js, the gate's numbers and the moves from keying.js, the exemplars from exemplars.json, the drawings from drawings.py.

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const fig = (svg, caption) => `<figure class="hfig">${svg}${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`;
const TRAY = '<svg viewBox="0 0 220 90" aria-hidden="true"><rect x="70" y="4" width="80" height="82" rx="8" class="pane"/><rect x="78" y="14" width="64" height="18" rx="3" class="slotd"/><line x1="70" y1="54" x2="150" y2="54" class="edge"/><rect x="78" y="60" width="64" height="10" rx="2" class="a"/><path d="M110 58 C108 46 104 40 108 34" class="ar"/><path d="M103 38 L108 33 L112 39" class="ar"/></svg>';

export function helpSections({ TYPES, DRAWINGS, DRAW, PARAMS, MOVE_PARAMS, GATE, ACTIONS, FOLDS, EXEMPLARS, AGENTJS }) {
  const essential = TYPES.filter((t) => t.need === 'essential').map((t) => t.name);
  const list = (names) => names.map((n) => `<b>${esc(n)}</b>`).join(', ');
  const sliders = [
    ...Object.entries(PARAMS).map(([k, ps]) => [k.split('|')[1], ps]),
    ...Object.entries(MOVE_PARAMS).map(([k, ps]) => [k, ps]),
  ].map(([el, ps]) => `<li><b>${esc(el)}</b>: ${ps.map((p) => esc(p.label)).join('; ')}</li>`).join('');
  const slotEntries = TYPES.map((t) => `
      <div class="hslot">
        <h4>${esc(t.name)} <em class="${t.need}">${t.need}</em></h4>
        <p>${esc(t.description)}</p>
        <p class="holds">${esc(t.holds)}${t.helps ? ' · ' + esc(t.helps) : ''}</p>
        <ul>${t.elements.map((e) => `<li><b>${esc(e.name)}</b>: ${esc(e.description)}</li>`).join('')}</ul>
      </div>`).join('');

  return [
    { id: 'what', title: 'What taali is', html: `
      <p>taali makes agent-based models without code. In an agent-based model many simple agents each follow a few rules about what they notice near them, and you watch what the whole group does. Nobody tells the group to sort itself into neighbourhoods or to settle on one opinion; when it happens, it comes out of the agents.</p>
      <p>It is made for students who do not write code. Every choice is a block you drag, and every number is a slider.</p>
      <p>The models run with AgentJS ${esc(AGENTJS)}, a library for agent-based models, and the blocks follow the agent-based model syntax on SYNTAX. What a block cannot say (equations about whole groups, a single agent alone, agents that write sentences, fitting a model to real data) is outside taali.</p>` },
    { id: 'screen', title: 'The parts of the screen', html: `
      <p><b>Blocks</b>, on the left, wait in eleven groups, one for each slot. On a phone they sit in a tray along the bottom of the screen.</p>
      <p><b>In the middle</b>, under the model's name: the picture of the model running, with Play, Step and Reset under it and a line saying what the model is doing or what it still needs. Under that are the eleven slots.</p>
      <p><b>Numbers, Watching and The model</b>, on the right: the sliders for the blocks you have placed, the charts you asked for, and the model written out as YAML, JSON and code. That last part is read-only; it is written from the blocks.</p>
      <p>The buttons at the top open this Help, How it works, the Exemplars and My models, start a New model, and save or open files.</p>` },
    { id: 'placing', title: 'Placing blocks', html: `
      ${fig(DRAW.drag, 'A block is dragged onto its slot.')}
      <p>Press on a block, drag it onto its slot and let go. That is the only way to place one: a click or a double click places nothing.</p>
      <p>Each block belongs to one slot. Dropped anywhere else it is turned away, and a message says where it belongs. The × on a placed block takes it out again.</p>
      <p>Most slots hold one block, and a new one replaces the old. <b>rule</b> and <b>watching</b> hold several, though not the same one twice. <b>moving</b> is different again: once a block is in <b>kinds of agent</b> it shows one place for each kind, and a moving block goes onto the kind it is for. Until then it says “decide the kinds of agent first”.</p>` },
    { id: 'phone', title: 'On a phone', html: `
      ${fig(TRAY, 'The block is carried up from the tray into the page.')}
      <p>On a phone, and on a tablet held upright, the blocks wait in a tray along the bottom. Scroll the tray to find a block, then carry it up with your finger to its slot. While you carry it the page scrolls: up when your finger nears the top of the screen, down when it comes back near the tray's edge. The block lands wherever you lift your finger.</p>
      <p><b>Hide</b> folds the tray down to its header so you can see the whole page, and <b>Show</b> opens it again.</p>` },
    { id: 'slots', title: 'The eleven slots', html: `
      <p>A model runs once every essential slot has a block: ${list(essential)}. The optional ones change how it runs but are not needed. The words for each slot and block below come from the agent-based model syntax on SYNTAX.</p>
      <div class="hslots">${slotEntries}</div>` },
    { id: 'drawings', title: 'The ? on a block', html: `
      ${fig(DRAWINGS.moving.wanders, 'The drawing for “wanders”.')}
      <p>Every block has a <b>?</b>. Tap or click it to see a small drawing of what the block means, with the slot it belongs to and its description. It never moves the block and never places anything, on the left or in a slot.</p>
      <p>The drawings use the same marks as the running picture: the first kind of agent is a teal circle, the second a plum square, the third an ochre triangle, and an agent drawn hollow is resting.</p>` },
    { id: 'numbers', title: 'Setting the numbers', html: `
      ${fig(DRAW.num, 'Every number is a slider.')}
      <p>Placing a block brings its sliders into Numbers, on the right. Moving a slider starts the run again from the beginning with the new number.</p>
      <p>Every kind of agent has <b>how many</b>, and a lowest and highest <b>starting opinion</b> (0 to 1) and <b>starting energy</b> (0 to 100); each agent starts somewhere between the two. When a model has more than one kind, each rule has <b>applies to</b>, so it can work on one kind or on every kind, and <b>pass it on</b> asks which kind spreads. On an open plane a moving block also has a <b>top speed</b>.</p>
      <p>The other sliders, block by block:</p>
      <ul class="hsliders">${sliders}</ul>` },
    { id: 'running', title: 'Running and watching', html: `
      ${fig(DRAW.play, 'Play runs the model step by step.')}
      <p>Until every essential slot is filled, the line under the picture names the slots still to decide. Some blocks need others: <b>too few like me, so I move</b>, for instance, needs <b>moves to an empty cell when unhappy</b> in moving for at least one kind it covers. When a combination cannot run, the line says why.</p>
      <p><b>Play</b> runs the model and turns into <b>Pause</b>. <b>Step</b> runs one step. <b>Reset</b> starts the run again. Press Play after a model has ended and it starts again.</p>
      ${fig(DRAW.watch, 'A chart for each kind over time.')}
      <p>The picture and the charts show only what you put under <b>watching</b>. <b>the picture</b> draws the space each step, with each kind in its own colour and shape; without it the picture stays empty. When a rule is <b>meet halfway</b>, agents are coloured by opinion instead, teal at 0 and plum at 1. The other watching blocks each add a chart on the right: how many of each kind, how mixed the neighbourhoods are (the share of like neighbours, on average), or how far opinions are spread (highest minus lowest). The last two also put their number on the line under the picture, beside the step and the count of agents.</p>` },
    { id: 'keying', title: 'A small model, and keying it', html: `
      ${fig(DRAWINGS.rule['a small model chooses'], 'The small model picks a move from a list, or none.')}
      <p>The rule <b>a small model chooses</b> puts a small model inside each agent. It reads four things: where the agent is across and down, its opinion, and the share of its neighbours that are like it. From those it picks a move (${ACTIONS.map(esc).join(', ')}) or none, and code makes the move. It starts untrained, so at first its moves mean nothing.</p>
      <p>You teach it by keying. Under its numbers, <b>Key situations</b> shows one agent of your own model at a time, as the small model reads it. Press the move you think that agent should make: keys 1 to ${ACTIONS.length} press the moves, 0 presses none, S skips. Nothing is typed, and no model's answer is shown while you key. <b>My keys</b> lists every key, newest last; change one with its menu or delete it.</p>
      <p>The small model is trained on your keys alone, in this page, after every five new keys, or straight away when you change or delete a key. Once you have ${GATE.minKeys} keys, <b>Check now</b> trains it at once.</p>
      <p>It passes when all of these hold:</p>
      <ul>
        <li>at least ${GATE.minKeys} keys in all;</li>
        <li>at least ${GATE.minPerAction} for each move;</li>
        <li>on keys held out of its training (${FOLDS} rounds, each time keeping a fifth of the keys out), it agrees with you at least ${Math.round(GATE.overMajority * 100)} points more often than giving, every time, the key you used most would;</li>
        <li>and at least ${Math.round(GATE.overUntrained * 100)} points more often than the same small model untrained.</li>
      </ul>
      <p>After each training, three bars show how often each agrees with keys it was not trained on: <b>Your small model</b>, <b>Commonest key</b> and <b>Untrained</b>. If some of your keys are none, a line below compares your small model with always giving the commonest move, on the keys that are moves, and another says how many of the nones it got; with 5 or more it must get at least half. The line under that says Passed or what is still missing. After it passes, <b>Compare runs</b> runs your model twice from the same start for 60 steps, once untrained and once trained, and shows the two pictures with how many agents moved in a step.</p>
      <p>The keys are kept inside the model, so Save file and Open file carry them.</p>` },
    { id: 'saving', title: 'Saving, opening and the files', html: `
      ${fig(DRAW.save, 'The same model as a file, a page or code.')}
      <p>A model is kept in this browser as soon as you place a block. <b>My models</b> lists them; open one, or delete it (you are asked once more first). <b>New model</b> starts an empty one; the one you were on stays in My models.</p>
      <ul>
        <li><b>Save file</b>: the model as JSON. Open it in taali again on any computer.</li>
        <li><b>Save YAML</b>: the same model as YAML, which is easier to read. taali opens it too.</li>
        <li><b>Open file</b>: opens a JSON or YAML file saved from taali.</li>
        <li><b>Spec</b>: the model as a Markdown file to read or share: its blocks and the numbers set on them.</li>
        <li><b>Web page</b>: one page that runs the model by itself, offline, with Play, Step, Reset and the charts you chose. Send it to anyone; it needs nothing else.</li>
        <li><b>model.js</b>: the model as plain AgentJS code, with notes in plain words. It runs with the npm package <code>@prayas_abhinav/agentjs-core</code>.</li>
      </ul>
      <p>Web page and model.js need every essential slot filled. With a small model in it, they also wait until the small model has passed on your keys. File names come from the model's name and six letters and digits worked out from its contents, never a date.</p>` },
    { id: 'exemplars', title: 'Exemplars', html: `
      <p><b>Exemplars</b> opens ${EXEMPLARS.length} models, each from an example on the AgentJS site, made from blocks: ${EXEMPLARS.map((x) => `<b>${esc(x.name)}</b>`).join(', ')}. Opening one puts its blocks in place. Every one runs, and you can change any of it.</p>
      <p>Each also has its own address: taali's address followed by # and its short name (${EXEMPLARS.map((x) => '<code>#' + esc(x.slug) + '</code>').join(', ')}), so a link can open it directly.</p>` },
    { id: 'privacy', title: 'What stays in your browser', html: `
      <p>Your models and your keys stay in this browser, and in the files you save. Nothing you make or key is sent anywhere, and nothing is counted: taali keeps no record of who uses it.</p>
      <p>Clearing this browser's data for the site removes My models, and a private window may not keep them at all. Save a file to keep a model anywhere else.</p>` },
    { id: 'trouble', title: 'When something does not work', html: `
      <dl class="htrouble">
        <dt>A click does nothing.</dt><dd>Blocks are placed only by dragging. Press, drag onto the slot, let go.</dd>
        <dt>“That block belongs in …”</dt><dd>It was dropped on another slot. The message names the right one.</dd>
        <dt>“Drop a moving block on one of the kinds in the moving slot.”</dt><dd>Moving blocks go onto a kind's own place inside the moving slot. Put a block in <b>kinds of agent</b> first.</dd>
        <dt>“That rule is already in.” or “That is already being watched.”</dt><dd><b>rule</b> and <b>watching</b> hold several blocks, but each block only once.</dd>
        <dt>“Still to decide: …”</dt><dd>An essential slot is empty. The list names them.</dd>
        <dt>“This combination cannot run: …”</dt><dd>Two blocks do not work together as placed. The message says what is missing; often it is a moving block that a rule needs.</dd>
        <dt>Web page or model.js says “Finish the model first” or “Not exported yet”.</dt><dd>Fill every essential slot. With a small model, key situations until the bars say Passed.</dd>
        <dt>“That file is not a model saved from taali.”</dt><dd>Open file reads JSON or YAML saved from taali; the file must have at least a <b>space</b> block and a <b>kinds of agent</b> block.</dd>
        <dt>“This browser would not keep the model.”</dt><dd>The browser is refusing to store anything, often in a private window. Use Save file.</dd>
        <dt>The YAML tab or Save YAML does not work.</dt><dd>YAML is written by a small library the page fetches when it loads. Without a connection it may not arrive; the JSON tab and Save file still work.</dd>
        <dt>On a phone, the blocks have gone.</dt><dd>The tray is folded. Press Show at the bottom of the screen.</dd>
      </dl>` },
  ];
}

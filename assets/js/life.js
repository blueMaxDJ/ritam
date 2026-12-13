(function () {
  const copy = window.RITAM_COPY || {
    stages: {
      brahmacharya: "చదువు",
      grihastha: "ఇల్లు",
      vanaprastha: "విడిచిపెట్టడం",
      sannyasa: "వెతుకులాట"
    },
    axes: { dharma: "ధర్మం", artha: "అర్థం", kama: "కామం", moksha: "మోక్షం" },
    counsel: {
      balanced: "నాలుగూ దగ్గరగా ఉన్నాయి. ధర్మశాస్త్రం చూసిన గృహస్థ లయ ఇది: ధర్మం మిగతా మూడింటికీ కట్టు, అవి ధర్మాన్ని నింపుతాయి.",
      lowDharma: "ధర్మం చాలా తగ్గింది. కథల్లో అర్థం, కామం దిక్కు తప్పేది ఇక్కడి నుండే. ఇది బొమ్మ, తీర్పు కాదు.",
      highArtha: "అర్థం బలంగా ఉంది. ఈశ ఉపనిషత్తు కూడబెట్టే దాహాన్ని ఆపమంటుంది. సంపదను ఇంటి బాధ్యతగా ఉంచడమే ధర్మం.",
      highKama: "కామం తప్పు కాదు. కఠోపనిషత్తు గుర్రాలు పరుగెత్తితే సారథి కళ్లెం పట్టాలి అంటుంది.",
      highMoksha: "మోక్షపు వంపు ఉంది. ఉపనిషత్తు ఇల్లు వదిలేయమని మాత్రమే చెప్పదు. ‘నేను, నాది’ అనే పట్టును వదలమంటుంది.",
      lowMoksha: "మోక్షపు ప్రశ్న ఇంకా చిన్నది. ఉపనిషత్తులు దాన్ని చివరి ఆసక్తిగా చూస్తాయి: చావులేనిది ఏమిటి?",
      mixed: "ఇప్పుడు పెద్దది {high}. తక్కువైనది {low}. బొమ్మ అడిగేది ఒకదాన్ని చంపడం కాదు; నాలుగూ ఒక చక్రంలా తిరగడం."
    },
    bowl: {
      all: "ఆరు రుచులూ పడ్డాయి. ఉగాది పచ్చడి సిద్ధం. వచ్చే ఏడాది ఒకే రుచితో రాదు; కలిపి స్వీకరించమని ఈ ఇంటి జ్ఞానం.",
      empty: "గిన్నె ఖాళీగా ఉంది. పచ్చడి అంటే ఏడాదిని ఒక రుచికే కుదించకపోవడం.",
      some: "ఇప్పుడు {n} రుచులు ఉన్నాయి. మిగిలినవి తీసేస్తే పచ్చడి అసంపూర్ణం. జీవితం కూడా తీపి మాత్రమే కాదు."
    },
    petal: {
      add: "పొరలు {n}. బతుకమ్మ పూల కొండలా పెరుగుతుంది.",
      reset: "మళ్లీ నాలుగు పొరల నుండి.",
      immerse: "చెరువులో వదిలాం. పూలు నీళ్లకు, నీళ్లు మళ్లీ పంటకు. రేపు కొత్త పూలు."
    },
    mugguDot: "ముగ్గు చుక్క {n}"
  };

  const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key]);

  const stages = [
    { max: 24, value: "brahmacharya" },
    { max: 49, value: "grihastha" },
    { max: 74, value: "vanaprastha" },
    { max: 200, value: "sannyasa" }
  ];

  const ageInput = document.getElementById("age");
  const ageNum = document.getElementById("age-num");
  const ageName = document.getElementById("age-name");
  const boat = document.getElementById("boat");

  function stageFor(age) {
    return stages.find((s) => age <= s.max) || stages[stages.length - 1];
  }

  function applyAge(age, moveRadio) {
    const stage = stageFor(age);
    if (ageNum) ageNum.textContent = String(age);
    if (ageName) ageName.textContent = copy.stages[stage.value];
    if (boat) boat.style.left = `${((age - 8) / 82) * 100}%`;
    if (!moveRadio) return;
    const radio = document.querySelector(`input[name="ashrama"][value="${stage.value}"]`);
    if (radio) radio.checked = true;
  }

  if (ageInput) {
    const presets = { brahmacharya: 16, grihastha: 36, vanaprastha: 62, sannyasa: 80 };
    applyAge(Number(ageInput.value), true);
    ageInput.addEventListener("input", () => applyAge(Number(ageInput.value), true));
    document.querySelectorAll('input[name="ashrama"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        const next = presets[radio.value];
        ageInput.value = String(next);
        applyAge(next, false);
      });
    });
  }

  const axes = ["dharma", "artha", "kama", "moksha"];
  const names = copy.axes;
  const dot = document.getElementById("balance-dot");
  const note = document.getElementById("balance-note");

  function valueOf(axis) {
    const el = document.querySelector(`[data-axis="${axis}"]`);
    return el ? Number(el.value) : 0;
  }

  function counsel(v) {
    const spread = Math.max(...axes.map((k) => v[k])) - Math.min(...axes.map((k) => v[k]));
    if (spread <= 2 && Math.min(...axes.map((k) => v[k])) >= 4) return copy.counsel.balanced;
    if (v.dharma <= 2) return copy.counsel.lowDharma;
    if (v.artha >= 8 && v.dharma <= 4) return copy.counsel.highArtha;
    if (v.kama >= 8 && v.dharma <= 4) return copy.counsel.highKama;
    if (v.moksha >= 8 && v.dharma <= 3) return copy.counsel.highMoksha;
    if (v.moksha <= 2) return copy.counsel.lowMoksha;
    const low = axes.reduce((a, b) => (v[a] < v[b] ? a : b));
    const high = axes.reduce((a, b) => (v[a] > v[b] ? a : b));
    return fill(copy.counsel.mixed, { high: names[high], low: names[low] });
  }

  function drawBalance() {
    if (!dot || !note) return;
    const v = {};
    axes.forEach((axis) => {
      v[axis] = valueOf(axis);
      const fill = document.querySelector(`[data-fill="${axis}"]`);
      if (fill) fill.style.width = `${v[axis] * 10}%`;
      const out = document.querySelector(`[data-out="${axis}"]`);
      if (out) out.textContent = String(v[axis]);
    });
    let dx = (v.artha - v.moksha) * 6;
    let dy = (v.kama - v.dharma) * 6;
    const limit = 68;
    const manhattan = Math.abs(dx) + Math.abs(dy) || 1;
    if (manhattan > limit) {
      dx *= limit / manhattan;
      dy *= limit / manhattan;
    }
    dot.setAttribute("cx", String(100 + dx));
    dot.setAttribute("cy", String(100 + dy));
    note.textContent = counsel(v);
  }

  if (dot) {
    axes.forEach((axis) => {
      const el = document.querySelector(`[data-axis="${axis}"]`);
      if (el) el.addEventListener("input", drawBalance);
    });
    drawBalance();
  }

  const tastes = document.querySelectorAll("[data-taste]");
  const bowlNote = document.getElementById("bowl-note");
  function drawBowl() {
    if (!tastes.length || !bowlNote) return;
    let on = 0;
    tastes.forEach((box) => {
      const chip = document.querySelector(`[data-taste-chip="${box.dataset.taste}"]`);
      if (chip) chip.classList.toggle("on", box.checked);
      if (box.checked) on += 1;
    });
    if (on === tastes.length) bowlNote.textContent = copy.bowl.all;
    else if (on === 0) bowlNote.textContent = copy.bowl.empty;
    else bowlNote.textContent = fill(copy.bowl.some, { n: on });
  }
  tastes.forEach((box) => box.addEventListener("change", drawBowl));
  drawBowl();

  const stack = document.getElementById("bathukamma");
  const addPetal = document.getElementById("add-petal");
  const resetPetal = document.getElementById("reset-petal");
  const immerse = document.getElementById("immerse");
  const petalNote = document.getElementById("petal-note");
  const colors = ["#c44569", "#e07a3d", "#f2c14e", "#7d9a4e", "#b85a1a", "#e6d27a", "#9b3d4a", "#d94f70", "#f4a7b9"];
  let petals = 4;

  function drawPetals() {
    if (!stack) return;
    stack.replaceChildren();
    for (let i = 0; i < petals; i += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.width = `${92 - i * 7}%`;
      petal.style.background = colors[i % colors.length];
      stack.appendChild(petal);
    }
  }

  if (stack) {
    drawPetals();
    addPetal?.addEventListener("click", () => {
      if (petals < 9) petals += 1;
      drawPetals();
      if (petalNote) petalNote.textContent = fill(copy.petal.add, { n: petals });
    });
    resetPetal?.addEventListener("click", () => {
      petals = 4;
      drawPetals();
      if (petalNote) petalNote.textContent = copy.petal.reset;
    });
    immerse?.addEventListener("click", () => {
      petals = 1;
      drawPetals();
      if (petalNote) petalNote.textContent = copy.petal.immerse;
    });
  }

  const board = document.getElementById("muggu-board");
  if (!board) return;

  const N = 5;
  const gap = 48;
  const pad = 28;
  const pos = (i) => ({ x: pad + (i % N) * gap, y: pad + Math.floor(i / N) * gap });
  const adjacent = (a, b) => {
    const ar = Math.floor(a / N);
    const ac = a % N;
    const br = Math.floor(b / N);
    const bc = b % N;
    return Math.max(Math.abs(ar - br), Math.abs(ac - bc)) === 1;
  };

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 248 248");
  svg.setAttribute("aria-hidden", "true");
  const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
  svg.appendChild(group);
  board.appendChild(svg);

  const lines = new Set();
  let tip = null;
  const dots = [];

  function renderLines() {
    group.replaceChildren();
    lines.forEach((key) => {
      const [a, b] = key.split("-").map(Number);
      const p = pos(a);
      const q = pos(b);
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", p.x);
      line.setAttribute("y1", p.y);
      line.setAttribute("x2", q.x);
      line.setAttribute("y2", q.y);
      line.setAttribute("class", "muggu-line");
      group.appendChild(line);
    });
    dots.forEach((dotBtn, i) => dotBtn.classList.toggle("is-tip", i === tip));
  }

  for (let i = 0; i < N * N; i += 1) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "dot";
    button.style.left = `${pos(i).x}px`;
    button.style.top = `${pos(i).y}px`;
    button.setAttribute("aria-label", fill(copy.mugguDot, { n: i + 1 }));
    button.addEventListener("click", () => {
      if (tip === null || !adjacent(tip, i)) tip = i;
      else {
        lines.add([tip, i].sort((a, b) => a - b).join("-"));
        tip = i;
      }
      renderLines();
    });
    board.appendChild(button);
    dots.push(button);
  }

  function loadPattern(pairs) {
    lines.clear();
    pairs.forEach((pair) => lines.add(pair.slice().sort((a, b) => a - b).join("-")));
    tip = null;
    renderLines();
  }

  document.getElementById("muggu-small")?.addEventListener("click", () => {
    loadPattern([[7, 11], [11, 17], [17, 13], [13, 7]]);
  });
  document.getElementById("muggu-ornament")?.addEventListener("click", () => {
    loadPattern([[2, 8], [8, 14], [14, 18], [18, 22], [22, 16], [16, 10], [10, 6], [6, 2], [7, 11], [11, 17], [17, 13], [13, 7]]);
  });
  document.getElementById("muggu-clear")?.addEventListener("click", () => loadPattern([]));
  renderLines();
})();

// ID-kortet i bandet
//
// Bandet är en kedja av punkter som simuleras med verlet-fysik: varje punkt
// minns var den var förra steget, och skillnaden blir dess hastighet. Mellan
// punkterna finns fasta avstånd, så kedjan beter sig som ett band som kan
// hänga löst men inte töjas. Sista punkten är fästet i metallhylsan. Kortet
// är en tung punkt en bit nedanför fästet, och vinkeln mellan dem är kortets
// lutning.

(function () {
  const hero = document.querySelector(".hero");
  const slot = document.querySelector(".badge");
  const canvas = document.querySelector(".lanyard");
  const body = document.querySelector(".badge__body");
  const card = document.querySelector(".badge__card");
  if (!hero || !slot || !canvas || !body || !card) return;

  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Fysik
  const SEGMENT = 10;         // px mellan punkterna i bandet
  const ANCHOR_ABOVE = 600;   // bandet sitter fast så här långt ovanför sidan
  const GRAVITY = 2600;       // px/s²
  const STEP = 1 / 120;       // fast tidssteg i sekunder
  const ITERATIONS = 24;      // hur noga avstånden löses varje steg
  const AIR = 0.995;        // luftmotstånd per steg (1 = inget)
  const CARD_WEIGHT = 0.04;   // kortet är ca 25 gånger tyngre än en bit band
  const CARD_DROP = 205;      // px från fästet till kortets tyngdpunkt
  const PUSH = 0.3;           // andel av musens fart som kortet kan få
  const MAX_PUSH = 5;         // högsta fart från musen, px per tidssteg
  const GRIP = 0.25;          // hur snabbt kortet tar upp musens fart

  // Utseende
  const STRAP_WIDTH = 38;
  const STRAP_INTO_CLIP = 8;  // bandet fortsätter in under hylsan

  let dpr = 1;
  let anchor = { x: 0, y: 0 };
  let rest = { x: 0, y: 0 };  // fästets plats när kortet vilar
  let rope = [];              // bandets punkter, rope[0] sitter fast
  let weight = null;          // kortets tyngdpunkt
  let texture = null;

  // Läser platshållarens läge, d.v.s. var kortet ska hänga när det vilar
  function measure() {
    const heroBox = hero.getBoundingClientRect();
    const slotBox = slot.getBoundingClientRect();
    const strapLength = parseFloat(getComputedStyle(slot).getPropertyValue("--strap-length")) || 245;
    const x = slotBox.left - heroBox.left + slotBox.width / 2;
    const top = slotBox.top - heroBox.top;
    return {
      anchor: { x: x, y: top - ANCHOR_ABOVE },
      rest: { x: x, y: top + strapLength },
    };
  }

  function point(x, y, weightFactor) {
    return { x: x, y: y, px: x, py: y, w: weightFactor };
  }

  function build(drop) {
    const spot = measure();
    anchor = spot.anchor;
    rest = spot.rest;

    const length = rest.y - anchor.y;
    const count = Math.round(length / SEGMENT);
    rope = [];

    if (drop) {
      // Löst hoprullat band ovanför skärmen: riktningen slingrar fram och
      // tillbaka, så bandet ligger i lösa öglor och kortet hamnar utanför bild.
      const phase = Math.random() * Math.PI * 2;
      let x = anchor.x;
      let y = anchor.y;
      for (let i = 0; i <= count; i++) {
        rope.push(point(x, y, 1));
        const angle = Math.PI / 2 + 2.2 * Math.sin(i * 0.22 + phase);
        x += Math.cos(angle) * SEGMENT;
        y += Math.sin(angle) * SEGMENT;
      }
    } else {
      for (let i = 0; i <= count; i++) {
        rope.push(point(anchor.x, anchor.y + (length * i) / count, 1));
      }
    }
    rope[0].w = 0;

    // Kortet faller lite snett så att det svänger när bandet sträcks
    const end = rope[rope.length - 1];
    const tilt = drop ? 0.35 : 0;
    weight = point(end.x + Math.sin(tilt) * CARD_DROP, end.y + Math.cos(tilt) * CARD_DROP, CARD_WEIGHT);
  }

  // Flyttar allt när fönstret ändrar storlek, utan att starta om animationen
  function relayout() {
    const spot = measure();
    const lengthChanged = Math.abs(spot.rest.y - spot.anchor.y - (rest.y - anchor.y)) > 1;
    if (lengthChanged) {
      // Bandets längd ändras mellan mobil och dator, bygg om i viloläge
      build(false);
      return;
    }
    const dx = spot.anchor.x - anchor.x;
    const dy = spot.anchor.y - anchor.y;
    anchor = spot.anchor;
    rest = spot.rest;
    for (const p of rope.concat(weight)) {
      p.x += dx; p.px += dx;
      p.y += dy; p.py += dy;
    }
  }

  // Håller två punkter på ett visst avstånd, den lättare flyttas mest
  function keepDistance(a, b, distance) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const current = Math.hypot(dx, dy) || 0.0001;
    const total = a.w + b.w;
    if (total === 0) return;
    const diff = (current - distance) / current / total;
    a.x += dx * diff * a.w;
    a.y += dy * diff * a.w;
    b.x -= dx * diff * b.w;
    b.y -= dy * diff * b.w;
  }

  function step() {
    const all = rope.concat(weight);

    for (const p of all) {
      if (p.w === 0) continue;
      const vx = (p.x - p.px) * AIR;
      const vy = (p.y - p.py) * AIR;
      p.px = p.x;
      p.py = p.y;
      p.x += vx;
      p.y += vy + GRAVITY * STEP * STEP;
    }

    const end = rope[rope.length - 1];

    for (let k = 0; k < ITERATIONS; k++) {
      for (let i = 1; i < rope.length; i++) {
        keepDistance(rope[i - 1], rope[i], SEGMENT);
      }
      keepDistance(end, weight, CARD_DROP);

      // Lite styvhet: ett tygband viker sig inte i skarpa knäckar, så varannan
      // punkt får inte komma för nära varandra
      for (let i = 2; i < rope.length; i++) {
        keepApart(rope[i - 2], rope[i], SEGMENT * 1.6);
      }

      // Bandet får inte töjas: ingen punkt får hamna längre från fästet än
      // bandets längd fram till den punkten
      for (let i = 1; i < rope.length; i++) {
        tether(rope[i], SEGMENT * i);
      }
      tether(weight, SEGMENT * (rope.length - 1) + CARD_DROP);
    }
  }

  function keepApart(a, b, distance) {
    const current = Math.hypot(b.x - a.x, b.y - a.y);
    if (current < distance) keepDistance(a, b, distance);
  }

  function tether(p, maxDistance) {
    const dx = p.x - anchor.x;
    const dy = p.y - anchor.y;
    const current = Math.hypot(dx, dy);
    if (current > maxDistance) {
      p.x = anchor.x + (dx / current) * maxDistance;
      p.y = anchor.y + (dy / current) * maxDistance;
    }
  }

  // Vävd textil i grönt, ritas en gång och upprepas längs bandet
  function makeTexture() {
    const height = 48; // delbart med trådarnas (3 px) och sömmens (8 px) mönster
    const tile = document.createElement("canvas");
    tile.width = STRAP_WIDTH * dpr;
    tile.height = height * dpr;
    const t = tile.getContext("2d");
    t.scale(dpr, dpr);

    const shade = t.createLinearGradient(0, 0, STRAP_WIDTH, 0);
    shade.addColorStop(0, "#17492f");
    shade.addColorStop(0.16, "#2b7650");
    shade.addColorStop(0.5, "#36895e");
    shade.addColorStop(0.84, "#2a7049");
    shade.addColorStop(1, "#164730");
    t.fillStyle = shade;
    t.fillRect(0, 0, STRAP_WIDTH, height);

    // Tvärgående och längsgående trådar
    t.fillStyle = "rgba(0, 0, 0, 0.13)";
    for (let y = 0; y < height; y += 3) t.fillRect(0, y, STRAP_WIDTH, 1);
    t.fillStyle = "rgba(255, 255, 255, 0.07)";
    for (let x = 0; x < STRAP_WIDTH; x += 2) t.fillRect(x, 0, 1, height);

    // Fint brus så ytan inte ser plastig ut
    for (let i = 0; i < STRAP_WIDTH * height * 0.5; i++) {
      t.fillStyle = Math.random() < 0.5 ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.06)";
      t.fillRect(Math.random() * STRAP_WIDTH, Math.random() * height, 1, 1);
    }

    // Sömmar längs kanterna
    t.fillStyle = "rgba(255, 255, 255, 0.45)";
    for (let y = 0; y < height; y += 8) {
      t.fillRect(4, y, 1.5, 5);
      t.fillRect(STRAP_WIDTH - 5.5, y, 1.5, 5);
    }

    return ctx.createPattern(tile, "repeat");
  }

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(hero.clientWidth * dpr);
    canvas.height = Math.round(hero.clientHeight * dpr);
    texture = makeTexture();
  }

  // Ritar bandet som en följd av fyrhörningar längs kedjan. Hörnen ligger
  // vinkelrätt mot bandets riktning i varje punkt, så det blir inga glipor
  // i kurvorna. Mönstret flyttas med bandet så att det inte glider.
  function drawStrap() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const points = rope.map((p) => ({ x: p.x, y: p.y }));
    // Förläng sista biten in under metallhylsan
    const last = points[points.length - 1];
    const toCard = Math.atan2(weight.y - last.y, weight.x - last.x);
    points.push({
      x: last.x + Math.cos(toCard) * STRAP_INTO_CLIP,
      y: last.y + Math.sin(toCard) * STRAP_INTO_CLIP,
    });

    const half = STRAP_WIDTH / 2;
    const normals = points.map((p, i) => {
      const a = points[Math.max(i - 1, 0)];
      const b = points[Math.min(i + 1, points.length - 1)];
      const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      return { x: -(b.y - a.y) / len, y: (b.x - a.x) / len };
    });

    let travelled = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i], b = points[i + 1];
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      const offscreen = a.y < -STRAP_WIDTH && b.y < -STRAP_WIDTH;
      if (!offscreen && len > 0) {
        const na = normals[i], nb = normals[i + 1];
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(a.x + na.x * half, a.y + na.y * half);
        ctx.lineTo(b.x + nb.x * half, b.y + nb.y * half);
        ctx.lineTo(b.x - nb.x * half, b.y - nb.y * half);
        ctx.lineTo(a.x - na.x * half, a.y - na.y * half);
        ctx.closePath();
        ctx.clip();

        ctx.translate(a.x, a.y);
        ctx.rotate(Math.atan2(b.y - a.y, b.x - a.x) - Math.PI / 2);
        texture.setTransform(new DOMMatrix().translate(-half, -(travelled % 48)).scale(1 / dpr));
        ctx.fillStyle = texture;
        ctx.fillRect(-half - 3, -3, STRAP_WIDTH + 6, len + 6);
        ctx.restore();
      }
      travelled += len;
    }
  }

  function placeCard() {
    const end = rope[rope.length - 1];
    const angle = Math.atan2(weight.x - end.x, weight.y - end.y);
    body.style.transform =
      "translate(" + end.x + "px, " + end.y + "px) rotate(" + -angle + "rad)";
  }

  // Musen knuffar kortet när den dras över det i sidled
  let lastPointer = null;
  window.addEventListener("pointermove", function (event) {
    const now = performance.now();
    if (lastPointer) {
      const box = card.getBoundingClientRect();
      const inside =
        event.clientX >= box.left && event.clientX <= box.right &&
        event.clientY >= box.top && event.clientY <= box.bottom;
      const elapsed = Math.max(now - lastPointer.time, 1);
      if (inside) {
        // Kortets fart dras en bit mot en del av musens fart (px per tidssteg),
        // så en snabb rörelse ger en knuff men aldrig en kast
        const mouse = ((event.clientX - lastPointer.x) / elapsed) * 1000 * STEP;
        const target = Math.max(-MAX_PUSH, Math.min(MAX_PUSH, mouse * PUSH));
        const current = weight.x - weight.px;
        weight.px -= (target - current) * GRIP;
      }
    }
    lastPointer = { x: event.clientX, y: event.clientY, time: now };
  });

  let previous = null;
  let backlog = 0;
  function frame(time) {
    if (previous !== null) {
      backlog = Math.min(backlog + (time - previous) / 1000, STEP * 8);
      while (backlog >= STEP) {
        step();
        backlog -= STEP;
      }
    }
    previous = time;
    drawStrap();
    placeCard();
    requestAnimationFrame(frame);
  }

  resizeCanvas();
  build(!reduceMotion);
  requestAnimationFrame(frame);

  new ResizeObserver(function () {
    resizeCanvas();
    relayout();
  }).observe(hero);
})();

// Ordväxlaren i rubriken: rullar rullen ett steg i taget, i sidled
(function () {
  const roller = document.querySelector(".roller");
  if (!roller) return;
  const drum = roller.querySelector(".roller__drum");
  const faces = Array.from(roller.querySelectorAll(".roller__face"));
  const STEP_DEGREES = 360 / faces.length;
  const PAUSE = 2600; // ms mellan varje ord

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let current = 0;
  let angle = 0;
  let widths = [];

  function showWidth(index) {
    roller.style.setProperty("--word-width", widths[index] + "px");
  }

  function start() {
    // Orden mäts på en rad utan att sidorna är bredare än texten
    faces.forEach((face) => { face.style.width = "auto"; face.style.right = "auto"; });
    widths = faces.map((face) => face.offsetWidth);
    faces.forEach((face) => { face.style.width = ""; face.style.right = ""; });

    // Lite luft mellan orden på rullen, så grannorden inte skymtar fram i vila
    const gap = parseFloat(getComputedStyle(roller).fontSize) * 1.1;
    roller.style.setProperty("--face-width", Math.max.apply(null, widths) + gap + "px");

    // Första bredden sätts utan övergång så ordet inte växer in vid sidladdning
    roller.style.transition = "none";
    showWidth(0);
    roller.offsetWidth;
    roller.style.transition = "";

    setInterval(function () {
      if (document.hidden) return;
      current = (current + 1) % faces.length;
      angle -= STEP_DEGREES; // minus = framsidan rör sig åt vänster
      drum.style.setProperty("--angle", angle + "deg");
      showWidth(current);
    }, PAUSE);
  }

  // Orden måste mätas med rätt typsnitt
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
})();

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
  const ITERATIONS = 16;      // hur noga avstånden löses varje steg
  const AIR = 0.994;        // luftmotstånd per steg (1 = inget)
  const CARD_WEIGHT = 0.04;   // kortet är ca 25 gånger tyngre än en bit band
  const CARD_DROP_RATIO = 0.782; // avstånd från fästet till kortets tyngdpunkt, som andel av kortets bredd
  const PUSH = 0.3;           // andel av musens fart som kortet kan få
  const MAX_PUSH = 5;         // högsta fart från musen, px per tidssteg
  const GRIP = 0.25;          // hur snabbt kortet tar upp musens fart

  // Utseende
  const STRAP_WIDTH_RATIO = 38 / 262; // bandets bredd som andel av kortets bredd
  const STRAP_INTO_CLIP = 8;  // bandet fortsätter in under hylsan

  let dpr = 1;
  let anchor = { x: 0, y: 0 };
  let rest = { x: 0, y: 0 };  // fästets plats när kortet vilar
  let rope = [];              // bandets punkter, rope[0] sitter fast
  let weight = null;          // kortets tyngdpunkt
  let texture = null;
  let cardDrop = 205;         // px från fästet till kortets tyngdpunkt
  let strapWidth = 38;        // bandets bredd i px

  // Läser platshållarens läge, d.v.s. var kortet ska hänga när det vilar
  function measure() {
    const heroBox = hero.getBoundingClientRect();
    const slotBox = slot.getBoundingClientRect();
    const strapLength = parseFloat(getComputedStyle(slot).getPropertyValue("--strap-length")) || 245;
    // Bredden styrs av CSS och är känd direkt. Höjden är 0 tills bilden laddats, och en pendel
    // med längd 0 gör att kortets vinkel flackar.
    cardDrop = Math.max(card.offsetWidth, 100) * CARD_DROP_RATIO;
    strapWidth = card.offsetWidth * STRAP_WIDTH_RATIO;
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
    weight = point(end.x + Math.sin(tilt) * cardDrop, end.y + Math.cos(tilt) * cardDrop, CARD_WEIGHT);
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
      keepDistance(end, weight, cardDrop);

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
      tether(weight, SEGMENT * (rope.length - 1) + cardDrop);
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
    tile.width = strapWidth * dpr;
    tile.height = height * dpr;
    const t = tile.getContext("2d");
    t.scale(dpr, dpr);

    const shade = t.createLinearGradient(0, 0, strapWidth, 0);
    shade.addColorStop(0, "#17492f");
    shade.addColorStop(0.16, "#2b7650");
    shade.addColorStop(0.5, "#36895e");
    shade.addColorStop(0.84, "#2a7049");
    shade.addColorStop(1, "#164730");
    t.fillStyle = shade;
    t.fillRect(0, 0, strapWidth, height);

    // Tvärgående och längsgående trådar
    t.fillStyle = "rgba(0, 0, 0, 0.13)";
    for (let y = 0; y < height; y += 3) t.fillRect(0, y, strapWidth, 1);
    t.fillStyle = "rgba(255, 255, 255, 0.07)";
    for (let x = 0; x < strapWidth; x += 2) t.fillRect(x, 0, 1, height);

    // Fint brus så ytan inte ser plastig ut
    for (let i = 0; i < strapWidth * height * 0.5; i++) {
      t.fillStyle = Math.random() < 0.5 ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.06)";
      t.fillRect(Math.random() * strapWidth, Math.random() * height, 1, 1);
    }

    // Sömmar längs kanterna
    t.fillStyle = "rgba(255, 255, 255, 0.45)";
    for (let y = 0; y < height; y += 8) {
      t.fillRect(4, y, 1.5, 5);
      t.fillRect(strapWidth - 5.5, y, 1.5, 5);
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

    const half = strapWidth / 2;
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
      const offscreen = a.y < -strapWidth && b.y < -strapWidth;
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
        ctx.fillRect(-half - 3, -3, strapWidth + 6, len + 6);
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
        wake();
      }
    }
    lastPointer = { x: event.clientX, y: event.clientY, time: now };
  });

  // Fysiken sover när kortet hängt stilla en stund, och väcks av musen eller en ändrad fönsterstorlek.
  // Annars skulle sidan räkna och rita 60 gånger per sekund i onödan.
  const REST_SPEED = 0.02; // px per steg som räknas som stilla
  const REST_FRAMES = 90;  // så många stilla bildrutor i rad innan den somnar
  let previous = null;
  let backlog = 0;
  let calm = 0;
  let asleep = false;

  function moving() {
    let fastest = 0;
    const all = rope.concat(weight);
    for (const p of all) {
      fastest = Math.max(fastest, Math.abs(p.x - p.px), Math.abs(p.y - p.py));
    }
    return fastest > REST_SPEED;
  }

  function wake() {
    calm = 0;
    if (!asleep) return;
    asleep = false;
    previous = null;
    requestAnimationFrame(frame);
  }

  // Heron räknas inte alls medan den är utanför bild, så scroll och navigationsbaren får hela tiden
  let heroVisible = true;
  new IntersectionObserver(function (entries) {
    heroVisible = entries[0].isIntersecting;
    if (heroVisible) wake();
  }).observe(hero);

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

    calm = moving() ? 0 : calm + 1;
    if (calm >= REST_FRAMES || !heroVisible) {
      asleep = true;
      return;
    }
    requestAnimationFrame(frame);
  }

  measure(); // läser kortets storlek först, bandets bredd och pendelns längd beror på den
  resizeCanvas();
  build(!reduceMotion);
  requestAnimationFrame(frame);

  new ResizeObserver(function () {
    measure();
    resizeCanvas();
    relayout();
    wake();
  }).observe(hero);
})();

// Ordväxlaren i rubriken, efter Componentrys FlippingWordSwap (componentry.dev):
// det gamla ordets bokstäver vänds bort och det nya ordets vänds in, en bokstav
// i taget. Här byter ordet automatiskt i stället för vid hover.
(function () {
  const flipper = document.querySelector(".flipper");
  if (!flipper) return;

  let WORDS = window.I18N ? I18N.words() : ["everyone", "empathy", "connection", "impact"];
  const DURATION = 400;      // ms för varje bokstavs vändning
  const STAGGER = 44;        // ms mellan varje bokstav
  const PAUSE = 3500;        // ms mellan varje ordbyte
  const ANGLE = 82;          // hur långt bokstäverna vänds (grader)
  const OVERLAP = 0.62;      // det nya ordet börjar vändas när 62 % av den gamla vändningen gått
  const EASE_IN = "cubic-bezier(0.32, 0, 0.67, 0)";   // GSAP power2.in
  const EASE_OUT = "cubic-bezier(0.33, 1, 0.68, 1)";  // GSAP power2.out

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const segmenter = typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

  function characters(text) {
    if (!segmenter) return Array.from(text);
    return Array.from(segmenter.segment(text), (part) => part.segment);
  }

  function makeLayer(word, kind) {
    const layer = document.createElement("span");
    layer.className = "flip__layer flip__layer--" + kind;
    for (const char of characters(word)) {
      const span = document.createElement("span");
      span.className = "flip__char";
      span.textContent = char;
      layer.appendChild(span);
    }
    return layer;
  }

  let index = 0;
  let busy = false;
  let layer = null;

  function swap() {
    if (busy) return;
    busy = true;

    index = (index + 1) % WORDS.length;
    const next = makeLayer(WORDS[index], "to");
    flipper.appendChild(next);

    const fromChars = Array.from(layer.children);
    const toChars = Array.from(next.children);
    const fromWidth = layer.offsetWidth;
    const toWidth = next.offsetWidth;
    layer.classList.add("flip__layer--from");

    const animations = [];

    // Gamla bokstäverna: svänger ut runt överkanten
    fromChars.forEach(function (char, i) {
      animations.push(
        char.animate(
          [
            { transform: "rotateX(0deg)", opacity: 1 },
            { transform: "rotateX(" + ANGLE + "deg)", opacity: 0 },
          ],
          { duration: DURATION, delay: i * STAGGER, easing: EASE_IN, fill: "both" }
        )
      );
    });

    // Nya bokstäverna: svänger in runt nederkanten
    toChars.forEach(function (char, i) {
      animations.push(
        char.animate(
          [
            { transform: "rotateX(-" + ANGLE + "deg)", opacity: 0 },
            { transform: "rotateX(0deg)", opacity: 1 },
          ],
          { duration: DURATION, delay: DURATION * OVERLAP + i * STAGGER, easing: EASE_OUT, fill: "both" }
        )
      );
    });

    // Rutan ändrar bredd till det nya ordets, så punkten följer med
    const total = DURATION * OVERLAP + (Math.max(fromChars.length, toChars.length) - 1) * STAGGER + DURATION;
    animations.push(
      flipper.animate(
        [{ width: fromWidth + "px" }, { width: toWidth + "px" }],
        { duration: total, easing: "cubic-bezier(0.45, 0, 0.25, 1)", fill: "both" }
      )
    );

    Promise.all(animations.map((a) => a.finished)).then(function () {
      const finished = next;
      finished.classList.remove("flip__layer--to");
      layer.remove();
      layer = finished;
      flipper.style.width = toWidth + "px";
      animations.forEach((a) => a.cancel());
      busy = false;
      if (pendingReset) showFirstWord();
    });
  }

  // Byter man språk börjar rubriken om med det första ordet på det nya språket
  let pendingReset = false;
  function showFirstWord() {
    pendingReset = false;
    index = 0;
    flipper.textContent = "";
    layer = makeLayer(WORDS[0], "from");
    flipper.appendChild(layer);
    flipper.style.width = layer.offsetWidth + "px";
  }

  document.addEventListener("i18n:change", function () {
    WORDS = I18N.words();
    if (!layer) return; // rubriken är inte uppsatt än, den börjar med rätt ord när den görs
    if (busy) pendingReset = true;
    else showFirstWord();
  });

  // Orden måste mätas med rätt typsnitt
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
    flipper.textContent = "";
    layer = makeLayer(WORDS[0], "from");
    flipper.appendChild(layer);
    flipper.style.width = layer.offsetWidth + "px";
    setInterval(function () {
      if (!document.hidden) swap();
    }, PAUSE);
  });
})();

// Projekt-karusellen, efter KokonutUI:s Momentum Rail (kokonutui.com/docs/cards/carousel-cards)
// Dra med musen: kortens fart projiceras fram till närmaste kort, och en fjäder
// (kritiskt dämpad, så ingen studs) drar spåret dit. Längst ut ger det ett
// gummiband. Pilar och tangenter flyttar ett kort i taget. Pekskärmar använder
// webbläsarens egen scroll med snap.
(function () {
  const rail = document.querySelector(".rail");
  if (!rail) return;
  const scroller = rail.querySelector(".rail__scroller");
  const track = rail.querySelector(".rail__track");
  const prevButton = rail.querySelector('[data-rail="prev"]');
  const nextButton = rail.querySelector('[data-rail="next"]');
  const currentLabel = rail.querySelector(".rail__current");
  const totalLabel = rail.querySelector(".rail__total");

  const STIFFNESS = 170;
  const DAMPING = 26;        // ungefär 2·√170: kritiskt dämpad
  const DECELERATION = 0.997; // som UIScrollView, per ms
  const DRAG_THRESHOLD = 4;  // px innan en tryckning räknas som drag

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const pad = (n) => String(n).padStart(2, "0");
  const maxScroll = () => scroller.scrollWidth - scroller.clientWidth;

  // Gummiband: töjningen avtar ju längre man drar förbi ändan
  const rubber = (overshoot, size) =>
    Math.sign(overshoot) * (1 - 1 / ((Math.abs(overshoot) * 0.55) / size + 1)) * size;

  // Scrollposition där varje kort hamnar i mitten
  function snapPoints() {
    const max = maxScroll();
    return Array.from(track.children, function (card) {
      const center = track.offsetLeft + card.offsetLeft + card.offsetWidth / 2;
      return clamp(center - scroller.clientWidth / 2, 0, max);
    });
  }

  function nearestIndex(points, pos) {
    let best = 0;
    for (let i = 1; i < points.length; i++) {
      if (Math.abs(points[i] - pos) < Math.abs(points[best] - pos)) best = i;
    }
    return best;
  }

  const s = {
    mode: "idle", // idle | pressing | dragging | spring
    pointerId: -1,
    startX: 0,
    startPos: 0,
    pos: 0,
    vel: 0,
    target: 0,
    samples: [],
    raf: 0,
    last: 0,
    caught: false, // trycket fångade ett rörligt spår, så släpp ska landa på ett kort
  };

  // Skriver en virtuell position: delen inom spannet scrollar på riktigt,
  // resten blir en dämpad förflyttning av spåret (gummibandet)
  function apply(pos) {
    const inRange = clamp(pos, 0, maxScroll());
    scroller.scrollLeft = inRange;
    const over = pos - inRange;
    track.style.transform =
      Math.abs(over) > 0.1
        ? "translate3d(" + (-rubber(over, scroller.clientWidth)).toFixed(2) + "px,0,0)"
        : "";
  }

  // Webbläsarens snap är av medan JS styr positionen
  function setFree(free) {
    scroller.dataset.free = String(free);
  }

  function step(now) {
    const dt = Math.min((now - s.last) / 1000, 1 / 30);
    s.last = now;
    // Flera små steg gör fjädern stabil vid vilken bildfrekvens som helst
    const h = dt / 4;
    for (let i = 0; i < 4; i++) {
      const accel = -STIFFNESS * (s.pos - s.target) - DAMPING * s.vel;
      s.vel += accel * h;
      s.pos += s.vel * h;
    }
    if (Math.abs(s.pos - s.target) < 0.5 && Math.abs(s.vel) < 8) {
      s.pos = s.target;
      s.vel = 0;
      s.mode = "idle";
      apply(s.target);
      setFree(false);
      return;
    }
    apply(s.pos);
    s.raf = requestAnimationFrame(step);
  }

  function springTo(target, velocity) {
    cancelAnimationFrame(s.raf);
    if (s.mode === "idle") s.pos = scroller.scrollLeft;
    s.target = target;
    s.vel = velocity;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.mode = "idle";
      s.pos = target;
      apply(target);
      setFree(false);
      return;
    }
    s.mode = "spring";
    setFree(true);
    s.last = performance.now();
    s.raf = requestAnimationFrame(step);
  }

  function goTo(index) {
    const points = snapPoints();
    const i = clamp(index, 0, points.length - 1);
    springTo(points[i], s.mode === "spring" ? s.vel : 0);
  }

  function currentIndex() {
    const pos = s.mode === "spring" ? s.target : scroller.scrollLeft;
    return nearestIndex(snapPoints(), pos);
  }

  // Släpphastighet i px/ms från de senaste 100 ms. Stannar man före släpp blir det ingen knuff.
  function releaseVelocity(now) {
    const first = s.samples[0];
    const last = s.samples[s.samples.length - 1] || first;
    const dt = last.t - first.t;
    if (dt <= 0 || now - last.t > 60) return 0;
    return -(last.x - first.x) / dt;
  }

  // Räknare och pilar
  const total = track.children.length;
  totalLabel.textContent = pad(total);
  const cards = Array.from(track.children);

  // Kortet i fokus visar hela texten, de andra förkortas (styrs av data-active i CSS)
  function showIndex(index) {
    cards.forEach(function (card, i) {
      if (i === index) card.setAttribute("data-active", "");
      else card.removeAttribute("data-active");
    });
    currentLabel.textContent = pad(index + 1);
    prevButton.setAttribute("aria-disabled", String(index === 0));
    nextButton.setAttribute("aria-disabled", String(index === total - 1));
  }

  let scrollRaf = 0;
  scroller.addEventListener("scroll", function () {
    cancelAnimationFrame(scrollRaf);
    scrollRaf = requestAnimationFrame(function () {
      showIndex(nearestIndex(snapPoints(), scroller.scrollLeft));
    });
  }, { passive: true });

  scroller.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    cancelAnimationFrame(s.raf);
    s.caught = s.mode === "spring";
    s.pos = s.caught ? s.pos : scroller.scrollLeft;
    s.mode = "pressing";
    s.pointerId = e.pointerId;
    s.startX = e.clientX;
    s.startPos = s.pos;
    s.samples = [{ t: e.timeStamp, x: e.clientX }];
  });

  scroller.addEventListener("pointermove", function (e) {
    if (e.pointerId !== s.pointerId) return;
    const dx = e.clientX - s.startX;
    if (s.mode === "pressing" && Math.abs(dx) > DRAG_THRESHOLD) {
      s.mode = "dragging";
      scroller.setPointerCapture(e.pointerId);
      scroller.dataset.dragging = "true";
      setFree(true);
    }
    if (s.mode !== "dragging") return;
    s.pos = s.startPos - dx;
    apply(s.pos);
    s.samples.push({ t: e.timeStamp, x: e.clientX });
    while (s.samples.length > 2 && e.timeStamp - s.samples[0].t > 100) s.samples.shift();
  });

  function onRelease(e) {
    if (e.pointerId !== s.pointerId) return;
    s.pointerId = -1;
    if (s.mode !== "dragging") {
      if (s.caught) {
        // Ett spår som fångats i farten landar på närmaste kort i stället för att frysa
        const points = snapPoints();
        springTo(points[nearestIndex(points, s.pos)], 0);
        return;
      }
      s.mode = "idle";
      setFree(false);
      return;
    }
    scroller.dataset.dragging = "false";
    suppressNextClick();
    const v = releaseVelocity(e.timeStamp);
    const projected = s.pos + (v * DECELERATION) / (1 - DECELERATION);
    const points = snapPoints();
    springTo(points[nearestIndex(points, projected)], v * 1000);
  }

  // Ett drag som slutar över ett kort ska inte öppna kortet. Länkar utan adress än (#) gör ingenting.
  let suppressClick = false;
  function suppressNextClick() {
    suppressClick = true;
    setTimeout(function () { suppressClick = false; }, 0);
  }
  // Kortet i fokus öppnas så här (som i reference/project_animate.png): resten av sidan bleknar mot projektsidans
  // bakgrundsfärg (navigationsbaren ligger kvar skarp), och kortets bild lyfter ut ur karusellen och glider till den
  // plats den har överst på projektsidan. Först då byts sida, och projektsidan börjar med bilden på plats.
  let zooming = false;
  const ZOOM_MS = 850;
  const HERO_RADIUS = "28px";
  const HERO_SHADOW = "0 2px 4px 0 rgba(15, 23, 42, 0.06), 0 20px 50px 0 rgba(15, 23, 42, 0.1)";
  const NO_SHADOW = "0 0 0 0 rgba(15, 23, 42, 0), 0 0 0 0 rgba(15, 23, 42, 0)";

  // Var bilden hamnar på projektsidan. Har projektsidan visats förut är platsen sparad och exakt. Annars räknas den ut
  // med samma mått som i CSS (.project__hero och .project__media), och projektsidan justerar de sista pixlarna själv.
  function projectHeroRect(url) {
    const viewport = document.documentElement.clientWidth;
    try {
      const saved = JSON.parse(localStorage.getItem("heroRect:" + new URL(url, location.href).pathname + ":" + viewport));
      if (saved && saved.width > 0) return saved;
    } catch (e) {}

    const clamp = function (min, value, max) { return Math.min(max, Math.max(min, value)); };
    const small = viewport <= 800;
    // Samma sidomarginal som CSS: --pad-x = max(clamp(20px, 7,3vw, 112px), (100vw - 1312px) / 2)
    const padding = Math.max(clamp(20, window.innerWidth * 0.073, 112), (window.innerWidth - 1312) / 2);
    const width = viewport - padding * 2;
    // Samma regler som .project__media: 16:9 men inte högre än ca 54 % av skärmen (4:3 på smala skärmar)
    const cap = Math.max(260, Math.min(544, window.innerHeight * 0.54));
      const height = Math.min(small ? width * 0.75 : width * 9 / 16, cap);
    // Bilden ligger under "← All projects"-länken (35 px hög) med 16 px luft, som i sin tur ligger under baren
    const top = (viewport <= 520 ? 78 : 90) + 35 + 16;
    return { left: padding, top: top, width: width, height: height };
  }

  function zoomIntoProject(card, url) {
    const media = card.querySelector(".card__media");
    const image = card.querySelector(".card__mockup");
    if (!media || !image || !media.animate) {
      window.location.href = url;
      return;
    }
    zooming = true;

    const r = media.getBoundingClientRect();
    const target = projectHeroRect(url);

    // Skärmen bleknar mot projektsidans bakgrund. Baren ligger över (z-index 300) och blir kvar.
    const scrim = document.createElement("div");
    scrim.className = "leave-scrim";
    scrim.setAttribute("aria-hidden", "true");
    document.body.appendChild(scrim);
    scrim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ZOOM_MS, easing: "cubic-bezier(0.4, 0, 0.6, 1)", fill: "forwards" });

    // Kopian av bilden, som lyfter ut över det blekta
    const zoom = document.createElement("div");
    zoom.className = "zoom";
    zoom.setAttribute("aria-hidden", "true");
    zoom.style.cssText =
      "left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px;height:" + r.height + "px;border-radius:16px 16px 0 0;";

    const zoomImage = document.createElement("img");
    zoomImage.alt = "";
    // Projekt med ett foto som blir bredare (Common Ground): fotot breddas i samma rörelse som bakgrunden växer
    const widePhoto = image.dataset.widePhoto ? new URL(image.dataset.widePhoto, location.href).href : "";
    let photo = null;
    let photoFrames = null;
    if (widePhoto) {
      photo = document.createElement("div");
      photo.className = "zoom__photo";
      zoomImage.src = widePhoto;
      photo.appendChild(zoomImage);
      zoom.appendChild(photo);
      // Samma mått som .project__photo i CSS: en kvadrat på min(84 % av höjden, 73 % av bredden), som på bredare skärmar blir 3:2
      const s0 = Math.min(r.height * 0.84, r.width * 0.73);
      const s1 = Math.min(target.height * 0.84, target.width * 0.73);
      const w1 = window.matchMedia("(min-width: 801px)").matches ? Math.min(s1 * 1.5, target.width * 0.92) : s1;
      photo.style.cssText = "width:" + s0 + "px;height:" + s0 + "px;border-radius:" + s0 * 0.063 + "px;";
      photoFrames = [
        { width: s0 + "px", height: s0 + "px", borderRadius: s0 * 0.063 + "px" },
        { width: w1 + "px", height: s1 + "px", borderRadius: s1 * 0.063 + "px" },
      ];
    } else {
      zoomImage.src = image.currentSrc || image.src;
      zoom.appendChild(zoomImage);
    }

    // Hovrar man kortet är bilden lite förstorad. Kopian börjar på samma storlek så att inget hoppar.
    const hoverTransform = getComputedStyle(image).transform;
    if (hoverTransform && hoverTransform !== "none") {
      (photo || zoomImage).animate([{ transform: hoverTransform }, { transform: "none" }], { duration: 350, easing: "ease-out", fill: "forwards" });
    }

    // Taggarna på bilden följer med in och tonas bort tidigt
    const tags = card.querySelector(".card__tags");
    if (tags) {
      const clone = tags.cloneNode(true);
      clone.className = "zoom__tags";
      zoom.appendChild(clone);
      clone.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: "forwards" });
    }

    document.body.appendChild(zoom);
    media.style.visibility = "hidden"; // originalet lämnar kortet, annars syns bilden dubbelt

    const animation = zoom.animate(
      [
        { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", borderRadius: "16px 16px 0 0", boxShadow: NO_SHADOW },
        { left: target.left + "px", top: target.top + "px", width: target.width + "px", height: target.height + "px", borderRadius: HERO_RADIUS, boxShadow: HERO_SHADOW },
      ],
      { duration: ZOOM_MS, easing: "cubic-bezier(0.65, 0, 0.25, 1)", fill: "forwards" }
    );
    if (photo) photo.animate(photoFrames, { duration: ZOOM_MS, easing: "cubic-bezier(0.65, 0, 0.25, 1)", fill: "forwards" });

    let gone = false;
    function go() {
      if (gone) return;
      gone = true;
      try {
        sessionStorage.setItem(
          "projectZoom",
          JSON.stringify({ src: zoomImage.src, wide: !!photo, t: Date.now(), rect: { left: target.left, top: target.top, width: target.width, height: target.height } })
        );
      } catch (e) {}
      window.location.href = url;
    }
    animation.finished.then(go, go);
    setTimeout(go, ZOOM_MS + 800); // reserv om animationen av någon anledning aldrig blir klar
  }

  // Kommer man tillbaka (bakåt-knappen) ska inget blekt eller flyttat ligga kvar
  window.addEventListener("pageshow", function () {
    zooming = false;
    document.querySelectorAll(".zoom, .leave-scrim").forEach(function (layer) {
      layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "forwards" }).finished.then(function () { layer.remove(); });
    });
    document.querySelectorAll(".card__media").forEach(function (media) { media.style.visibility = ""; });
  });

  // Ett klick på ett kort som inte är i fokus flyttar fokus dit i stället för att öppna kortet
  scroller.addEventListener("click", function (e) {
    const link = e.target.closest && e.target.closest(".card__link");
    const card = link && link.closest(".card");
    if (suppressClick || (link && link.getAttribute("href") === "#")) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (card && !suppressClick && !card.hasAttribute("data-active")) {
      e.preventDefault();
      e.stopPropagation();
      goTo(cards.indexOf(card));
    } else if (card && link && !suppressClick && link.getAttribute("href") !== "#") {
      // Kortet i fokus öppnas. Nya flikar och liknande (Ctrl/Cmd-klick) får fungera som vanligt.
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (zooming) {
        e.preventDefault();
        return;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      zoomIntoProject(card, link.href);
    }
  }, true);

  scroller.addEventListener("pointerup", onRelease);
  scroller.addEventListener("pointercancel", onRelease);
  scroller.addEventListener("lostpointercapture", onRelease);

  // Hjul eller beröring tar över från en pågående fjäder
  function onNativeInput() {
    if (s.mode !== "spring") return;
    cancelAnimationFrame(s.raf);
    s.mode = "idle";
    apply(clamp(s.pos, 0, maxScroll()));
    setFree(false);
  }
  scroller.addEventListener("wheel", onNativeInput, { passive: true });
  scroller.addEventListener("touchstart", onNativeInput, { passive: true });

  // Piltangenter flyttar ett kort, Home och End hoppar till ändarna
  scroller.addEventListener("keydown", function (e) {
    if (e.target !== scroller) return;
    const index = currentIndex();
    let next;
    if (e.key === "ArrowLeft") next = index - 1;
    else if (e.key === "ArrowRight") next = index + 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = total - 1;
    else return;
    e.preventDefault();
    goTo(next);
  });

  prevButton.addEventListener("click", function () { goTo(currentIndex() - 1); });
  nextButton.addEventListener("click", function () { goTo(currentIndex() + 1); });

  // Mäter varje korts fulla texthöjd (så att den kan fällas ut mjukt) och reserverar höjd för
  // den längsta textpanelen, så att sektionen inte ändrar höjd när fokus flyttas
  let measuredWidth = 0;
  function measureText() {
    measuredWidth = rail.clientWidth;
    rail.setAttribute("data-measuring", "");
    rail.style.removeProperty("--body-height");
    let tallest = 0;
    cards.forEach(function (card) {
      const text = card.querySelector(".card__text");
      card.style.setProperty("--text-full", text.offsetHeight + "px");
      tallest = Math.max(tallest, card.querySelector(".card__body").offsetHeight);
    });
    rail.removeAttribute("data-measuring");
    rail.style.setProperty("--body-height", tallest + "px");
  }

  // Mittenkortet är i fokus från början, så att det finns kort på båda sidor
  const startIndex = Math.floor((total - 1) / 2);
  showIndex(startIndex);
  measureText();
  function scrollToStart() {
    if (s.mode !== "idle") return;
    apply(snapPoints()[startIndex]);
    showIndex(startIndex);
  }
  scrollToStart();
  window.addEventListener("load", scrollToStart, { once: true });
  // Svenska och engelska texter är olika långa, så den längsta panelen mäts om när språket byts
  document.addEventListener("i18n:change", function () { measureText(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureText);
  new ResizeObserver(function () {
    if (rail.clientWidth !== measuredWidth) measureText();
  }).observe(rail);
})();

// Navigationsbaren: faller ner som en liten ruta när man scrollat en bit, breder ut sig till den
// stora, och går tillbaka (krymper, åker upp) när man är högst upp igen
(function () {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const expand = nav.querySelector(".nav__expand");
  const links = nav.querySelector(".nav__links");

  // true: baren faller in när sidan laddats och ligger kvar hela tiden. false: den visas först när man scrollat en bit.
  const ALWAYS_VISIBLE = true;
  const INTRO_DELAY = 700;     // ms efter laddning innan baren faller in (bara när ALWAYS_VISIBLE)
  const SHOW_AFTER = 120;      // px scroll innan baren visas
  const HIDE_BELOW = 40;       // px scroll under vilket baren döljs igen
  const EXPAND_DELAY = 380;    // ms från att den börjat falla tills den breder ut sig
  const COLLAPSE_DELAY = 420;  // ms från att den krympt tills den åker upp
  const COLLAPSE_MS = 420;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // En dämpad fjäder (mass 1) simuleras och görs om till en CSS-kurva med linear().
  // Den får en liten överskjutning och lugnar sig sedan, vilket känns mer naturligt än en bézierkurva.
  const supportsLinear = window.CSS && CSS.supports("animation-timing-function", "linear(0, 1)");
  function springCurve(stiffness, damping) {
    const dt = 1 / 240;
    const values = [0];
    let x = 0;
    let v = 0;
    let settledFor = 0;
    for (let t = 0; t < 3; t += dt) {
      v += (-stiffness * (x - 1) - damping * v) * dt;
      x += v * dt;
      values.push(x);
      settledFor = Math.abs(x - 1) < 0.002 && Math.abs(v) < 0.02 ? settledFor + 1 : 0;
      if (settledFor > 12) break;
    }
    const duration = (values.length * dt) * 1000;
    const points = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      points.push(values[Math.min(values.length - 1, Math.round((i / steps) * (values.length - 1)))].toFixed(4));
    }
    points[points.length - 1] = "1";
    return { duration: duration, easing: "linear(" + points.join(", ") + ")" };
  }
  const SPRING = supportsLinear
    ? springCurve(150, 19)
    : { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };

  // Animerar länkdelens bredd från där den är nu till full bredd (öppna) eller 0 (stänga)
  let widthAnimation = null;
  function animateWidth(open, from) {
    const to = open ? links.offsetWidth : 0;
    if (widthAnimation) widthAnimation.cancel();
    if (reduceMotion || Math.abs(from - to) < 1) return;
    const timing = open
      ? { duration: SPRING.duration, easing: SPRING.easing }
      : { duration: COLLAPSE_MS, easing: "cubic-bezier(0.4, 0, 0.2, 1)" };
    widthAnimation = expand.animate(
      [{ width: from + "px" }, { width: to + "px" }],
      Object.assign({ fill: "both" }, timing)
    );
    widthAnimation.onfinish = function () {
      widthAnimation.cancel(); // därefter gäller CSS (auto när stor, 0 annars)
      widthAnimation = null;
    };
  }

  let timer = 0;
  let target = "hidden";

  function setState(state) {
    // Startbredden mäts före bytet, eftersom CSS direkt sätter slutbredden
    const before = expand.getBoundingClientRect().width;
    nav.dataset.state = state;
    // Kom ihåg att baren visats, så att nästa sida kan börja med den på plats
    if (state === "big") {
      try { sessionStorage.setItem("navShown", "1"); } catch (e) {}
    }
    if (state === "big") animateWidth(true, before);
    else if (before > 0) animateWidth(false, before);
  }

  function goTo(next) {
    if (next === target) return;
    target = next;
    clearTimeout(timer);

    const current = nav.dataset.state;
    if (next === "big") {
      if (current === "hidden") {
        setState("small");
        timer = setTimeout(function () { setState("big"); }, EXPAND_DELAY);
      } else {
        setState("big");
      }
    } else {
      // Tillbaka högst upp: först krymper den, sedan åker den upp
      if (current === "big") {
        setState("small");
        timer = setTimeout(function () { setState("hidden"); }, COLLAPSE_DELAY);
      } else {
        setState("hidden");
      }
    }
  }

  let ticking = false;
  function onScroll() {
    if (ALWAYS_VISIBLE) return;
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      const y = window.scrollY;
      if (y > SHOW_AFTER) goTo("big");
      else if (y < HIDE_BELOW) goTo("hidden");
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  // Kommer man från en annan sida där baren redan visats ligger den kvar på plats i stället för att falla in igen
  const persisted = ALWAYS_VISIBLE && document.documentElement.classList.contains("nav-persist");
  if (persisted) {
    nav.dataset.state = "big";
    target = "big";
    // Hjälp-klassen (som stänger av övergångarna) tas bort först när sidan hunnit målas
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { document.documentElement.classList.remove("nav-persist"); });
    });
  } else if (ALWAYS_VISIBLE) {
    setTimeout(function () { goTo("big"); }, INTRO_DELAY);
  } else {
    onScroll();
  }
})();

// Kontakt: tonar fram innehållet när man scrollar dit, och kopierar e-postadressen med ett klick
(function () {
  const contact = document.querySelector(".contact");
  if (!contact) return;

  // Innehållet tonas fram en bit i taget när sektionen kommer i bild
  const items = contact.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    contact.classList.add("is-ready");
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (item) { observer.observe(item); });
  }

  // Kopiera e-postadressen och telefonnumret: varje knapp har sin egen bock och bubbla
  contact.querySelectorAll("[data-copy]").forEach(setUpCopyButton);

  function setUpCopyButton(copyButton) {
    const status = copyButton.querySelector("[data-copy-status]");
    const kind = copyButton.dataset.copyKind === "phone" ? "copiedPhone" : "copiedEmail";
    let resetTimer = 0;

    // Ikonen byts mot en bock och en bubbla visar vad som hände. Skärmläsare får samma besked via status.
    function showResult(ok) {
      const message = ok ? I18N.t("copied") : I18N.t("copyFailed");
      copyButton.dataset.tip = message;
      copyButton.dataset.state = ok ? "copied" : "failed";
      status.textContent = ok ? I18N.t(kind) : message;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(function () {
        delete copyButton.dataset.state;
        status.textContent = "";
      }, 2000);
    }

    // Reserv för webbläsare utan clipboard-API: markera texten så att man kan kopiera själv
    function fallbackCopy() {
      const value = copyButton.closest(".contact__item").querySelector(".contact__value");
      let ok = false;
      try {
        const range = document.createRange();
        range.selectNodeContents(value);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        ok = document.execCommand("copy");
      } catch (e) {}
      showResult(ok);
    }

    copyButton.addEventListener("click", function () {
      const text = copyButton.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { showResult(true); }, fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  }
})();

// Meddelandeformuläret: öppnas av "Send me a message" och skickas via FormSubmit (formsubmit.co), som
// vidarebefordrar meddelandet till mottagaren nedan. Inget konto behövs, men mottagaren måste bekräfta
// sin adress en gång via länken i FormSubmits första mejl.
(function () {
  // Adressen kan bytas mot den slumpade sträng som FormSubmit skickar efter bekräftelsen
  const FORM_ENDPOINT = "https://formsubmit.co/ajax/simon.a.strandh@gmail.com";
  const FALLBACK_EMAIL = "simon.a.strandh@gmail.com"; // visas om något går fel
  const TIMEOUT_MS = 60000; // FormSubmit kan svara långsamt

  const dialog = document.getElementById("message-dialog");
  const openers = document.querySelectorAll("[data-open-message]");
  // Utan stöd för <dialog> gör länkarna som förut, de öppnar en mejlruta
  if (!dialog || typeof dialog.showModal !== "function" || !openers.length) return;

  const form = dialog.querySelector("form");
  const formView = dialog.querySelector('[data-view="form"]');
  const doneView = dialog.querySelector('[data-view="done"]');
  const doneTitle = dialog.querySelector("[data-done-title]");
  const doneText = dialog.querySelector("[data-done-text]");
  const errorBox = dialog.querySelector("[data-form-error]");
  const submitButton = dialog.querySelector("[data-submit]");
  const submitLabel = dialog.querySelector("[data-submit-label]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lastOpener = null;
  let sending = false;

  const messageKeys = { name: "errName", email: "errEmail", message: "errMessage" };

  function showView(name) {
    formView.hidden = name !== "form";
    doneView.hidden = name !== "done";
  }

  function hideError() {
    errorBox.hidden = true;
    errorBox.textContent = "";
  }

  function open(opener) {
    lastOpener = opener || null;
    showView("form");
    hideError();
    dialog.classList.remove("is-closing");
    dialog.showModal();
    document.documentElement.classList.add("modal-open");
  }

  function close() {
    if (!dialog.open || dialog.classList.contains("is-closing")) return;
    const finish = function () {
      dialog.classList.remove("is-closing");
      dialog.close();
    };
    if (reduceMotion) return finish();
    dialog.classList.add("is-closing");
    setTimeout(finish, 190);
  }

  dialog.addEventListener("close", function () {
    document.documentElement.classList.remove("modal-open");
    if (lastOpener && lastOpener.focus) lastOpener.focus({ preventScroll: true });
  });

  // Esc stänger med samma mjuka animation
  dialog.addEventListener("cancel", function (e) {
    e.preventDefault();
    close();
  });

  // Klick utanför rutan stänger
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) close();
  });
  dialog.querySelectorAll("[data-modal-close]").forEach(function (button) {
    button.addEventListener("click", close);
  });

  openers.forEach(function (opener) {
    opener.addEventListener("click", function (e) {
      e.preventDefault();
      open(opener);
    });
  });

  // Validering med egna meddelanden under fälten
  function validate() {
    let firstInvalid = null;
    ["name", "email", "message"].forEach(function (name) {
      const field = form.elements[name];
      const wrapper = field.closest(".field");
      const error = wrapper.querySelector(".field__error");
      const value = field.value.trim();
      const bad = !value || (name === "email" && !field.checkValidity());
      wrapper.classList.toggle("is-invalid", bad);
      field.setAttribute("aria-invalid", String(bad));
      error.hidden = !bad;
      error.textContent = bad ? I18N.t(messageKeys[name]) : "";
      if (bad && !firstInvalid) firstInvalid = field;
    });
    return firstInvalid;
  }

  // Rättar fältet medan man skriver, när det redan markerats som fel
  form.addEventListener("input", function (e) {
    const wrapper = e.target.closest(".field");
    if (wrapper && wrapper.classList.contains("is-invalid")) validate();
  });

  function setSending(on) {
    sending = on;
    submitButton.disabled = on;
    submitButton.setAttribute("aria-busy", String(on));
    submitLabel.textContent = on ? I18N.t("sending") : I18N.t("send");
  }

  // Felmeddelandet visar alltid ett sätt att nå mig ändå, och det man skrivit finns kvar
  function showError(text) {
    errorBox.textContent = "";
    errorBox.append(text + I18N.t("alsoEmail"));
    const link = document.createElement("a");
    link.href = "mailto:" + FALLBACK_EMAIL;
    link.textContent = FALLBACK_EMAIL;
    errorBox.append(link, ".");
    errorBox.hidden = false;
  }

  function showSuccess(name, email) {
    const first = name.split(/\s+/)[0];
    doneTitle.textContent = I18N.t("sentTitle");
    doneText.textContent = I18N.t("sentText", { first: first, email: email });
    showView("done");
    form.reset();
    doneTitle.focus();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;
    hideError();

    const invalid = validate();
    if (invalid) {
      invalid.focus();
      return;
    }

    // Spamfällan: robotar kryssar i det dolda fältet. Då låtsas vi att det gick bra och skickar inget.
    if (form.elements.botcheck.checked) {
      showSuccess(form.elements.name.value.trim(), form.elements.email.value.trim());
      return;
    }

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const company = form.elements.company.value.trim();
    const topic = form.elements.topic.value;

    const payload = {
      _subject: topic + " - message from " + name + (company ? " (" + company + ")" : ""),
      _template: "table",
      _captcha: "false",
      name: name,
      email: email, // FormSubmit använder den som svarsadress
      company: company || "-",
      topic: topic,
      message: form.elements.message.value.trim(),
    };

    const data = new FormData();
    Object.keys(payload).forEach(function (key) { data.append(key, payload[key]); });

    setSending(true);
    const controller = new AbortController();
    const timeout = setTimeout(function () { controller.abort(); }, TIMEOUT_MS);

    fetch(FORM_ENDPOINT, {
      method: "POST",
      // Som formulärdata i stället för JSON, då slipper webbläsaren göra ett extra kontrollanrop först
      headers: { Accept: "application/json" },
      body: data,
      signal: controller.signal,
    })
      .then(function (response) {
        return response.json().then(function (json) { return { ok: response.ok, json: json }; });
      })
      .then(function (result) {
        // FormSubmit svarar med texten "true" eller "false"
        if (result.ok && result.json && String(result.json.success) === "true") {
          showSuccess(name, email);
        } else {
          showError(I18N.t("failed"));
        }
      })
      .catch(function () {
        showError(I18N.t("network"));
      })
      .finally(function () {
        clearTimeout(timeout);
        setSending(false);
      });
  });
})();

// Om mig: tonar fram innehållet när man scrollar dit
(function () {
  const about = document.querySelector(".about");
  if (!about || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  about.classList.add("is-ready");
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  about.querySelectorAll("[data-reveal]").forEach(function (item) { observer.observe(item); });
})();

// Navigationsbaren markerar den sektion man är i just nu
(function () {
  const links = Array.from(document.querySelectorAll('.nav__links a[href^="#"]'));
  if (!links.length || !("IntersectionObserver" in window)) return;

  const byId = {};
  links.forEach(function (link) {
    const id = link.getAttribute("href").slice(1);
    const section = document.getElementById(id);
    if (section) byId[id] = { link: link, section: section };
  });

  function setActive(id) {
    links.forEach(function (link) {
      if (id && byId[id] && byId[id].link === link) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  // En sektion räknas som aktiv när den ligger över en smal linje en bit ner från skärmens överkant
  const order = Object.keys(byId);
  const visible = new Set();

  function update() {
    // Om flera räknas vinner den som kommer sist på sidan
    let active = null;
    order.forEach(function (id) { if (visible.has(id)) active = id; });
    // Längst ned på sidan hinner den sista (korta) sektionen aldrig nå linjen, så då räknas den som aktiv
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
    if (atBottom) active = order[order.length - 1];
    setActive(active);
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) visible.add(entry.target.id);
      else visible.delete(entry.target.id);
    });
    update();
  }, { rootMargin: "-35% 0px -64% 0px" });

  order.forEach(function (id) { observer.observe(byId[id].section); });

  let ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; update(); });
  }, { passive: true });
})();

// Projektsidor: kommer man från ett kort ligger kopian av kortets bild redan där den slutade på startsidan
// (html.is-arriving, se sidans <head>). Här justeras den de sista pixlarna mot den riktiga platsen, och texten i
// toppen tonas in. Platsen sparas, så att nästa övergång från startsidan blir exakt.
(function () {
  const media = document.querySelector(".project__media");
  const root = document.documentElement;

  function saveRect() {
    if (!media) return;
    const r = media.getBoundingClientRect();
    try {
      localStorage.setItem(
        "heroRect:" + location.pathname + ":" + root.clientWidth,
        JSON.stringify({ left: r.left, top: r.top, width: r.width, height: r.height })
      );
    } catch (e) {}
  }

  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  const cover = document.querySelector(".zoom--arriving");

  if (!cover || !media || !cover.animate) {
    if (cover) cover.remove();
    root.classList.remove("is-arriving");
    fontsReady.then(function () { requestAnimationFrame(saveRect); });
    return;
  }

  let done = false;
  function finish() {
    if (done) return;
    done = true;
    root.classList.remove("is-arriving");
    cover.remove();
  }

  function start() {
    // Platsen mäts först när typsnitt och layout har satt sig
    const to = media.getBoundingClientRect();
    const from = cover.getBoundingClientRect();
    saveRect();
    document.dispatchEvent(new Event("project:arrive")); // texten i toppen tonas in

    const off = Math.max(Math.abs(to.left - from.left), Math.abs(to.top - from.top), Math.abs(to.width - from.width), Math.abs(to.height - from.height));
    if (off < 1.5) {
      setTimeout(finish, 60);
      return;
    }
    // Det som skiljer är bara de sista pixlarna, så det blir en mjuk liten justering
    const animation = cover.animate(
      [
        { left: from.left + "px", top: from.top + "px", width: from.width + "px", height: from.height + "px" },
        { left: to.left + "px", top: to.top + "px", width: to.width + "px", height: to.height + "px" },
      ],
      { duration: 450, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
    );
    animation.finished.then(finish, finish);
  }

  fontsReady.then(function () {
    requestAnimationFrame(function () { setTimeout(start, 80); });
  });
  setTimeout(finish, 5000); // reserv
})();

// Projektsidor: tonar fram innehållet när man scrollar dit
(function () {
  const project = document.querySelector(".project");
  if (!project || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  project.classList.add("is-ready");
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  const arriving = document.documentElement.classList.contains("is-arriving");
  const heroItems = project.querySelectorAll(".project__hero [data-reveal]");
  project.querySelectorAll("[data-reveal]").forEach(function (item) {
    // Toppen väntar på att bilden ska börja krympa när man kommer från ett kort
    if (arriving && item.closest(".project__hero")) return;
    observer.observe(item);
  });
  if (arriving) {
    let started = false;
    const observeHero = function () {
      if (started) return;
      started = true;
      heroItems.forEach(function (item) { observer.observe(item); });
    };
    document.addEventListener("project:arrive", observeHero, { once: true });
    setTimeout(observeHero, 3000); // reserv
  }
})();

// Videor som spelas först när de syns och stoppas när de försvinner. Vid "minskad rörelse" spelas de inte automatiskt.
(function () {
  const videos = document.querySelectorAll("video[data-lazy-play]");
  if (!videos.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    videos.forEach(function (video) { video.controls = true; video.preload = "metadata"; });
    return;
  }
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const video = entry.target;
        const playing = video.play();
        // Blockeras uppspelningen (till exempel i strömsparläge) syns uppspelningsknappar, så att man kan starta den själv
        if (playing && playing.catch) playing.catch(function () { video.controls = true; });
      } else {
        entry.target.pause();
      }
    });
  }, { threshold: 0.35 });
  videos.forEach(function (video) { observer.observe(video); });
})();

// Foto i projektets topp som börjar kvadratiskt (som på kortet) och blir mjukt bredare när sidan har landat
(function () {
  const photo = document.querySelector(".project__photo");
  if (!photo) return;
  const root = document.documentElement;
  let widened = false;
  function widen() {
    if (widened) return;
    widened = true;
    requestAnimationFrame(function () { requestAnimationFrame(function () { photo.classList.add("is-wide"); }); });
  }
  if (root.classList.contains("is-arriving")) {
    // Kommer man från kortet breddades fotot redan under övergången, så här är det brett direkt utan animation
    widened = true;
    photo.style.transition = "none";
    photo.classList.add("is-wide");
    photo.offsetWidth; // sätt bredden innan övergången slås på igen
    photo.style.transition = "";
    return;
  }
  // Direkt besök eller omladdning. Kort väntan så att det syns att den växer
  setTimeout(widen, 450);
})();

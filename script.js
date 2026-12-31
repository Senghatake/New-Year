/* ==========================================================================
   A LITTLE SURPRISE FOR VONTEY — NEW YEAR 2027
   Pure Vanilla JavaScript (Zero Frameworks, Zero External Runtime Libraries)
   ========================================================================== */

/**
 * DEPLOYMENT CONFIG
 * --------------------------------------------------------------------------
 * Before publishing, this placeholder is used for the keepsake QR code.
 * After deploying to GitHub Pages, replace `publicUrl` with your real live URL,
 * e.g. "https://yourusername.github.io/for-vontey-2027/"
 */
const SITE_CONFIG = {
  placeholderUrl: "https://YOUR-USERNAME.github.io/for-vontey-2027/",
  publicUrl: "https://YOUR-USERNAME.github.io/for-vontey-2027/",
};

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Exact romantic letter (verbatim) */
const LETTER_PARAGRAPHS = [
  { text: "To My Favorite Person, My Princess ❤️", type: "salutation" },
  {
    text: "As 2026 comes to an end, I just want to take a moment to tell you how grateful I am to have you in my life.",
    type: "body",
  },
  {
    text: "This year gave me many memories, but one of the most beautiful things it gave me was you. I'm thankful for every little moment we shared, every smile, every conversation, every laugh, and even the quiet moments when we simply enjoyed being together.",
    type: "body",
  },
  {
    text: "I don't know exactly what 2027 will bring us. Maybe there will be beautiful days, difficult days, unexpected challenges, and new adventures. But one thing I hope for is that we continue choosing each other through it all.",
    type: "body",
  },
  {
    text: "I hope this new year brings you happiness, good health, success in your studies, and everything your heart wishes for. I hope you never lose your beautiful smile, and whenever life gets difficult, I hope you remember that you have someone who believes in you, supports you, and is always cheering for you.",
    type: "body",
  },
  {
    text: "I may not be perfect, and I may not always know the right words to say, but I promise to keep learning how to love you better, understand you more, and make you feel appreciated.",
    type: "body",
  },
  {
    text: "Let's make more memories together in 2027. More little dates, more laughter, more adventures, more pictures, and hopefully one day, more winter mornings together, watching the snow fall. ❄️",
    type: "body",
  },
  {
    text: "Thank you for being my happiness, my comfort, and my favorite person.",
    type: "body",
  },
  { text: "Happy New Year 2027, my princess. ❤️", type: "body" },
  {
    text: "I hope this year is beautiful for you, for me, and for us.",
    type: "body",
  },
  { text: "With all my love,", type: "closing" },
  { text: "Your ST ❤️", type: "signature" },
];

/* ==========================================================================
   1. Ambient Twinkling Stars Canvas
   ========================================================================== */
function initStars() {
  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let stars = [];
  let rafId = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(90, Math.max(36, Math.floor((width * height) / 19000)));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.45 + 0.45,
      baseAlpha: Math.random() * 0.42 + 0.16,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.0014 + 0.0006,
      warm: Math.random() > 0.35,
    }));
  }

  function render(time) {
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      const twinkle = REDUCED_MOTION ? 0.8 : 0.45 + 0.55 * Math.sin(time * s.speed + s.phase);
      const alpha = s.baseAlpha * twinkle;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.warm
        ? `rgba(255, 244, 224, ${alpha.toFixed(3)})`
        : `rgba(248, 221, 229, ${alpha.toFixed(3)})`;
      ctx.fill();
    }
    if (!REDUCED_MOTION) {
      rafId = requestAnimationFrame(render);
    }
  }

  resize();
  window.addEventListener("resize", resize);
  render(0);

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
  };
}

/* ==========================================================================
   2. Drifting Rose Petals
   ========================================================================== */
function initRosePetals() {
  const layer = document.getElementById("petal-layer");
  if (!layer || REDUCED_MOTION) return;

  const isMobile = window.innerWidth < 640;
  const count = isMobile ? 12 : 20;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i += 1) {
    const petal = document.createElement("span");
    petal.className = "rose-petal";
    const size = (10 + Math.random() * 10).toFixed(1);
    const left = (Math.random() * 100).toFixed(2);
    const duration = (12 + Math.random() * 12).toFixed(2);
    const delay = (-Math.random() * 20).toFixed(2);
    const sway = (Math.random() > 0.5 ? 1 : -1) * (28 + Math.random() * 54);
    const opacity = (0.28 + Math.random() * 0.42).toFixed(2);

    petal.style.left = `${left}vw`;
    petal.style.setProperty("--petal-size", `${size}px`);
    petal.style.setProperty("--petal-duration", `${duration}s`);
    petal.style.setProperty("--petal-delay", `${delay}s`);
    petal.style.setProperty("--petal-sway", `${sway.toFixed(0)}px`);
    petal.style.setProperty("--petal-opacity", opacity);
    fragment.appendChild(petal);
  }

  layer.appendChild(fragment);
}

/* ==========================================================================
   3. Floating Hearts Burst Generator
   ========================================================================== */
function spawnHearts(originX, originY, count = 10) {
  if (REDUCED_MOTION) return;
  const layer = document.getElementById("heart-burst-layer");
  if (!layer) return;

  const colors = ["#E8A0B4", "#F8DDE5", "#D8B477", "#FFF7F0", "#DF7E9A"];
  const glyphs = ["♥", "♡", "❤"];

  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];

    const size = 14 + Math.random() * 18;
    const dx = (Math.random() - 0.5) * 180;
    const rise = 140 + Math.random() * 180;
    const duration = 1.6 + Math.random() * 1.1;
    const rot = (Math.random() - 0.5) * 44;

    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    heart.style.setProperty("--x", `${originX}px`);
    heart.style.setProperty("--y", `${originY}px`);
    heart.style.setProperty("--dx", `${dx.toFixed(0)}px`);
    heart.style.setProperty("--rise", `${rise.toFixed(0)}px`);
    heart.style.setProperty("--rot", `${rot.toFixed(0)}deg`);
    heart.style.setProperty("--heart-size", `${size.toFixed(0)}px`);
    heart.style.setProperty("--heart-duration", `${duration.toFixed(2)}s`);
    heart.style.animationDelay = `${(i * 0.045).toFixed(3)}s`;

    layer.appendChild(heart);
    window.setTimeout(() => {
      heart.remove();
    }, (duration + 0.5) * 1000);
  }
}

function spawnHeartShower() {
  if (REDUCED_MOTION) return;
  const width = window.innerWidth;
  const height = window.innerHeight;
  for (let i = 0; i < 6; i += 1) {
    window.setTimeout(() => {
      const x = width * (0.14 + Math.random() * 0.72);
      const y = height * (0.58 + Math.random() * 0.28);
      spawnHearts(x, y, 5);
    }, i * 160);
  }
}

/* ==========================================================================
   4. Gentle Romantic Music Box (Pure Web Audio API — Never Autoplays)
   ========================================================================== */
const RomanticAudio = (() => {
  let ctx = null;
  let masterGain = null;
  let timer = null;
  let isPlaying = false;
  let stepIndex = 0;

  // Gentle waltz arpeggio in F major / D minor (warm music-box feel)
  const melody = [
    [349.23, 261.63], // F4 + C4
    [440.0],
    [523.25],
    [329.63, 220.0], // E4 + A3
    [440.0],
    [493.88],
    [293.66, 233.08], // D4 + Bb3
    [349.23],
    [440.0],
    [261.63, 196.0], // C4 + G3
    [392.0],
    [349.23],
  ];

  function ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0;
      masterGain.connect(ctx.destination);
    }
    return ctx;
  }

  function playNote(freq, startOffset, duration, volume) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime + startOffset;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.14;

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.045);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.08);
    overtone.stop(now + duration + 0.08);
  }

  function tick() {
    if (!isPlaying) return;
    const chord = melody[stepIndex % melody.length];
    chord.forEach((freq, idx) => {
      playNote(freq, idx * 0.06, idx === 0 ? 1.85 : 1.4, idx === 0 ? 0.28 : 0.16);
    });
    stepIndex += 1;
    timer = window.setTimeout(tick, 680);
  }

  async function toggle() {
    const audioCtx = ensureContext();
    if (!audioCtx || !masterGain) return false;

    if (audioCtx.state === "suspended") {
      await audioCtx.resume();
    }

    if (isPlaying) {
      isPlaying = false;
      if (timer) window.clearTimeout(timer);
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.22);
      return false;
    }

    isPlaying = true;
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.setTargetAtTime(0.28, audioCtx.currentTime, 0.45);
    tick();
    return true;
  }

  return { toggle };
})();

/* ==========================================================================
   5. Envelope & Letter Reveal Experience
   ========================================================================== */
function createLetterController() {
  const envelopeTrigger = document.getElementById("envelope-trigger");
  const toggleBtn = document.getElementById("toggle-envelope-btn");
  const skipBtn = document.getElementById("skip-animation-btn");
  const rereadBtn = document.getElementById("reread-letter-btn");
  const paperWrapper = document.getElementById("letter-paper-wrapper");
  const contentEl = document.getElementById("letter-content");
  const instructionEl = document.getElementById("envelope-instruction");

  let isOpen = false;
  let revealTimers = [];

  function clearRevealTimers() {
    revealTimers.forEach((id) => window.clearTimeout(id));
    revealTimers = [];
  }

  function renderLetterNodes() {
    contentEl.innerHTML = "";
    LETTER_PARAGRAPHS.forEach((item) => {
      const p = document.createElement("p");
      p.className = "letter-paragraph";
      if (item.type === "salutation") p.classList.add("is-salutation");
      if (item.type === "closing") p.classList.add("is-closing");
      if (item.type === "signature") p.classList.add("is-signature");
      p.textContent = item.text;
      contentEl.appendChild(p);
    });
  }

  function showAllImmediately() {
    clearRevealTimers();
    const nodes = contentEl.querySelectorAll(".letter-paragraph");
    nodes.forEach((node) => node.classList.add("is-shown"));
    skipBtn.hidden = true;
  }

  function animateParagraphs() {
    clearRevealTimers();
    renderLetterNodes();
    const nodes = Array.from(contentEl.querySelectorAll(".letter-paragraph"));

    if (REDUCED_MOTION) {
      nodes.forEach((node) => node.classList.add("is-shown"));
      skipBtn.hidden = true;
      return;
    }

    skipBtn.hidden = false;
    let delay = 220;
    nodes.forEach((node, index) => {
      const id = window.setTimeout(() => {
        node.classList.add("is-shown");
        if (index === nodes.length - 1) {
          skipBtn.hidden = true;
        }
      }, delay);
      revealTimers.push(id);
      delay += index === 0 ? 520 : Math.min(680, Math.max(360, itemLengthDelay(nodes[index].textContent)));
    });
  }

  function itemLengthDelay(text) {
    return (text || "").length * 4.5 + 220;
  }

  function openEnvelope() {
    if (isOpen) return;
    isOpen = true;
    envelopeTrigger.classList.add("is-open");
    envelopeTrigger.setAttribute("aria-expanded", "true");
    toggleBtn.textContent = "Close Envelope";
    instructionEl.textContent = "Your letter is open. Take your time reading every word.";

    const rect = envelopeTrigger.getBoundingClientRect();
    spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);

    const openTimer = window.setTimeout(() => {
      paperWrapper.hidden = false;
      animateParagraphs();
      paperWrapper.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "nearest" });
    }, REDUCED_MOTION ? 0 : 480);
    revealTimers.push(openTimer);
  }

  function closeEnvelope() {
    clearRevealTimers();
    isOpen = false;
    envelopeTrigger.classList.remove("is-open");
    envelopeTrigger.setAttribute("aria-expanded", "false");
    toggleBtn.textContent = "Open Envelope";
    skipBtn.hidden = true;
    paperWrapper.hidden = true;
    instructionEl.textContent = "Tap the envelope below to break the wax seal and open your New Year letter.";
  }

  function toggle() {
    if (isOpen) {
      closeEnvelope();
    } else {
      openEnvelope();
    }
  }

  envelopeTrigger.addEventListener("click", openEnvelope);
  toggleBtn.addEventListener("click", toggle);
  skipBtn.addEventListener("click", showAllImmediately);
  rereadBtn.addEventListener("click", () => {
    paperWrapper.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "start" });
    animateParagraphs();
  });

  renderLetterNodes();
  return { reset: closeEnvelope };
}

/* ==========================================================================
   6. Romantic Fireworks Canvas (Final Surprise Section)
   ========================================================================== */
function createFireworksController() {
  const canvas = document.getElementById("fireworks-canvas");
  if (!canvas) return { launchBurst: () => {}, startLoop: () => {}, stopLoop: () => {} };
  const ctx = canvas.getContext("2d");
  if (!ctx) return { launchBurst: () => {}, startLoop: () => {}, stopLoop: () => {} };

  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = null;
  let autoTimer = null;

  const palette = ["#F8DDE5", "#E8A0B4", "#D8B477", "#FFF7F0", "#E8C382"];

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = parent.clientWidth;
    height = parent.clientHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function launchBurst(x, y) {
    if (REDUCED_MOTION) return;
    if (!width || !height) resize();
    const cx = x ?? width * (0.18 + Math.random() * 0.64);
    const cy = y ?? height * (0.16 + Math.random() * 0.38);
    const color = palette[Math.floor(Math.random() * palette.length)];
    const sparkCount = 46;

    for (let i = 0; i < sparkCount; i += 1) {
      const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.14;
      const speed = 1.4 + Math.random() * 3.1;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.012,
        radius: 1.5 + Math.random() * 1.8,
        color,
      });
    }

    if (!rafId) {
      rafId = requestAnimationFrame(step);
    }
  }

  function step() {
    ctx.clearRect(0, 0, width, height);
    particles = particles.filter((p) => p.alpha > 0.02);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.032; // gentle gravity
      p.vx *= 0.985;
      p.alpha -= p.decay;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    if (particles.length > 0) {
      rafId = requestAnimationFrame(step);
    } else {
      rafId = null;
    }
  }

  function startLoop() {
    if (REDUCED_MOTION) return;
    resize();
    launchBurst(width * 0.28, height * 0.28);
    window.setTimeout(() => launchBurst(width * 0.72, height * 0.24), 280);
    window.setTimeout(() => launchBurst(width * 0.5, height * 0.2), 560);

    if (autoTimer) window.clearInterval(autoTimer);
    autoTimer = window.setInterval(() => {
      launchBurst();
    }, 2400);
  }

  function stopLoop() {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
    particles = [];
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    ctx.clearRect(0, 0, width, height);
  }

  window.addEventListener("resize", resize);
  resize();

  return { launchBurst, startLoop, stopLoop };
}

/* ==========================================================================
   7. Pure Vanilla JS QR Code Generator (ISO/IEC 18004, Byte Mode, Level M)
      Self-contained — works offline and on GitHub Pages with zero CDNs.
   ========================================================================== */
const MiniQR = (() => {
  // GF(256) exp/log tables with primitive polynomial 0x11d
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  (() => {
    let x = 1;
    for (let i = 0; i < 255; i += 1) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i += 1) {
      EXP[i] = EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function polyMul(p, q) {
    const out = new Uint8Array(p.length + q.length - 1);
    for (let i = 0; i < p.length; i += 1) {
      for (let j = 0; j < q.length; j += 1) {
        out[i + j] ^= gfMul(p[i], q[j]);
      }
    }
    return out;
  }

  function rsGenerator(degree) {
    let g = new Uint8Array([1]);
    for (let i = 0; i < degree; i += 1) {
      g = polyMul(g, new Uint8Array([1, EXP[i]]));
    }
    return g;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGenerator(ecLen);
    const msg = new Uint8Array(data.length + ecLen);
    msg.set(data, 0);
    for (let i = 0; i < data.length; i += 1) {
      const factor = msg[i];
      if (factor !== 0) {
        for (let j = 0; j < gen.length; j += 1) {
          msg[i + j] ^= gfMul(gen[j], factor);
        }
      }
    }
    return msg.slice(data.length);
  }

  // EC Level M specs for Versions 1..10: [totalDataBytes, ecPerBlock, blocksG1, dataG1, blocksG2, dataG2, alignCoords]
  const VERSION_SPECS = [
    null,
    [16, 10, 1, 16, 0, 0, []],
    [28, 16, 1, 28, 0, 0, [6, 18]],
    [44, 26, 1, 44, 0, 0, [6, 22]],
    [64, 18, 2, 32, 0, 0, [6, 26]],
    [86, 24, 2, 43, 0, 0, [6, 30]],
    [108, 16, 4, 27, 0, 0, [6, 34]],
    [124, 18, 4, 31, 0, 0, [6, 22, 38]],
    [154, 22, 2, 38, 2, 39, [6, 24, 42]],
    [182, 22, 3, 36, 2, 37, [6, 26, 46]],
    [216, 26, 4, 43, 1, 44, [6, 28, 50]],
  ];

  function encodeToMatrix(text) {
    const bytes = new TextEncoder().encode(text);
    let version = 1;
    while (version <= 10) {
      const spec = VERSION_SPECS[version];
      const countBits = version < 10 ? 8 : 16;
      const capBytes = Math.floor((spec[0] * 8 - 4 - countBits) / 8);
      if (bytes.length <= capBytes) break;
      version += 1;
    }
    if (version > 10) {
      throw new Error("URL is too long for QR code (max ~213 characters).");
    }

    const spec = VERSION_SPECS[version];
    const [totalData, ecPerBlock, b1, d1, b2, d2, align] = spec;

    // Build bit stream
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i -= 1) {
        bits.push((val >>> i) & 1);
      }
    };

    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, version < 10 ? 8 : 16);
    for (const byte of bytes) pushBits(byte, 8);

    const maxBits = totalData * 8;
    const terminator = Math.min(4, maxBits - bits.length);
    pushBits(0, terminator);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCodewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let val = 0;
      for (let b = 0; b < 8; b += 1) val = (val << 1) | bits[i + b];
      dataCodewords.push(val);
    }

    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (dataCodewords.length < totalData) {
      dataCodewords.push(padBytes[padIdx % 2]);
      padIdx += 1;
    }

    // Split blocks & compute RS EC
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < b1; i += 1) {
      const blk = new Uint8Array(dataCodewords.slice(offset, offset + d1));
      dataBlocks.push(blk);
      ecBlocks.push(rsEncode(blk, ecPerBlock));
      offset += d1;
    }
    for (let i = 0; i < b2; i += 1) {
      const blk = new Uint8Array(dataCodewords.slice(offset, offset + d2));
      dataBlocks.push(blk);
      ecBlocks.push(rsEncode(blk, ecPerBlock));
      offset += d2;
    }

    // Interleave data and EC codewords
    const finalBytes = [];
    const maxDataLen = Math.max(d1, d2);
    for (let i = 0; i < maxDataLen; i += 1) {
      for (const blk of dataBlocks) {
        if (i < blk.length) finalBytes.push(blk[i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i += 1) {
      for (const blk of ecBlocks) {
        finalBytes.push(blk[i]);
      }
    }

    const stream = [];
    for (const byte of finalBytes) {
      for (let b = 7; b >= 0; b -= 1) stream.push((byte >>> b) & 1);
    }

    // Matrix creation
    const size = version * 4 + 17;
    const base = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    function setFunc(r, c, dark) {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      base[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    }

    function placeFinder(r0, c0) {
      for (let r = -1; r <= 7; r += 1) {
        for (let c = -1; c <= 7; c += 1) {
          const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          const dark =
            inOuter &&
            (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
          setFunc(r0 + r, c0 + c, dark);
        }
      }
    }

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    // Alignment patterns
    for (const r of align) {
      for (const c of align) {
        if (isFunc[r][c]) continue;
        for (let dr = -2; dr <= 2; dr += 1) {
          for (let dc = -2; dc <= 2; dc += 1) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setFunc(r + dr, c + dc, dark);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i += 1) {
      if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
      if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
    }

    // Dark module
    setFunc(size - 8, 8, true);

    // Reserve format info bits
    for (let i = 0; i < 9; i += 1) {
      if (!isFunc[8][i]) setFunc(8, i, false);
      if (!isFunc[i][8]) setFunc(i, 8, false);
    }
    for (let i = 0; i < 8; i += 1) {
      setFunc(8, size - 1 - i, false);
      if (i < 7) setFunc(size - 1 - i, 8, false);
    }

    // Version info for versions >= 7
    if (version >= 7) {
      let rem = version;
      for (let i = 0; i < 12; i += 1) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      const vBits = (version << 12) | rem;
      for (let i = 0; i < 18; i += 1) {
        const bit = ((vBits >>> i) & 1) === 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }

    // Place data bits in zig-zag order
    let bitIdx = 0;
    let upward = true;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col -= 1;
      for (let rowOffset = 0; rowOffset < size; rowOffset += 1) {
        const row = upward ? size - 1 - rowOffset : rowOffset;
        for (let dc = 0; dc < 2; dc += 1) {
          const c = col - dc;
          if (!isFunc[row][c]) {
            base[row][c] = bitIdx < stream.length ? stream[bitIdx] : 0;
            bitIdx += 1;
          }
        }
      }
      upward = !upward;
    }

    // Mask patterns
    const maskFn = (mask, r, c) => {
      switch (mask) {
        case 0:
          return (r + c) % 2 === 0;
        case 1:
          return r % 2 === 0;
        case 2:
          return c % 3 === 0;
        case 3:
          return (r + c) % 3 === 0;
        case 4:
          return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
        case 5:
          return ((r * c) % 2) + ((r * c) % 3) === 0;
        case 6:
          return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
        default:
          return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      }
    };

    function formatBits(mask) {
      // EC Level M = 00
      const data = (0b00 << 3) | mask;
      let rem = data;
      for (let i = 0; i < 10; i += 1) {
        rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      }
      return ((data << 10) | rem) ^ 0x5412;
    }

    function applyMask(mask) {
      const m = base.map((row) => new Uint8Array(row));
      for (let r = 0; r < size; r += 1) {
        for (let c = 0; c < size; c += 1) {
          if (!isFunc[r][c] && maskFn(mask, r, c)) {
            m[r][c] ^= 1;
          }
        }
      }
      const f = formatBits(mask);
      // Copy 1 (top-left): bit 14 at (8,0) down to bit 0 at (0,8), skipping timing pattern at index 6
      for (let i = 0; i <= 5; i += 1) m[8][i] = (f >>> (14 - i)) & 1;
      m[8][7] = (f >>> 8) & 1;
      m[8][8] = (f >>> 7) & 1;
      m[7][8] = (f >>> 6) & 1;
      for (let i = 9; i < 15; i += 1) m[14 - i][8] = (f >>> (14 - i)) & 1;

      // Copy 2 (bottom-left col 8 & top-right row 8): bit 14 at (size-1,8) down to bit 0 at (8,size-1)
      for (let i = 0; i < 7; i += 1) m[size - 1 - i][8] = (f >>> (14 - i)) & 1;
      for (let i = 7; i < 15; i += 1) m[8][size - 15 + i] = (f >>> (14 - i)) & 1;
      m[size - 8][8] = 1;
      return m;
    }

    function penalty(m) {
      let score = 0;
      // N1: runs in rows/cols
      for (let r = 0; r < size; r += 1) {
        let run = 1;
        for (let c = 1; c < size; c += 1) {
          if (m[r][c] === m[r][c - 1]) {
            run += 1;
          } else {
            if (run >= 5) score += 3 + (run - 5);
            run = 1;
          }
        }
        if (run >= 5) score += 3 + (run - 5);
      }
      for (let c = 0; c < size; c += 1) {
        let run = 1;
        for (let r = 1; r < size; r += 1) {
          if (m[r][c] === m[r - 1][c]) {
            run += 1;
          } else {
            if (run >= 5) score += 3 + (run - 5);
            run = 1;
          }
        }
        if (run >= 5) score += 3 + (run - 5);
      }
      // N2: 2x2 blocks
      for (let r = 0; r < size - 1; r += 1) {
        for (let c = 0; c < size - 1; c += 1) {
          const v = m[r][c];
          if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) {
            score += 3;
          }
        }
      }
      return score;
    }

    let bestMatrix = null;
    let bestScore = Infinity;
    for (let mask = 0; mask < 8; mask += 1) {
      const candidate = applyMask(mask);
      const score = penalty(candidate);
      if (score < bestScore) {
        bestScore = score;
        bestMatrix = candidate;
      }
    }

    return bestMatrix;
  }

  function drawToCanvas(canvas, text, options = {}) {
    const {
      fg = "#4A1025",
      bg = "#FFF7F0",
      quietZone = 3,
      moduleSize = 10,
    } = options;

    const matrix = encodeToMatrix(text);
    const count = matrix.length;
    const total = count + quietZone * 2;
    canvas.width = total * moduleSize;
    canvas.height = total * moduleSize;

    const ctx = canvas.getContext("2d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = fg;
    for (let r = 0; r < count; r += 1) {
      for (let c = 0; c < count; c += 1) {
        if (matrix[r][c]) {
          ctx.fillRect((c + quietZone) * moduleSize, (r + quietZone) * moduleSize, moduleSize, moduleSize);
        }
      }
    }
    return matrix;
  }

  return { encodeToMatrix, drawToCanvas };
})();

function initQRCode() {
  const input = document.getElementById("qr-url-input");
  const updateBtn = document.getElementById("update-qr-btn");
  const useCurrentBtn = document.getElementById("use-current-url-btn");
  const downloadBtn = document.getElementById("download-qr-btn");
  const canvas = document.getElementById("qr-canvas");
  const display = document.getElementById("qr-url-display");
  const note = document.getElementById("qr-placeholder-note");

  let currentUrl = SITE_CONFIG.publicUrl;
  input.value = currentUrl;

  function renderQR(rawUrl) {
    const trimmed = (rawUrl || "").trim() || SITE_CONFIG.placeholderUrl;
    try {
      MiniQR.drawToCanvas(canvas, trimmed, {
        fg: "#4A1025",
        bg: "#FFF7F0",
        quietZone: 3,
        moduleSize: 12,
      });
      currentUrl = trimmed;
      display.textContent = currentUrl;

      if (currentUrl === SITE_CONFIG.placeholderUrl || currentUrl.includes("YOUR-USERNAME")) {
        note.textContent =
          'Currently using a placeholder URL. Replace it with your published GitHub Pages link or tap "Use Current URL" after deploying.';
        note.classList.remove("is-live");
      } else {
        note.textContent = "QR code updated and ready to scan on iPhone or Android.";
        note.classList.add("is-live");
      }
    } catch (err) {
      note.textContent = err.message;
      note.classList.remove("is-live");
    }
  }

  function downloadHighResQR() {
    // Render crisp 1600x1900 keepsake card PNG with burgundy QR code and serif title
    const card = document.createElement("canvas");
    card.width = 1600;
    card.height = 1900;
    const ctx = card.getContext("2d");

    ctx.fillStyle = "#FFF7F0";
    ctx.fillRect(0, 0, card.width, card.height);

    // Subtle double champagne border
    ctx.strokeStyle = "#D8B477";
    ctx.lineWidth = 6;
    ctx.strokeRect(64, 64, card.width - 128, card.height - 128);
    ctx.lineWidth = 2;
    ctx.strokeRect(86, 86, card.width - 172, card.height - 172);

    // Header
    ctx.fillStyle = "#4A1025";
    ctx.textAlign = "center";
    ctx.font = 'italic 600 84px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("For Vontey", card.width / 2, 225);

    ctx.fillStyle = "#9C556B";
    ctx.font = '500 30px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("NEW YEAR 2027  ·  A LITTLE SURPRISE", card.width / 2, 286);

    // High-res QR
    const qrOffscreen = document.createElement("canvas");
    MiniQR.drawToCanvas(qrOffscreen, currentUrl, {
      fg: "#4A1025",
      bg: "#FFFFFF",
      quietZone: 4,
      moduleSize: 28,
    });

    const qrSize = 1140;
    const qrX = (card.width - qrSize) / 2;
    const qrY = 365;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(qrX - 24, qrY - 24, qrSize + 48, qrSize + 48);
    ctx.strokeStyle = "rgba(74, 16, 37, 0.16)";
    ctx.lineWidth = 3;
    ctx.strokeRect(qrX - 24, qrY - 24, qrSize + 48, qrSize + 48);
    ctx.drawImage(qrOffscreen, qrX, qrY, qrSize, qrSize);

    // Footer caption
    ctx.fillStyle = "#4A1025";
    ctx.font = 'italic 500 44px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Scan with your camera to open your letter", card.width / 2, 1645);

    ctx.fillStyle = "#6E4554";
    ctx.font = '400 24px "Plus Jakarta Sans", sans-serif';
    const shortUrl = currentUrl.length > 62 ? `${currentUrl.slice(0, 62)}...` : currentUrl;
    ctx.fillText(shortUrl, card.width / 2, 1712);

    ctx.fillStyle = "#B85D79";
    ctx.font = 'italic 500 34px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("With love, Seng (ST)", card.width / 2, 1785);

    const link = document.createElement("a");
    link.download = "vontey-new-year-2027-qr.png";
    link.href = card.toDataURL("image/png");
    link.click();
  }

  updateBtn.addEventListener("click", () => renderQR(input.value));
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      renderQR(input.value);
    }
  });

  useCurrentBtn.addEventListener("click", () => {
    const cleanCurrent = window.location.href.split("#")[0];
    input.value = cleanCurrent;
    renderQR(cleanCurrent);
  });

  downloadBtn.addEventListener("click", downloadHighResQR);

  renderQR(currentUrl);
}

/* ==========================================================================
   8. App Bootstrapping & Interactive Wiring
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initStars();
  initRosePetals();

  const introScreen = document.getElementById("intro-screen");
  const openSurpriseBtn = document.getElementById("open-surprise-btn");
  const mainExperience = document.getElementById("main-experience");
  const musicToggle = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");
  const iconOff = musicToggle.querySelector(".icon-music-off");
  const iconOn = musicToggle.querySelector(".icon-music-on");
  const sendHeartsHero = document.getElementById("send-hearts-hero");
  const showerHeartsBtn = document.getElementById("shower-hearts-btn");
  const revealFinaleBtn = document.getElementById("reveal-finale-btn");
  const finaleReveal = document.getElementById("finale-reveal");
  const moreFireworksBtn = document.getElementById("more-fireworks-btn");
  const replayBtn = document.getElementById("replay-btn");
  const wishCounter = document.getElementById("wish-counter");

  const letterCtrl = createLetterController();
  const fireworks = createFireworksController();
  initQRCode();

  // Transition from Opening Screen -> Main Experience
  openSurpriseBtn.addEventListener("click", (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 14);

    introScreen.classList.add("is-leaving");
    mainExperience.hidden = false;
    document.body.classList.remove("intro-active");
    window.scrollTo({ top: 0, behavior: "auto" });

    requestAnimationFrame(() => {
      mainExperience.classList.add("is-visible");
    });

    window.setTimeout(() => {
      introScreen.hidden = true;
    }, 860);
  });

  // Music Play/Pause Control (never autoplays without explicit click)
  musicToggle.addEventListener("click", async () => {
    const playing = await RomanticAudio.toggle();
    musicToggle.classList.toggle("is-playing", playing);
    musicToggle.setAttribute("aria-pressed", String(playing));
    musicToggle.setAttribute("aria-label", playing ? "Pause background music" : "Play background music");
    musicLabel.textContent = playing ? "Pause Music" : "Play Music";
    iconOff.hidden = playing;
    iconOn.hidden = !playing;
  });

  // Interactive heart showers
  sendHeartsHero.addEventListener("click", (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    spawnHearts(rect.left + rect.width / 2, rect.top, 12);
    spawnHeartShower();
  });

  showerHeartsBtn.addEventListener("click", (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    spawnHearts(rect.left + rect.width / 2, rect.top, 14);
    spawnHeartShower();
  });

  // Our Little Dreams wish toggles
  const wishButtons = document.querySelectorAll(".dream-wish-btn");
  function updateWishCount() {
    const kept = document.querySelectorAll(".dream-wish-btn.is-kept").length;
    if (kept === 0) {
      wishCounter.textContent = "";
    } else if (kept === wishButtons.length) {
      wishCounter.textContent = "All 5 dreams kept for 2027. Let's make every single one come true.";
    } else {
      wishCounter.textContent = `${kept} of ${wishButtons.length} dreams kept for 2027.`;
    }
  }

  wishButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const kept = btn.classList.toggle("is-kept");
      const heart = btn.querySelector(".wish-heart");
      const text = btn.querySelector(".wish-text");
      heart.textContent = kept ? "♥" : "♡";
      text.textContent = kept ? "Wish kept" : "Keep this wish";
      if (kept) {
        const rect = btn.getBoundingClientRect();
        spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 7);
      }
      updateWishCount();
    });
  });

  // Final Surprise Reveal + Romantic Fireworks
  revealFinaleBtn.addEventListener("click", (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    spawnHearts(rect.left + rect.width / 2, rect.top, 14);
    revealFinaleBtn.hidden = true;
    finaleReveal.hidden = false;
    fireworks.startLoop();
  });

  moreFireworksBtn.addEventListener("click", () => {
    fireworks.launchBurst();
    window.setTimeout(() => fireworks.launchBurst(), 180);
    window.setTimeout(() => fireworks.launchBurst(), 360);
    spawnHeartShower();
  });

  // Replay entire experience cleanly
  replayBtn.addEventListener("click", () => {
    fireworks.stopLoop();
    letterCtrl.reset();
    finaleReveal.hidden = true;
    revealFinaleBtn.hidden = false;

    wishButtons.forEach((btn) => {
      btn.classList.remove("is-kept");
      btn.querySelector(".wish-heart").textContent = "♡";
      btn.querySelector(".wish-text").textContent = "Keep this wish";
    });
    updateWishCount();

    window.scrollTo({ top: 0, behavior: "auto" });
    mainExperience.classList.remove("is-visible");
    introScreen.hidden = false;
    requestAnimationFrame(() => {
      introScreen.classList.remove("is-leaving");
      document.body.classList.add("intro-active");
    });

    window.setTimeout(() => {
      mainExperience.hidden = true;
    }, 520);
  });
});

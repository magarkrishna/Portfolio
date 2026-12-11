/* =========================================================
   Krishna Magar — portfolio
   Typewriter swap · twinkling field · project modal · sound
   ========================================================= */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  /* ---------------- Active nav link ---------------- */
  const sections = $$("main section[id]");
  const navLinks = $$(".site-nav a");

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach((section) => spy.observe(section));
  }

  /* ---------------- Reveal on scroll ---------------- */
  const revealEls = $$("[data-reveal]");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        reveal.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    revealEls.forEach((el, i) => {
      el.style.transitionDelay = Math.min(i * 80, 240) + "ms";
      reveal.observe(el);
    });
  }

  /* ---------------- Matrix scramble (EN → 中文 on hover) ---------------- */
  const GLYPHS = "的一是不了人在有我中这大为来上国个到说们地子和你生家者自之年过能可下方后多天去学对成会好发心";
  const trEls = $$(".tr");

  trEls.forEach((tr) => {
    const cn = $(".tr-cn", tr);
    if (!cn) return;

    const target = cn.textContent;
    const chars = Array.from(target);
    let timer = null;

    const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

    const reset = () => {
      if (timer) { clearInterval(timer); timer = null; }
      cn.textContent = target;
    };

    const run = () => {
      reset();
      cn.textContent = "";

      const start = performance.now();
      const duration = 420;

      const tick = () => {
        const progress = Math.min((performance.now() - start) / duration, 1);
        const solved = Math.floor(progress * chars.length);
        let output = "";

        for (let i = 0; i < chars.length; i++) {
          const ch = chars[i];
          const staticChar = ch === " " || ch === "(" || ch === ")" || ch === "，" || ch === "。";
          output += (i < solved || staticChar) ? ch : randomGlyph();
        }

        cn.textContent = output;

        if (progress >= 1) {
          clearInterval(timer);
          timer = null;
          cn.textContent = target;
        }
      };

      tick();
      timer = setInterval(tick, 32);
    };

    tr.addEventListener("mouseenter", run);
    tr.addEventListener("mouseleave", reset);

    if (tr.tagName === "A") {
      tr.addEventListener("focus", run);
      tr.addEventListener("blur", reset);
    }
  });

  /* ---------------- Typewriter intro on the hero line ---------------- */
  const heroLine = $(".hero-line .tr-en");

  if (heroLine && !reduceMotion) {
    const full = heroLine.textContent;
    heroLine.textContent = "";
    heroLine.classList.add("typing");

    let i = 0;
    setTimeout(() => {
      const tick = setInterval(() => {
        heroLine.textContent += full[i];
        i += 1;

        if (i >= full.length) {
          clearInterval(tick);
          heroLine.classList.remove("typing");
        }
      }, 30);
    }, 650);
  }

  /* ---------------- Twinkling star field ---------------- */
  const dotsCanvas = $("#dots");

  if (dotsCanvas && dotsCanvas.getContext) {
    const field = dotsCanvas.getContext("2d");
    const pointer = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let dots = [];
    let frameId = 0;

    const buildDots = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      dotsCanvas.width = Math.floor(width * dpr);
      dotsCanvas.height = Math.floor(height * dpr);
      dotsCanvas.style.width = width + "px";
      dotsCanvas.style.height = height + "px";
      field.setTransform(dpr, 0, 0, dpr, 0, 0);

      const gap = width < 700 ? 34 : 40;
      dots = [];

      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          const star = Math.random() < 0.07;
          dots.push({
            bx: x + (Math.random() - 0.5) * 5,
            by: y + (Math.random() - 0.5) * 5,
            r: star ? 1.4 + Math.random() * 1.1 : 0.6 + Math.random() * 0.9,
            base: star ? 0.22 : 0.07 + Math.random() * 0.09,
            twinkle: 0.7 + Math.random() * 2.2,
            phase: Math.random() * Math.PI * 2,
            drift: 0.1 + Math.random() * 0.2
          });
        }
      }
    };

    const drawDots = (timeMs) => {
      const t = timeMs * 0.001;
      field.clearRect(0, 0, width, height);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let x = d.bx + Math.sin(t * d.drift + d.phase) * 2.2;
        let y = d.by + Math.cos(t * d.drift * 0.8 + d.phase) * 2.2;

        const shimmer = 0.5 + 0.5 * Math.sin(t * d.twinkle + d.phase);
        let alpha = d.base + shimmer * 0.2;

        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const dist2 = dx * dx + dy * dy;
        const radius = 150;

        if (dist2 < radius * radius) {
          const dist = Math.sqrt(dist2) || 1;
          const force = 1 - dist / radius;
          x += (dx / dist) * force * 16;
          y += (dy / dist) * force * 16;
          alpha = Math.max(alpha, 0.2 + force * 0.5);
        }

        field.beginPath();
        field.arc(x, y, d.r, 0, Math.PI * 2);
        field.fillStyle = "rgba(207, 201, 189, " + alpha.toFixed(3) + ")";
        field.fill();
      }
    };

    const loop = (timeMs) => {
      drawDots(timeMs);
      frameId = requestAnimationFrame(loop);
    };

    buildDots();
    drawDots(0);

    if (!reduceMotion) {
      frameId = requestAnimationFrame(loop);

      window.addEventListener("resize", buildDots);
      window.addEventListener("mousemove", (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }, { passive: true });

      document.addEventListener("mouseleave", () => {
        pointer.x = -9999;
        pointer.y = -9999;
      });

      document.addEventListener("visibilitychange", () => {
        cancelAnimationFrame(frameId);
        if (!document.hidden) frameId = requestAnimationFrame(loop);
      });
    }
  }

  /* ---------------- Project details modal ---------------- */
  const PROJECTS = [
    {
      title: "Petal",
      cn: "花瓣",
      index: "( 01 )",
      stack: "Iris classification · Python · Scikit-learn",
      img: "assets/img/work-01.svg",
      alt: "Iris flower line drawing",
      desc: "A small scikit-learn study of the iris dataset. I compared a few classifiers, looked at what the confusion matrix actually got wrong, and wrapped the best one in a form that returns a species and a confidence score. The surprise was how much three simple measurements can tell you."
    },
    {
      title: "Roadsense",
      cn: "路感",
      index: "( 02 )",
      stack: "Vehicle segmentation & speed · Python · OpenCV · PyTorch",
      img: "assets/img/work-02.svg",
      alt: "Car in a detection box",
      desc: "A real-time vehicle detector and segmenter built with OpenCV and PyTorch. It draws a box and a mask around each car, then estimates speed from how quickly the box moves between frames. Tuning it until the video felt live was the real work."
    },
    {
      title: "Reelhouse",
      cn: "影舍",
      index: "( 03 )",
      stack: "Movie recommender · Python · Flask · JavaScript",
      img: "assets/img/work-03.svg",
      alt: "Film strip illustration",
      desc: "A film recommender with a small, explainable model: pick a few films you like and it suggests neighbours based on genre, mood and rating. Flask on the back end, plain JavaScript on the front, and a short 'why this one?' note beside every suggestion."
    },
    {
      title: "Platewise",
      cn: "餐盘",
      index: "( 04 )",
      stack: "Food classifier · Python · TensorFlow · Flask",
      img: "assets/img/work-04.svg",
      alt: "Noodle bowl illustration",
      desc: "A food image classifier trained on a compact dataset and served through a Flask upload page. It returns the dish and a confidence score — and it is honest when a plate does not look like anything it has seen before."
    },
    {
      title: "Echo",
      cn: "回声",
      index: "( 05 )",
      stack: "Personal chatbot · Python · NLP · Flask",
      img: "assets/img/work-05.svg",
      alt: "Chat bubbles illustration",
      desc: "A small chatbot with a personality rather than a giant model. It remembers a few facts, asks follow-up questions, and says 'I don't know' when it doesn't. Most of the project was dialogue design and edge cases, not training."
    },
    {
      title: "Hanzi",
      cn: "汉字",
      index: "( 06 )",
      stack: "Learning Chinese · HTML · CSS · JavaScript",
      img: "assets/img/work-06.svg",
      alt: "Chinese character grid",
      desc: "A practice site for Chinese characters: stroke order, tones and a simple spaced-repetition queue. Built as a static front end so it opens instantly on a phone between classes."
    },
    {
      title: "Field Notes",
      cn: "田野笔记",
      index: "( 07 )",
      stack: "This website · HTML · CSS · Nginx · Docker",
      img: "assets/img/work-07.svg",
      alt: "Browser window illustration",
      desc: "This portfolio. A hand-written editorial layout with a twinkling star field, typewriter translations, a small click-sound layer and project notes in a modal. Served by Nginx from a Docker image, which is the whole point of the exercise."
    }
  ];

  const modal = $("#projectModal");
  const modalPanel = $(".modal-panel", modal || document);
  const modalClose = $("#modalClose");
  let lastFocused = null;

  const openProject = (index, trigger) => {
    const project = PROJECTS[index];
    if (!project || !modal) return;

    $("#modalImg").src = project.img;
    $("#modalImg").alt = project.alt;
    $("#modalTitle").textContent = project.title;
    $("#modalCn").textContent = project.cn;
    $("#modalIndex").textContent = project.index;
    $("#modalDesc").textContent = project.desc;
    $("#modalStack").textContent = project.stack;

    lastFocused = trigger || document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    if (modalClose) modalClose.focus();
  };

  const closeProject = () => {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocused) lastFocused.focus();
  };

  $$(".project").forEach((button) => {
    button.addEventListener("click", () => {
      openProject(Number(button.dataset.project), button);
    });
  });

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-close")) closeProject();
    });

    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closeProject();
        return;
      }

      if (e.key === "Tab") {
        e.preventDefault();
        if (modalClose) modalClose.focus();
      }
    });
  }

  /* ---------------- Copy email ---------------- */
  const mailBtn = $("#copyMail");
  const mailTip = $("#mailTip");

  const legacyCopy = (text) => {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  };

  if (mailBtn) {
    let timer = null;

    mailBtn.addEventListener("click", async () => {
      const text = mailBtn.getAttribute("data-copy") || "";
      let ok = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          ok = true;
        } catch (err) {
          ok = legacyCopy(text);
        }
      } else {
        ok = legacyCopy(text);
      }

      if (mailTip) mailTip.textContent = ok ? "( copied! )" : "( select & copy )";
      mailBtn.classList.add("is-copied");

      if (!ok) {
        const range = document.createRange();
        range.selectNodeContents(mailBtn.firstElementChild || mailBtn);
        const sel = window.getSelection();
        if (sel) {
          sel.removeAllRanges();
          sel.addRange(range);
        }
      }

      if (timer) clearTimeout(timer);
      timer = setTimeout(() => mailBtn.classList.remove("is-copied"), 2200);
    });
  }

  /* ---------------- Custom cursor ---------------- */
  const cursor = $("#cursor");
  const cursorLabel = $("#cursorLabel");

  if (cursor && finePointer && !reduceMotion) {
    document.documentElement.classList.add("has-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;

    window.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
    }, { passive: true });

    const paint = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      cursor.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      requestAnimationFrame(paint);
    };
    requestAnimationFrame(paint);

    document.addEventListener("mouseover", (e) => {
      const target = e.target.closest("a, button, [data-cursor]");
      if (!target) return;
      cursor.classList.add("is-large");
      if (cursorLabel) cursorLabel.textContent = target.getAttribute("data-cursor") || "";
    });

    document.addEventListener("mouseout", (e) => {
      const target = e.target.closest("a, button, [data-cursor]");
      if (!target) return;
      if (e.relatedTarget && target.contains(e.relatedTarget)) return;
      cursor.classList.remove("is-large");
      if (cursorLabel) cursorLabel.textContent = "";
    });

    document.addEventListener("mouseleave", () => { cursor.style.opacity = "0"; });
    document.addEventListener("mouseenter", () => { cursor.style.opacity = "1"; });
  }

  /* ---------------- Click sound ---------------- */
  const soundBtn = $("#soundToggle");
  let soundOn = true;

  try {
    if (localStorage.getItem("km-sound") === "off") soundOn = false;
  } catch (e) { /* storage blocked */ }

  let audioCtx = null;

  const audio = () => {
    if (!audioCtx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      audioCtx = new AudioCtor();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  };

  const clickSound = () => {
    if (!soundOn) return;
    const ctx = audio();
    if (!ctx) return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(820, t);
    osc.frequency.exponentialRampToValueAtTime(340, t + 0.07);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.05, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.13);
  };

  document.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const target = e.target;
    if (target instanceof Element && target.closest("a, button, [data-sound]")) clickSound();
  }, { passive: true });

  /* ---------------- Gentle ambient music ---------------- */
  let ambient = null;

  const buildAmbient = (ctx) => {
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 3);
    master.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1600;
    filter.Q.value = 0.4;
    filter.connect(master);

    const notes = [220, 261.63, 329.63, 440];   // A3 · C4 · E4 · A4 (A minor)
    const levels = [0.5, 0.35, 0.3, 0.16];

    const oscs = [];

    notes.forEach((freq, i) => {
      for (let d = -1; d <= 1; d += 2) {
        const osc = ctx.createOscillator();
        osc.type = i === 3 ? "triangle" : "sine";
        osc.frequency.value = freq;
        osc.detune.value = d * 4;

        const gain = ctx.createGain();
        gain.gain.value = levels[i] * 0.5;
        osc.connect(gain);
        gain.connect(filter);
        osc.start();
        oscs.push(osc);
      }
    });

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.06;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.015;
    lfo.connect(lfoGain);
    lfoGain.connect(master.gain);
    lfo.start();

    const leadBus = ctx.createGain();
    leadBus.gain.value = 0.5;
    leadBus.connect(ctx.destination);

    const leadNotes = [523.25, 659.25, 783.99, 659.25];  // C5 · E5 · G5 · E5

    const playLead = (freq) => {
      if (!ambient) return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.value = freq;

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.055, t + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);

      osc.connect(gain);
      gain.connect(leadBus);
      osc.start(t);
      osc.stop(t + 2.5);
    };

    ambient = {
      ctx,
      master,
      oscs,
      lfo,
      leadBus,
      leadStep: 0,
      leadTimer: null,
      leadStart: null
    };

    ambient.leadStart = setTimeout(() => {
      playLead(leadNotes[0]);
      ambient.leadStep = 1;
    }, 500);

    ambient.leadTimer = setInterval(() => {
      if (!ambient) return;
      playLead(leadNotes[ambient.leadStep % leadNotes.length]);
      ambient.leadStep += 1;
    }, 2600);

    document.documentElement.dataset.music = "on";
  };

  const startAmbient = () => {
    if (!soundOn || ambient) return;
    const ctx = audio();
    if (!ctx) return;

    if (ctx.state === "suspended") {
      ctx.resume().then(() => {
        if (soundOn && !ambient) buildAmbient(ctx);
      }).catch(() => { /* ignored */ });
      return;
    }

    buildAmbient(ctx);
  };

  const stopAmbient = () => {
    if (!ambient) return;
    const { ctx, master, oscs, lfo, leadBus, leadTimer, leadStart } = ambient;
    ambient = null;

    if (leadTimer) clearInterval(leadTimer);
    if (leadStart) clearTimeout(leadStart);

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setTargetAtTime(0.0001, now, 0.3);
    leadBus.gain.setTargetAtTime(0.0001, now, 0.3);

    setTimeout(() => {
      oscs.forEach((osc) => { try { osc.stop(); } catch (err) { /* already stopped */ } });
      try { lfo.stop(); } catch (err) { /* already stopped */ }
    }, 1400);

    document.documentElement.dataset.music = "off";
  };

  const unlockAmbient = () => { if (soundOn) startAmbient(); };
  document.addEventListener("pointerdown", unlockAmbient, { once: true });
  document.addEventListener("keydown", unlockAmbient, { once: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAmbient();
    else if (soundOn) startAmbient();
  });

  if (soundBtn) {
    const syncSound = () => {
      soundBtn.classList.toggle("is-off", !soundOn);
      soundBtn.setAttribute("aria-pressed", String(soundOn));
      soundBtn.setAttribute("aria-label", soundOn ? "Disable click sound and music" : "Enable click sound and music");
    };

    syncSound();

    soundBtn.addEventListener("click", () => {
      soundOn = !soundOn;
      try { localStorage.setItem("km-sound", soundOn ? "on" : "off"); } catch (e) { /* ignore */ }
      syncSound();

      if (soundOn) {
        clickSound();
        startAmbient();
      } else {
        stopAmbient();
      }
    });
  }

  /* ---------------- Year ---------------- */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
})();

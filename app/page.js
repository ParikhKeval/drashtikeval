"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);
  const [isZooming, setIsZooming] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [countdown, setCountdown] = useState({
    days: "00",
    hours: "00",
    mins: "00",
    secs: "00",
  });
  const [guestCount, setGuestCount] = useState(1);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [lanternCount, setLanternCount] = useState(142);
  const [lanternWish, setLanternWish] = useState("");
  const [lanternButtonText, setLanternButtonText] = useState("✨ આકાશદીપ પ્રગટાવો • Release Lantern ✨");
  const [flippedCards, setFlippedCards] = useState({
    day1: false,
    day2: false,
    day3: false,
  });

  const skyCanvasRef = useRef(null);
  const confettiCanvasRef = useRef(null);
  const audioRef = useRef(null);
  const synthGenRef = useRef(null);
  const lanternsRef = useRef([]);
  const sparklesRef = useRef([]);

  // Convert number to Gujarati numerals
  const toGujaratiNum = (n) => {
    const gujDigits = ["૦", "૧", "૨", "૩", "૪", "૫", "૬", "૭", "૮", "૯"];
    return String(n)
      .split("")
      .map((d) => gujDigits[+d] || d)
      .join("");
  };

  // Web Audio API Synthesized Disney Harp Glissando / Chime
  const playPascalChime = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const freqs = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093.0];
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, audioCtx.currentTime + idx * 0.045);
        gain.gain.setValueAtTime(0.0001, audioCtx.currentTime + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.24, audioCtx.currentTime + idx * 0.045 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + idx * 0.045 + 0.55);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + idx * 0.045);
        osc.stop(audioCtx.currentTime + idx * 0.045 + 0.6);
      });
    } catch (err) {
      // Audio context might require user interaction first
    }
  };

  // Generative Fairytale Chimes Synthesizer Fallback
  const createFairytaleSynth = () => {
    let ac;
    let master;
    let interval;
    let step = 0;
    const notes = [62, 65, 69, 72, 74, 77, 81];
    const freq = (m) => 440 * Math.pow(2, (m - 69) / 12);

    const playNote = (midi, time, dur, gain) => {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "sine";
      osc.frequency.value = freq(midi);
      g.gain.setValueAtTime(0, time);
      g.gain.linearRampToValueAtTime(gain, time + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
      osc.connect(g);
      g.connect(master);
      osc.start(time);
      osc.stop(time + dur + 0.1);
    };

    return {
      start() {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        ac.resume();
        master = ac.createGain();
        master.gain.value = 0.25;
        master.connect(ac.destination);
        const tick = () => {
          const now = ac.currentTime;
          const n = notes[Math.floor(Math.random() * notes.length)];
          playNote(n, now, 2.5, 0.22);
          if (step % 3 === 0) playNote(notes[0] - 12, now, 4.0, 0.28);
          step++;
        };
        tick();
        interval = setInterval(tick, 900);
      },
      stop() {
        if (interval) clearInterval(interval);
        if (master) master.disconnect();
      },
    };
  };

  const playMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/assets/wedding_music.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.55;
    }
    audioRef.current
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        if (!synthGenRef.current) {
          synthGenRef.current = createFairytaleSynth();
        }
        synthGenRef.current.start();
        setIsPlaying(true);
      });
  };

  const pauseMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (synthGenRef.current) {
      synthGenRef.current.stop();
    }
    setIsPlaying(false);
  };

  const toggleMusic = () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  };

  // Confetti Celebration
  const celebrateOpen = () => {
    const c = confettiCanvasRef.current;
    if (!c) return;
    const x = c.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = window.innerWidth * dpr;
    c.height = window.innerHeight * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cols = ["#F8C96A", "#D9AD62", "#B69ACD", "#E5D5F0", "#FFF1CC", "#E9BFCB"];
    const ps = Array.from({ length: 90 }, () => ({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.7) * 14,
      r: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.25,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      c: cols[Math.floor(Math.random() * cols.length)],
    }));

    const t0 = performance.now();
    const frame = (t) => {
      x.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = 0;
      ps.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.r += p.vr;
        if (p.y < window.innerHeight + 20) alive++;
        x.save();
        x.translate(p.x, p.y);
        x.rotate(p.r);
        x.fillStyle = p.c;
        x.globalAlpha = 0.9;
        x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        x.restore();
      });
      if (alive && t - t0 < 4500) {
        requestAnimationFrame(frame);
      } else {
        x.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };
    requestAnimationFrame(frame);
  };

  // Direct Opening Controller
  const openFullInvitationDirect = () => {
    if (isOpened) return;
    setIsOpened(true);
    document.body.classList.add("invitation-open");
    celebrateOpen();
    playMusic();
  };

  // Trigger Tower Zoom (Clicking anywhere on scene or Pascal)
  const triggerTowerZoom = () => {
    if (isZooming || isOpened) return;
    setIsZooming(true);
    playPascalChime();
    playMusic();

    setTimeout(() => {
      openFullInvitationDirect();
    }, 1500);
  };

  // Spawn lantern helper
  const spawnLanternAt = (x, y) => {
    if (!skyCanvasRef.current) return;
    const isMobile = window.innerWidth < 768;
    lanternsRef.current.push({
      x,
      y,
      isInteractive: true,
      depth: Math.random() * 0.3 + 0.8,
      baseSize: 42 * (Math.random() * 0.3 + 0.8),
      speedY: -(Math.random() * 2.2 + 2.4),
      swaySpeed: Math.random() * 0.015 + 0.008,
      swayAmp: 0.6,
      angle: Math.random() * Math.PI * 2,
      flickerSpeed: Math.random() * 0.07 + 0.03,
      flickerAngle: Math.random() * Math.PI * 2,
      opacity: 0.9,
      sparkleTimer: 0,
      alive: true,
    });
    for (let i = 0; i < 8; i++) {
      sparklesRef.current.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y,
        vx: (Math.random() - 0.5) * 0.6,
        vy: Math.random() * 0.8 + 0.4,
        life: 1.0,
        decay: Math.random() * 0.03 + 0.02,
        size: Math.random() * 2 + 1,
      });
    }
  };

  // Interactive Release Lantern button
  const handleReleaseLantern = () => {
    setLanternCount((prev) => prev + 1);
    const startX = window.innerWidth / 2 + (Math.random() - 0.5) * 120;
    spawnLanternAt(startX, window.innerHeight * 0.85);
    setTimeout(() => spawnLanternAt(startX - 50, window.innerHeight * 0.88), 250);
    setTimeout(() => spawnLanternAt(startX + 50, window.innerHeight * 0.88), 450);

    setLanternWish("");
    setLanternButtonText("✨ આકાશદીપ પ્રગટાવવામાં આવ્યો! ✨");
    setTimeout(() => {
      setLanternButtonText("✨ આકાશદીપ પ્રગટાવો • Release Lantern ✨");
    }, 2800);
  };

  // Flip Card toggle
  const toggleFlip = (cardKey) => {
    setFlippedCards((prev) => ({
      ...prev,
      [cardKey]: !prev[cardKey],
    }));
  };

  // RSVP submit
  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    const nameInput = e.target.elements.guestName;
    if (!nameInput || !nameInput.value.trim()) {
      if (nameInput) nameInput.focus();
      return;
    }
    celebrateOpen();
    setRsvpSubmitted(true);
  };

  // Effect: Sky Canvas (Stars & Tangled Lanterns) and Countdown
  useEffect(() => {
    const canvas = skyCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Check URL param or hash for instant open
    const rawParams = window.location.search
      ? window.location.search
      : window.location.hash.startsWith("#?")
      ? window.location.hash.substring(2)
      : "";
    const params = new URLSearchParams(rawParams);
    const hash = (window.location.hash || "").toLowerCase();
    if (params.has("open") || hash.includes("open")) {
      setIsOpened(true);
      document.body.classList.add("invitation-open");
    }

    // Stars
    const isMobile = window.innerWidth < 768;
    const STAR_COUNT = isMobile ? 50 : 120;
    const stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        angle: Math.random() * Math.PI * 2,
      });
    }

    // Tangled Lantern Image
    const lanternImg = new Image();
    lanternImg.src = "/assets/tangled_lantern.png";

    // Initialize initial background lanterns (strictly placed on side margins when invitation open)
    const LANTERN_COUNT = isMobile ? 3 : 5;
    const initialLanterns = [];
    for (let i = 0; i < LANTERN_COUNT; i++) {
      const side = Math.random() < 0.5 ? "left" : "right";
      let startX;
      if (width >= 992) {
        const cardLeft = Math.max(width * 0.08, (width - 1240) / 2);
        startX =
          side === "left"
            ? Math.random() * Math.max(20, cardLeft - 30) + 15
            : width - cardLeft + 25 + Math.random() * Math.max(20, width - (width - cardLeft + 25) - 15);
      } else {
        startX = side === "left" ? Math.random() * (width * 0.08) + 4 : width * 0.92 + Math.random() * (width * 0.07);
      }
      initialLanterns.push({
        x: startX,
        y: height * (0.15 + (i / LANTERN_COUNT) * 0.8),
        isInteractive: false,
        depth: Math.random() * 0.4 + 0.4,
        baseSize: (Math.random() * 12 + 18) * (Math.random() * 0.4 + 0.4),
        speedY: -(Math.random() * 0.35 + 0.25),
        swaySpeed: Math.random() * 0.015 + 0.008,
        swayAmp: Math.random() * 0.5 + 0.2,
        angle: Math.random() * Math.PI * 2,
        flickerSpeed: Math.random() * 0.07 + 0.03,
        flickerAngle: Math.random() * Math.PI * 2,
        opacity: 0.6,
        sparkleTimer: 0,
        alive: true,
      });
    }
    lanternsRef.current = initialLanterns;

    // Animation loop
    let animId;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw Stars
      ctx.save();
      for (const star of stars) {
        star.angle += star.twinkleSpeed;
        const alpha = star.alpha * (0.65 + Math.sin(star.angle) * 0.35);
        ctx.fillStyle = "rgba(255, 245, 230, " + alpha + ")";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Draw & Update Lanterns
      const currentLanterns = lanternsRef.current;
      const isPageOpen = document.body.classList.contains("invitation-open");
      for (let i = currentLanterns.length - 1; i >= 0; i--) {
        const l = currentLanterns[i];
        l.y += l.speedY;
        l.angle += l.swaySpeed;
        l.x += Math.sin(l.angle) * l.swayAmp;
        l.flickerAngle += l.flickerSpeed;

        l.sparkleTimer++;
        if (l.sparkleTimer % 6 === 0 && Math.random() > 0.5) {
          sparklesRef.current.push({
            x: l.x,
            y: l.y + l.baseSize * 0.8,
            vx: (Math.random() - 0.5) * 0.6,
            vy: Math.random() * 0.8 + 0.4,
            life: 1.0,
            decay: Math.random() * 0.03 + 0.02,
            size: Math.random() * 2 + 1,
          });
        }

        if (l.y < -60) {
          if (l.isInteractive) {
            currentLanterns.splice(i, 1);
            continue;
          } else {
            // Reset position strictly on side lanes so it never overlaps invitation text
            const side = Math.random() < 0.5 ? "left" : "right";
            if (width >= 992) {
              const cardLeft = Math.max(width * 0.08, (width - 1240) / 2);
              l.x =
                side === "left"
                  ? Math.random() * Math.max(20, cardLeft - 30) + 15
                  : width - cardLeft + 25 + Math.random() * Math.max(20, width - (width - cardLeft + 25) - 15);
            } else {
              l.x = side === "left" ? Math.random() * (width * 0.08) + 4 : width * 0.92 + Math.random() * (width * 0.07);
            }
            l.y = height + Math.random() * 80;
          }
        }

        // Draw Lantern
        const flicker = 0.88 + Math.sin(l.flickerAngle) * 0.12;
        const h = l.baseSize * 1.35;
        const w = h * 0.85;

        ctx.save();
        ctx.translate(l.x, l.y);

        const glowRadius = Math.max(w, h) * 1.15;
        const glowGrad = ctx.createRadialGradient(0, 0, w * 0.15, 0, 0, glowRadius * flicker);
        glowGrad.addColorStop(0, "rgba(255, 235, 170, " + 0.45 * l.opacity * flicker + ")");
        glowGrad.addColorStop(0.45, "rgba(248, 201, 106, " + 0.25 * l.opacity * flicker + ")");
        glowGrad.addColorStop(1, "rgba(182, 154, 205, 0)");
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(0, 0, glowRadius * flicker, 0, Math.PI * 2);
        ctx.fill();

        if (lanternImg.complete && lanternImg.naturalWidth > 0) {
          ctx.globalAlpha = Math.min(1.0, l.opacity * flicker);
          ctx.shadowColor = "rgba(248, 201, 106, " + 0.75 * flicker + ")";
          ctx.shadowBlur = 14 * l.depth;
          ctx.drawImage(lanternImg, -w / 2, -h / 2, w, h);
        } else {
          // Fallback
          const lanternGrad = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
          lanternGrad.addColorStop(0, "#FFECA6");
          lanternGrad.addColorStop(0.35, "#F8C96A");
          lanternGrad.addColorStop(0.85, "#D99836");
          lanternGrad.addColorStop(1, "#A96820");

          ctx.fillStyle = lanternGrad;
          ctx.globalAlpha = l.opacity;
          ctx.beginPath();
          ctx.roundRect(-w / 2, -h / 2, w, h, [w * 0.35, w * 0.35, w * 0.25, w * 0.25]);
          ctx.fill();
        }

        ctx.restore();
      }

      // Draw & Update Sparkles
      const currentSparkles = sparklesRef.current;
      for (let i = currentSparkles.length - 1; i >= 0; i--) {
        const s = currentSparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= s.decay;
        if (s.life <= 0) {
          currentSparkles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = s.life;
        ctx.fillStyle = "#FFF2B2";
        ctx.shadowColor = "#F8C96A";
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(animate);
    };
    animate();

    // Global click listener to launch gentle lantern when background clicked
    const handleGlobalClick = (e) => {
      if (e.target.closest("button, input, textarea, a, .flip-card")) return;
      spawnLanternAt(e.clientX, e.clientY);
    };
    window.addEventListener("click", handleGlobalClick);

    // Countdown Timer (Jan 26, 2027 18:30 IST)
    const TARGET_DATE = new Date("2027-01-26T18:30:00+05:30").getTime();
    const updateCountdown = () => {
      const now = Date.now();
      const diff = Math.max(0, TARGET_DATE - now);

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);

      setCountdown({
        days: String(d).padStart(2, "0"),
        hours: String(h).padStart(2, "0"),
        mins: String(m).padStart(2, "0"),
        secs: String(s).padStart(2, "0"),
      });
    };
    const cdInterval = setInterval(updateCountdown, 1000);
    updateCountdown();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("click", handleGlobalClick);
      cancelAnimationFrame(animId);
      clearInterval(cdInterval);
      if (synthGenRef.current) synthGenRef.current.stop();
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  return (
    <>
      {/* Background Animated Canvas (Stars, Particles & Floating Golden Lanterns) */}
      <canvas id="skyCanvas" ref={skyCanvasRef} aria-hidden="true"></canvas>
      <canvas id="confetti" ref={confettiCanvasRef} aria-hidden="true"></canvas>

      {/* =====================================================================
           1. HERO / ENTRANCE SCREEN (RAPUNZEL TOWER & PASCAL 1-STEP DIRECT OPENING)
           ===================================================================== */}
      {!isOpened && (
        <div
          className={`entrance-modal ${isOpened ? "opened" : ""}`}
          id="entranceModal"
          role="dialog"
          aria-label="Rapunzel Tower Fairytale Entrance"
        >
          {/* SKIP INTRO BUTTON */}
          <button
            type="button"
            className="btn-skip-intro"
            onClick={(e) => {
              e.stopPropagation();
              openFullInvitationDirect();
            }}
            aria-label="Skip directly to invitation"
          >
            Skip Intro ✕
          </button>

          {/* TOWER SCENE WRAPPER (Clicking anywhere or on Pascal zooms into window) */}
          <div
            className={`tower-scene-wrap ${isZooming ? "zooming" : ""}`}
            id="towerSceneWrap"
            role="button"
            tabIndex={0}
            onClick={() => triggerTowerZoom()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") triggerTowerZoom();
            }}
            aria-label="Click Rapunzel's Tower or Pascal to open invitation"
          >
            <div className="tower-bg-img" aria-hidden="true"></div>

            {/* Radiant Golden Window Light Flare (blooms outward during zoom) */}
            <div className="tower-window-flare" aria-hidden="true"></div>

            {/* Ambient Floating Tangled Lanterns in Tower Scene */}
            <div className="tower-floating-lantern lantern-pos-1" aria-hidden="true">
              <img src="/assets/tangled_lantern.png" alt="" />
            </div>
            <div className="tower-floating-lantern lantern-pos-2" aria-hidden="true">
              <img src="/assets/tangled_lantern.png" alt="" />
            </div>
            <div className="tower-floating-lantern lantern-pos-3" aria-hidden="true">
              <img src="/assets/tangled_lantern.png" alt="" />
            </div>
            <div className="tower-floating-lantern lantern-pos-4" aria-hidden="true">
              <img src="/assets/tangled_lantern.png" alt="" />
            </div>

            {/* Top Inscription */}
            <div className="tower-header-title">
              <div className="th-theme">A Tale Written in Golden Light</div>
              <div className="th-couple">Drashti &amp; Keval</div>
            </div>

            {/* Foreground: Transparent Pascal the Chameleon */}
            <div
              className={`pascal-char-wrap ${isZooming ? "jumping" : ""}`}
              id="pascalCharWrap"
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                triggerTowerZoom();
              }}
              aria-label="Click Pascal to open invitation"
            >
              {/* Glowing Pulsing Aura Rings under Pascal */}
              <div className="pascal-aura-glow" aria-hidden="true"></div>

              {/* Pascal Transparent Cutout Image */}
              <div className="pascal-img-box">
                <img
                  src="/assets/pascal_cutout.png"
                  alt="Pascal the cute green chameleon from Tangled"
                  className="pascal-img"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
           2. FULL INVITATION PAGE SCROLL
           ===================================================================== */}
      <main className="page" id="page">
        {/* Top Decorative Wisteria Garland */}
        <div className="wisteria-hanger" aria-hidden="true">
          <svg className="wisteria-svg" viewBox="0 0 600 60" preserveAspectRatio="none">
            <defs>
              <linearGradient id="wisGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#49335F" />
                <stop offset="60%" stopColor="#9A7DB8" />
                <stop offset="100%" stopColor="#E5D5F0" />
              </linearGradient>
            </defs>
            <path
              d="M0 0 C40 18 80 18 120 4 C160 22 200 20 240 6 C280 24 320 22 360 8 C400 26 440 22 480 8 C520 22 560 18 600 0 V14 C560 30 520 34 480 20 C440 36 400 38 360 22 C320 38 280 34 240 20 C200 34 160 36 120 18 C80 32 40 30 0 14 Z"
              fill="url(#wisGrad)"
              opacity="0.85"
            />
          </svg>
        </div>

        {/* HERO BANNER SECTION */}
        <section className="hero-section" id="hero">
          {/* Fairytale Characters: Bride Drashti on Left, Groom Keval on Right */}
          <div className="fairytale-couple-flank" aria-hidden="true">
            {/* Left: Bride Drashti (Tangled Rapunzel style, transparent cutout) */}
            <div className="couple-char char-bride-left">
              <div className="char-glow"></div>
              <img
                src="/assets/drashti_bride_cutout.png"
                alt="Bride Drashti in Tangled fairytale attire"
                className="char-img"
              />
            </div>

            {/* Right: Groom Keval (Tangled Flynn Rider style, transparent cutout) */}
            <div className="couple-char char-groom-right">
              <div className="char-glow"></div>
              <img
                src="/assets/keval_groom_cutout.png"
                alt="Groom Keval in Tangled fairytale attire"
                className="char-img"
              />
            </div>
          </div>

          <div className="rv hero-center-content in">
            {/* Auspicious Invocations */}
            <div className="hero-auspicious-shloka">
              || શ્રી ગણેશાય નમઃ || &nbsp;✦&nbsp; || શ્રીનાથજી બાવા પ્રસન્નોસ્તુ ||
            </div>
            <div className="sun-ornament">
              <i></i>
              <svg className="sun-icon" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="5" />
                <path
                  d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <i></i>
            </div>
            <div className="hero-subhead">A Tale Written in Golden Light</div>
            <h2 className="hero-title">માંગલિક પ્રસંગો</h2>
            <div className="hero-couple">
              Drashti <span>&amp;</span> Keval
            </div>
            <p className="hero-auspicious-tag">॥ મંગલમ્ ભગવાન વિષ્ણુઃ મંગલમ્ ગરુડધ્વજઃ ॥</p>
          </div>

          {/* Countdown to Day 1 Sangeet (Jan 26, 2027) */}
          <div className="cd-wrap rv d1 in">
            <div className="cd-label">✨ THE AUSPICIOUS COUNTDOWN BEGINS ✨</div>
            <div className="cd-grid" id="cdGrid" role="timer" aria-label="Countdown to wedding">
              <div className="cd-cell">
                <b>{countdown.days}</b>
                <span>દિવસ (Days)</span>
              </div>
              <div className="cd-cell">
                <b>{countdown.hours}</b>
                <span>કલાક (Hours)</span>
              </div>
              <div className="cd-cell">
                <b>{countdown.mins}</b>
                <span>મિનિટ (Mins)</span>
              </div>
              <div className="cd-cell">
                <b>{countdown.secs}</b>
                <span>સેકન્ડ (Secs)</span>
              </div>
            </div>
            <p
              style={{
                fontFamily: "var(--font-guj)",
                fontSize: "0.92rem",
                color: "var(--royal-plum)",
                marginTop: "12px",
                fontWeight: 600,
              }}
            >
              ૨૬ જાન્યુઆરી ૨૦૨૭ • સંગીત સંધ્યા આરંભ
            </p>
          </div>
        </section>

        {/* COUPLE & FAMILIES SECTION */}
        <section className="fam-section" id="families">
          <div className="rv in">
            <div className="fam-kicker">Two families, one sacred promise</div>
            <h3 className="fam-title">પરિવાર પરિચય ও સ્નેહ આશીર્વાદ</h3>
          </div>

          <div className="fam-grid rv d1 in">
            {/* Bride Card */}
            <div className="profile-card">
              <div className="prof-icon-crest">🪷</div>
              <div className="prof-name">Drashti</div>
              <div className="prof-badge">THE BRIDE • કન્યા 👑</div>
              <div className="prof-rel">પુત્રી (Daughter of)</div>
              <div className="prof-parents">
                શ્રીમતી રીનાબેન &amp; શ્રી જે. કે. દૂબે
                <br />
                <small style={{ fontWeight: 500, color: "var(--ink-light)" }}>
                  (Mrs. Reena Dubey &amp; Mr. J.K. Dubey)
                </small>
              </div>
              <div className="prof-quote">“સદા સ્મિત વેરતી, સંસ્કારોથી શોભતી • પ્રભુની પવિત્ર કૃપા”</div>
            </div>

            {/* Groom Card */}
            <div className="profile-card">
              <div className="prof-icon-crest">⚜️</div>
              <div className="prof-name">Keval</div>
              <div className="prof-badge">THE GROOM • વરરાજા 👑</div>
              <div className="prof-rel">પુત્ર (Son of)</div>
              <div className="prof-parents">
                શ્રીમતી મમતાબેન &amp; શ્રી આર. કે. શર્મા
                <br />
                <small style={{ fontWeight: 500, color: "var(--ink-light)" }}>
                  (Mrs. Mamta Sharma &amp; Mr. R.K. Sharma)
                </small>
              </div>
              <div className="prof-quote">“ગંભીર, સ્નેહી અને કર્તવ્યનિષ્ઠ • સાચા પ્રેમનો સંકલ્પ”</div>
            </div>
          </div>

          {/* Sacred Traditional Gujarati Promise Banner */}
          <div className="couple-equation-card rv d2 in">
            <div className="eq-symbol">🪷</div>
            <div className="eq-text-wrap">
              <div className="eq-title">બે હૈયા, એક પવિત્ર સંકલ્પ • Two Souls, One Sacred Bond</div>
              <div className="eq-desc">
                જ્યાં સ્નેહ, સમર્પણ અને સંસ્કારોનો સંગમ થાય છે, ત્યાં પ્રભુના દિવ્ય આશીર્વાદ સદાય વરસતા રહે છે.
              </div>
              <div className="eq-tags">
                <span>શુભ વિવાહ</span> • <span>૨૬ થી ૨૮ જાન્યુઆરી ૨૦૨૭</span> • <span>અમદાવાદ</span>
              </div>
            </div>
            <div className="eq-symbol">⚜️</div>
          </div>
        </section>

        {/* =====================================================================
             THREE INDIVIDUALLY DESIGNED EVENT SECTIONS
             Exact Gujarati content
             ===================================================================== */}
        <section className="events-section" id="events">
          <div className="events-header rv in">
            <div className="sun-ornament">
              <i></i>
              <svg className="sun-icon" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v3M12 20v3M1 12h3M20 12h3" stroke="currentColor" strokeWidth="2" />
              </svg>
              <i></i>
            </div>
            <h3 className="events-main-title">માંગલિક પ્રસંગોની રૂપરેખા</h3>
            <p className="events-main-sub">ત્રણ દિવસીય પવિત્ર મહોત્સવ • Three Days of Enchanted Celebrations</p>
          </div>

          <div className="event-card-container">
            {/* DAY 1: SANGEET SANDHYA */}
            <article
              className={`flip-card day1-card rv d1 in ${flippedCards.day1 ? "flipped" : ""}`}
              tabIndex={0}
              role="button"
              onClick={() => toggleFlip("day1")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleFlip("day1");
                }
              }}
              aria-label="Day 1 Sangeet Sandhya card. Tap to turn over."
            >
              <div className="flip-card-inner">
                {/* Front Face */}
                <div className="event-face front">
                  <div className="ev-header-wrap">
                    <span className="ev-day-pill day1-badge">
                      <img src="/assets/tangled_lantern.png" className="pill-lantern-icon" alt="" /> DAY 1 • સંગીત
                      સંધ્યા
                    </span>
                    <h4 className="ev-title">પ્રથમ દિવસ — સંગીત સંધ્યા</h4>
                    <div className="ev-date-line">તા. ૨૬ જાન્યુઆરી ૨૦૨૭, મંગળવાર</div>
                  </div>

                  <div className="ev-venue-box">
                    <div className="ev-venue-label">શુભ સ્થળ</div>
                    <div className="ev-venue-name">સર્જક ફાર્મ, હાથીજણ સર્કલ, અમદાવાદ</div>
                  </div>

                  {/* Timeline */}
                  <div className="ev-timeline">
                    <div className="ev-timeline-item">
                      <span className="ev-item-name">પરફોર્મન્સ</span>
                      <span className="ev-item-time">સાંજે ૬.૩૦ વાગ્યા થી</span>
                    </div>
                    <div className="ev-timeline-item">
                      <span className="ev-item-name highlight">ડીજે ડાન્સ</span>
                      <span className="ev-item-time">૭.૦૦ વાગ્યા થી</span>
                    </div>
                    <div className="ev-timeline-item">
                      <span className="ev-item-name">ભોજન સમારંભ</span>
                      <span className="ev-item-time">૮.૦૦ વાગ્યા થી</span>
                    </div>
                  </div>

                  {/* Note / Quote */}
                  <div className="ev-note-quote">આપ શ્રી/ આપ બંને/ આપ સર્વ ગરબા કરી ને છુટા પડીશું</div>

                  <div className="ev-flip-prompt">
                    <span>↻ Tap to view Fairytale Artwork</span>
                  </div>
                </div>

                {/* Back Face */}
                <div className="event-face back" style={{ backgroundImage: "url('/assets/tangled_sangeet.jpg')" }}>
                  <div className="back-caption">
                    <h4>સંગીત સંધ્યા &amp; દાંડિયા રાસ</h4>
                    <p>A night of swirling golden starlight, music, garba, and floating lanterns under the twilight sky.</p>
                    <span className="tap-hint">↻ Tap to return</span>
                  </div>
                </div>
              </div>
            </article>

            {/* DAY 2: GANESH STHAPANA & MANGALIK PRASANG */}
            <article
              className={`flip-card day2-card rv d2 in ${flippedCards.day2 ? "flipped" : ""}`}
              tabIndex={0}
              role="button"
              onClick={() => toggleFlip("day2")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleFlip("day2");
                }
              }}
              aria-label="Day 2 Ganesh Sthapana card. Tap to turn over."
            >
              <div className="flip-card-inner">
                {/* Front Face */}
                <div className="event-face front">
                  <div className="ev-header-wrap">
                    <span className="ev-day-pill day2-badge">
                      <img src="/assets/tangled_lantern.png" className="pill-lantern-icon" alt="" /> DAY 2 • માંગલિક
                      પ્રસંગો
                    </span>
                    <h4 className="ev-title">બીજો દિવસ — માંગલિક પ્રસંગો</h4>
                    <div className="ev-date-line">૨૭ જાન્યુઆરી ૨૦૨૭, પોષ સુદ ૬ સંવત ૨૦૮૩, બુધવાર</div>
                  </div>

                  <div className="ev-venue-box">
                    <div className="ev-venue-label">શુભ સ્થળ</div>
                    <div className="ev-venue-name">
                      અમારા નિવાસસ્થાને સરોવર લેન્ડમાર્ક, ગોરધનવાડી ચાર રસ્તા, કાંકરિયા
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="ev-timeline">
                    <div className="ev-timeline-item">
                      <span className="ev-item-name highlight">ગણેશ સ્થાપના</span>
                      <span className="ev-item-time">બપોરે ૩.૪૫ કલાકે</span>
                    </div>
                    <div className="ev-timeline-item">
                      <span className="ev-item-name">મંડપ મુર્હૂત</span>
                      <span className="ev-item-time">બપોરે ૪.૧૫ કલાકે</span>
                    </div>
                    <div className="ev-timeline-item">
                      <span className="ev-item-name">ગણેશ માટલી</span>
                      <span className="ev-item-time">સાંજે ૪.૪૫ કલાકે</span>
                    </div>
                    <div className="ev-timeline-item">
                      <span className="ev-item-name highlight">ભોજન સમારંભ</span>
                      <span className="ev-item-time">સાંજે ૭.૦૦ કલાકે</span>
                    </div>
                  </div>

                  <div className="ev-note-quote">વિઘ્નહર્તા શ્રી ગણેશજીના સ્થાપન સાથે મંગલ કાર્યોનો પવિત્ર પ્રારંભ.</div>

                  <div className="ev-flip-prompt">
                    <span>↻ Tap to view Fairytale Artwork</span>
                  </div>
                </div>

                {/* Back Face */}
                <div className="event-face back" style={{ backgroundImage: "url('/assets/tangled_ganesh.jpg')" }}>
                  <div className="back-caption">
                    <h4>શ્રી ગણેશ સ્થાપના &amp; પીઠી રસમ</h4>
                    <p>Auspicious beginnings blessed with golden turmeric glow, holy mantras, and heavenly lanterns.</p>
                    <span className="tap-hint">↻ Tap to return</span>
                  </div>
                </div>
              </div>
            </article>

            {/* DAY 3: SHUBH LAGNA PRASANG */}
            <article
              className={`flip-card day3-card rv d3 in ${flippedCards.day3 ? "flipped" : ""}`}
              tabIndex={0}
              role="button"
              onClick={() => toggleFlip("day3")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleFlip("day3");
                }
              }}
              aria-label="Day 3 Wedding Ceremony card. Tap to turn over."
            >
              <div className="flip-card-inner">
                {/* Front Face */}
                <div className="event-face front">
                  <div className="ev-header-wrap">
                    <span className="ev-day-pill day3-badge">
                      <img src="/assets/tangled_lantern.png" className="pill-lantern-icon" alt="" /> DAY 3 • શુભ લગ્ન
                      પ્રસંગ
                    </span>
                    <h4 className="ev-title">ત્રીજો દિવસ — શુભ લગ્ન પ્રસંગ</h4>
                    <div className="ev-date-line">૨૮ જાન્યુઆરી ૨૦૨૭, ગુરુવાર, પોષ સુદ ૭, સંવત ૨૦૮૩</div>
                  </div>

                  <div className="ev-venue-box">
                    <div className="ev-venue-label">શુભ સ્થળ</div>
                    <div className="ev-venue-name">વિવા-૨ ફાર્મ, હાથીજણ સર્કલ અમદાવાદ</div>
                  </div>

                  {/* Timeline */}
                  <div className="ev-timeline">
                    <div className="ev-timeline-item">
                      <span className="ev-item-name">જાન આગમન</span>
                      <span className="ev-item-time">બપોરે ૩.૩૦ કલાકે</span>
                    </div>
                    <div className="ev-timeline-item">
                      <span className="ev-item-name highlight">જયમાળા</span>
                      <span className="ev-item-time">બપોરે ૩.૪૫ કલાકે</span>
                    </div>
                    <div className="ev-timeline-item">
                      <span className="ev-item-name highlight">હસ્તમેળાપ</span>
                      <span className="ev-item-time">સાંજે ૬.૦૦ કલાકે</span>
                    </div>
                    <div className="ev-timeline-item">
                      <span className="ev-item-name">ભોજન સમારંભ</span>
                      <span className="ev-item-time">સાંજે ૭.૦૦ કલાકે</span>
                    </div>
                    <div className="ev-timeline-item">
                      <span className="ev-item-name highlight">કન્યા વિદાય</span>
                      <span className="ev-item-time">૮.૩૦ કલાકે</span>
                    </div>
                  </div>

                  <div className="ev-note-quote">
                    બે આત્માઓનું પવિત્ર મિલન • અગ્નિદેવની સાક્ષીએ સપ્તપદીના સાત ફેરા
                  </div>

                  <div className="ev-flip-prompt">
                    <span>↻ Tap to view Fairytale Artwork</span>
                  </div>
                </div>

                {/* Back Face */}
                <div className="event-face back" style={{ backgroundImage: "url('/assets/tangled_wedding.jpg')" }}>
                  <div className="back-caption">
                    <h4>શુભ હસ્તમેળાપ &amp; ફેરા મહોત્સવ</h4>
                    <p>Two souls united forever in a golden glow under a sky filled with thousands of floating lanterns.</p>
                    <span className="tap-hint">↻ Tap to return</span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* =====================================================================
             LOCATIONS & GOOGLE MAPS SECTION
             ===================================================================== */}
        <section className="locations-section" id="locations">
          <div className="loc-header rv in">
            <div className="sun-ornament">
              <i></i>
              <svg className="sun-icon" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v3M12 20v3M1 12h3M20 12h3" stroke="currentColor" strokeWidth="2" />
              </svg>
              <i></i>
            </div>
            <h3 className="loc-title">શુભ સ્થળ અને દિશાનિર્દેશ</h3>
            <p className="loc-sub">Event Venues &amp; Directions</p>
          </div>

          <div className="loc-grid rv d1 in">
            {/* Day 1 Venue */}
            <div className="loc-card">
              <div>
                <span className="loc-day-tag">DAY 1 • સંગીત સંધ્યા</span>
                <h4 className="loc-name">સર્જક ફાર્મ</h4>
                <p className="loc-addr">સર્જક ફાર્મ, હાથીજણ સર્કલ, અમદાવાદ</p>
              </div>
              <a
                href="https://maps.google.com/?q=Sarjak+Farm+Hathijan+Circle+Ahmedabad"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-directions"
              >
                <svg
                  viewBox="0 0 24 24"
                  style={{ width: "18px", height: "18px" }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <span>Google Maps પર જુઓ</span>
              </a>
            </div>

            {/* Day 2 Venue */}
            <div className="loc-card">
              <div>
                <span className="loc-day-tag">DAY 2 • માંગલિક પ્રસંગો</span>
                <h4 className="loc-name">અમારા નિવાસસ્થાને</h4>
                <p className="loc-addr">સરોવર લેન્ડમાર્ક, ગોરધનવાડી ચાર રસ્તા, કાંકરિયા, અમદાવાદ</p>
              </div>
              <a
                href="https://maps.google.com/?q=Sarovar+Landmark+Gordhanwadi+Char+Rasta+Kankaria+Ahmedabad"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-directions"
              >
                <svg
                  viewBox="0 0 24 24"
                  style={{ width: "18px", height: "18px" }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <span>Google Maps પર જુઓ</span>
              </a>
            </div>

            {/* Day 3 Venue */}
            <div className="loc-card">
              <div>
                <span className="loc-day-tag">DAY 3 • શુભ લગ્ન પ્રસંગ</span>
                <h4 className="loc-name">વિવા-૨ ફાર્મ</h4>
                <p className="loc-addr">વિવા-૨ ફાર્મ, હાથીજણ સર્કલ, અમદાવાદ</p>
              </div>
              <a
                href="https://maps.google.com/?q=Viva+2+Party+Plot+Hathijan+Circle+Ahmedabad"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-directions"
              >
                <svg
                  viewBox="0 0 24 24"
                  style={{ width: "18px", height: "18px" }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <span>Google Maps પર જુઓ</span>
              </a>
            </div>
          </div>

          {/* Embedded Map */}
          <div className="embedded-map-wrap rv d2 in">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14691.565860292723!2d72.63678036235882!3d22.990993510688037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e87a2283a04ad%3A0xe54e5bfa780d6f28!2sHathijan%20Circle%2C%20Ahmedabad!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              title="Map of Hathijan Circle Ahmedabad Wedding Venues"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
        </section>

        {/* =====================================================================
             INTERACTIVE SKY LANTERN WIDGET (Tangled Interaction)
             ===================================================================== */}
        <section className="lantern-widget-section rv in">
          <div className="lw-lantern-hero">
            <img src="/assets/tangled_lantern.png" alt="Tangled Sky Lantern with Sun Emblem" className="lw-hero-lantern-img" />
          </div>
          <h3 className="lw-title">આકાશદીપ પ્રગટાવો • Release Your Golden Lantern</h3>
          <p className="lw-desc">
            વર-વધુના સુખી દાંપત્યજીવન માટે આપનો શુભકામના સંદેશ લખીને આકાશમાં દિવ્ય ફાનસ પ્રગટાવો. Type your wish and launch
            an illuminated golden lantern into the starry twilight sky.
          </p>

          <div className="lw-controls">
            <input
              type="text"
              id="lanternWishInput"
              className="lw-input"
              value={lanternWish}
              onChange={(e) => setLanternWish(e.target.value)}
              placeholder="તમારો શુભેચ્છા સંદેશ / Your warm wish..."
              maxLength={80}
            />
            <button
              type="button"
              className="btn-release-lantern"
              id="btnReleaseLantern"
              onClick={handleReleaseLantern}
            >
              <img src="/assets/tangled_lantern.png" className="btn-lantern-img" alt="" />
              <span>{lanternButtonText}</span>
            </button>
          </div>

          <div className="lw-counter" id="lanternCountText">
            <img src="/assets/tangled_lantern.png" className="counter-lantern-icon" alt="" />
            <span id="lanternCount">{toGujaratiNum(lanternCount)}</span> આકાશદીપ પ્રગટાવાયા છે (Lanterns Released)
          </div>
        </section>

        {/* =====================================================================
             RSVP & BLESSINGS FORM
             ===================================================================== */}
        <section className="rsvp-section" id="rsvp">
          <div className="rsvp-card rv in">
            <div className="rsvp-header">
              <div className="sun-ornament">
                <i></i>
                <svg className="sun-icon" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v3M12 20v3M1 12h3M20 12h3" stroke="currentColor" strokeWidth="2" />
                </svg>
                <i></i>
              </div>
              <h3 className="rsvp-title">R S V P</h3>
              <p className="rsvp-sub">આપની ઉપસ્થિતિની પુષ્ટિ કરો • Confirm Your Presence</p>
            </div>

            <form id="rsvpForm" onSubmit={handleRsvpSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="guestName">
                  આપનું પૂરું નામ (Full Name) *
                </label>
                <input
                  type="text"
                  id="guestName"
                  name="guestName"
                  className="form-input"
                  placeholder="દા.ત. શ્રી હિતેશભાઈ પટેલ"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">શું આપ ઉપસ્થિત રહેશો? (Will you attend?)</label>
                <div className="radio-segment">
                  <label className="radio-chip">
                    <input type="radio" name="attending" value="yes" defaultChecked />
                    <span>હર્ષપૂર્વક પધારીશું (Joyfully Accept)</span>
                  </label>
                  <label className="radio-chip">
                    <input type="radio" name="attending" value="no" />
                    <span>દિલગીરીપૂર્વક (Decline)</span>
                  </label>
                </div>
              </div>

              <div className="form-group" id="guestCountGroup">
                <label className="form-label">આવનાર સભ્યોની સંખ્યા (Number of Guests)</label>
                <div className="stepper-wrap">
                  <button
                    type="button"
                    className="btn-step"
                    onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                    aria-label="Decrease guests"
                  >
                    −
                  </button>
                  <span className="guest-num" id="guestCountDisplay">
                    {guestCount}
                  </span>
                  <button
                    type="button"
                    className="btn-step"
                    onClick={() => setGuestCount((c) => Math.min(10, c + 1))}
                    aria-label="Increase guests"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="guestBlessing">
                  નવદંપતી માટે શુભકામના સંદેશ (Your Blessing for the Couple)
                </label>
                <textarea
                  id="guestBlessing"
                  name="blessing"
                  className="form-input"
                  rows={3}
                  placeholder="વર-વધુના સુખી લગ્નજીવન માટે આપના આશીર્વાદ અહીં લખો..."
                ></textarea>
              </div>

              {!rsvpSubmitted ? (
                <button type="submit" className="btn-submit-rsvp" id="btnSubmitRSVP">
                  <span>શુભેચ્છા પાઠવો • Send RSVP &amp; Blessing</span>
                </button>
              ) : (
                <div className="rsvp-success-msg show" id="rsvpSuccess">
                  <h4>હાર્દિક આભાર! Thank You!</h4>
                  <p>આપનો સંદેશ સ્નેહપૂર્વક નોંધાઈ ગયો છે. આપના આગમનની રાહ જોઈશું.</p>
                </div>
              )}
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="site-footer">
          <div className="foot-shloka">॥ સદા સર્વદા મંગલમ્ ॥</div>
          <div className="foot-names">Drashti &amp; Keval</div>
          <p className="foot-copy">૨૬ થી ૨૮ જાન્યુઆરી ૨૦૨૭ • અમદાવાદ, ગુજરાત</p>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.8rem",
              color: "var(--gold-antique)",
              marginTop: "8px",
            }}
          >
            A Tale Written in Golden Light ✨
          </p>
        </footer>
      </main>

      {/* FLOATING MUSIC BUTTON */}
      <button
        type="button"
        className={`music-pill ${isPlaying ? "playing" : ""}`}
        id="musicPill"
        onClick={toggleMusic}
        aria-label="Play/Pause Wedding Music"
      >
        <svg className="music-pill-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
        </svg>
        <div className="music-bars" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <span className="music-pill-label" id="musicLabel">
          {isPlaying ? "Music Playing" : "Music"}
        </span>
      </button>
    </>
  );
}

"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export default function ScratchCard({ children, lang = "gu" }) {
  const canvasRef = useRef(null);
  const cardBoxRef = useRef(null);
  const particlesCanvasRef = useRef(null);

  const [isRevealed, setIsRevealed] = useState(false);
  const [hasScratched, setHasScratched] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const [isScratching, setIsScratching] = useState(false);

  const lastPointRef = useRef(null);
  const moveCountRef = useRef(0);
  const isScratchingRef = useRef(false);
  const isRevealedRef = useRef(false);

  // Sound effect for festive reveal using Web Audio API (native, zero assets needed)
  const playSparkleChime = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [587.33, 739.99, 880, 1174.66, 1479.98]; // D major fairytale chord
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.07);
        gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.07 + 0.9);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.07);
        osc.stop(ctx.currentTime + idx * 0.07 + 0.9);
      });
    } catch {
      // Audio might be blocked by autoplay policy
    }
  }, []);

  // Celebration Sparkles & Confetti Burst
  const triggerCelebration = useCallback(() => {
    playSparkleChime();
    const canvas = particlesCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const particles = [];
    const colors = ["#F8C96A", "#FFE292", "#D9AD62", "#9A7DB8", "#FFFFFF", "#FFB6C1", "#E6BA64"];
    const shapes = ["star", "circle", "sparkle"];

    for (let i = 0; i < 75; i++) {
      particles.push({
        x: rect.width / 2 + (Math.random() - 0.5) * 80,
        y: rect.height / 2 + (Math.random() - 0.5) * 50,
        vx: (Math.random() - 0.5) * 11,
        vy: (Math.random() - 0.85) * 9 - 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        size: Math.random() * 5 + 3,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.2,
        alpha: 1,
        life: 0,
        maxLife: Math.random() * 45 + 55,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      let alive = 0;

      particles.forEach((p) => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22; // gravity
        p.vx *= 0.98;
        p.rotation += p.vRot;
        p.alpha = Math.max(0, 1 - p.life / p.maxLife);

        if (p.alpha > 0) {
          alive++;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.shape === "star") {
            ctx.beginPath();
            for (let s = 0; s < 5; s++) {
              ctx.lineTo(
                Math.cos(((18 + s * 72) * Math.PI) / 180) * p.size,
                -Math.sin(((18 + s * 72) * Math.PI) / 180) * p.size
              );
              ctx.lineTo(
                Math.cos(((54 + s * 72) * Math.PI) / 180) * (p.size / 2),
                -Math.sin(((54 + s * 72) * Math.PI) / 180) * (p.size / 2)
              );
            }
            ctx.closePath();
            ctx.fill();
          } else if (p.shape === "sparkle") {
            ctx.beginPath();
            ctx.moveTo(0, -p.size * 1.5);
            ctx.lineTo(p.size * 0.4, -p.size * 0.4);
            ctx.lineTo(p.size * 1.5, 0);
            ctx.lineTo(p.size * 0.4, p.size * 0.4);
            ctx.lineTo(0, p.size * 1.5);
            ctx.lineTo(-p.size * 0.4, p.size * 0.4);
            ctx.lineTo(-p.size * 1.5, 0);
            ctx.lineTo(-p.size * 0.4, -p.size * 0.4);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        }
      });

      if (alive > 0) {
        requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
      }
    };

    render();
  }, [playSparkleChime]);

  // Reveal card permanently
  const revealCard = useCallback(() => {
    if (isRevealedRef.current) return;
    isRevealedRef.current = true;
    setIsRevealed(true);
    setScratchPercent(100);

    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.transition = "opacity 0.65s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.65s ease";
      canvas.style.opacity = "0";
      canvas.style.transform = "scale(1.02)";
      setTimeout(() => {
        canvas.style.display = "none";
      }, 650);
    }
    triggerCelebration();
  }, [triggerCelebration]);

  // Draw the rich royal foil on the canvas
  const drawFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const box = cardBoxRef.current;
    if (!canvas || !box) return;

    const rect = box.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    if (width === 0 || height === 0) return;

    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.scale(dpr, dpr);

    // Reset composite operation
    ctx.globalCompositeOperation = "source-over";

    // 1. Refined Royal Velvet Matte Foil Gradient (Deep Twilight Plum matching Tangled theme)
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#24173B");
    grad.addColorStop(0.45, "#362254");
    grad.addColorStop(0.75, "#2F1D4A");
    grad.addColorStop(1, "#201334");

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(0, 0, width, height, 16);
    ctx.fill();

    // Subtle soft radial highlight in center-right
    const radial = ctx.createRadialGradient(width * 0.6, height * 0.45, 10, width * 0.6, height * 0.45, width * 0.65);
    radial.addColorStop(0, "rgba(248, 201, 106, 0.08)");
    radial.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = radial;
    ctx.beginPath();
    ctx.roundRect(0, 0, width, height, 16);
    ctx.fill();

    // 2. Delicate Fine Gold Stardust Speckles
    ctx.save();
    for (let i = 0; i < 65; i++) {
      const px = (Math.sin(i * 997 + 13) * 0.5 + 0.5) * width;
      const py = (Math.cos(i * 613 + 7) * 0.5 + 0.5) * height;
      const psize = (Math.sin(i * 331) * 0.5 + 0.5) * 1.3 + 0.5;
      ctx.fillStyle = i % 3 === 0 ? "rgba(248, 201, 106, 0.72)" : "rgba(255, 240, 200, 0.45)";
      ctx.beginPath();
      ctx.arc(px, py, psize, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 3. Minimalist Centered Typography (matching reference card)
    const centerX = width / 2;
    const centerY = height / 2;

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Main title: ✦ SCRATCH TO REVEAL ✦
    const mainFontSize = Math.max(13, Math.min(18, width * 0.036));
    ctx.font = `600 ${mainFontSize}px ${
      lang === "gu" ? "'Noto Sans Gujarati', sans-serif" : "'Cinzel', 'Georgia', serif"
    }`;
    ctx.fillStyle = "#F0CE82";
    ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
    ctx.shadowBlur = 4;
    if (ctx.letterSpacing !== undefined) {
      ctx.letterSpacing = lang === "gu" ? "0.04em" : "0.14em";
    }

    const mainText =
      lang === "gu" ? "✦  શુભ તારીખ જોવા સ્ક્રેચ કરો  ✦" : "✦  SCRATCH TO REVEAL  ✦";
    ctx.fillText(mainText, centerX, centerY - 12);

    // Subtitle: our special day
    const subFontSize = Math.max(13, Math.min(16, width * 0.032));
    ctx.font = `italic 500 ${subFontSize}px ${
      lang === "gu" ? "'Noto Serif Gujarati', serif" : "'Cormorant Garamond', 'Georgia', serif"
    }`;
    ctx.fillStyle = "rgba(245, 228, 198, 0.88)";
    ctx.shadowBlur = 2;
    if (ctx.letterSpacing !== undefined) {
      ctx.letterSpacing = "0.03em";
    }

    const subText = lang === "gu" ? "અમારો શુભ દિવસ" : "our special day";
    ctx.fillText(subText, centerX, centerY + 14);

    ctx.restore();
  }, [lang]);

  // Initialize or re-init canvas
  useEffect(() => {
    isRevealedRef.current = false;
    setIsRevealed(false);
    setHasScratched(false);
    setScratchPercent(0);

    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.display = "block";
      canvas.style.opacity = "1";
      canvas.style.transform = "none";
      canvas.style.transition = "none";
    }

    const timer = setTimeout(() => {
      drawFoil();
    }, 100);

    const handleResize = () => {
      if (!isRevealedRef.current) {
        drawFoil();
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, [drawFoil]);

  // Calculate scratched area percentage
  const checkScratchPercentage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealedRef.current) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const width = canvas.width;
    const height = canvas.height;

    // Fast sampling: inspect every 24th pixel
    const step = 24;
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;
    let transparentCount = 0;
    let totalSampled = 0;

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const index = (y * width + x) * 4;
        const alpha = data[index + 3];
        if (alpha < 120) {
          transparentCount++;
        }
        totalSampled++;
      }
    }

    const percent = Math.min(100, Math.round((transparentCount / totalSampled) * 100));
    setScratchPercent(percent);

    // Auto-reveal when user has scratched 36% or more
    if (percent >= 36) {
      revealCard();
    }
  }, [revealCard]);

  // Scratch action handler
  const scratchAt = useCallback(
    (clientX, clientY) => {
      const canvas = canvasRef.current;
      if (!canvas || isRevealedRef.current) return;

      const rect = canvas.getBoundingClientRect();
      const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
      const x = (clientX - rect.left) * dpr;
      const y = (clientY - rect.top) * dpr;

      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = Math.max(34, rect.width * 0.1) * dpr;

      if (!lastPointRef.current) {
        ctx.beginPath();
        ctx.arc(x, y, ctx.lineWidth / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      }

      lastPointRef.current = { x, y };

      moveCountRef.current++;
      if (moveCountRef.current % 10 === 0) {
        checkScratchPercentage();
      }
    },
    [checkScratchPercentage]
  );

  // Setup native non-passive touch listeners directly on canvas so touch scratch prevents page scroll smoothly
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onTouchStart = (e) => {
      if (isRevealedRef.current || e.touches.length === 0) return;
      isScratchingRef.current = true;
      setIsScratching(true);
      setHasScratched(true);
      lastPointRef.current = null;
      const touch = e.touches[0];
      scratchAt(touch.clientX, touch.clientY);
    };

    const onTouchMove = (e) => {
      if (!isScratchingRef.current || isRevealedRef.current || e.touches.length === 0) return;
      // Prevent browser viewport scrolling while scratching
      if (e.cancelable) {
        e.preventDefault();
      }
      const touch = e.touches[0];
      scratchAt(touch.clientX, touch.clientY);
    };

    const onTouchEnd = () => {
      isScratchingRef.current = false;
      setIsScratching(false);
      lastPointRef.current = null;
      checkScratchPercentage();
    };

    canvas.addEventListener("touchstart", onTouchStart, { passive: false });
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    canvas.addEventListener("touchend", onTouchEnd, { passive: false });
    canvas.addEventListener("touchcancel", onTouchEnd, { passive: false });

    return () => {
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
      canvas.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [scratchAt, checkScratchPercentage]);

  // Mouse Scratch Events
  const handleMouseDown = (e) => {
    if (isRevealed) return;
    isScratchingRef.current = true;
    setIsScratching(true);
    setHasScratched(true);
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseMove = (e) => {
    if (!isScratchingRef.current || isRevealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    isScratchingRef.current = false;
    setIsScratching(false);
    lastPointRef.current = null;
    checkScratchPercentage();
  };

  // Reset scratch card to scratch again
  const handleReset = () => {
    isRevealedRef.current = false;
    setIsRevealed(false);
    setHasScratched(false);
    setScratchPercent(0);

    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.display = "block";
      canvas.style.opacity = "1";
      canvas.style.transform = "none";
      canvas.style.transition = "none";
      drawFoil();
    }
  };

  return (
    <div className="scratch-card-wrapper">
      {/* Revealed Celebration Header */}
      {isRevealed && (
        <div className="scratch-celebrate-badge" role="status">
          <span className="sc-badge-sparkle">✨</span>
          <span>
            {lang === "gu"
              ? "🎉 શુભ તારીખ જાહેર! ૨૬ જાન્યુઆરી ૨૦૨૭ • શુભ વિવાહ આરંભ 🎉"
              : "🎉 Auspicious Wedding Dates Revealed! Jan 26, 2027 🎉"}
          </span>
          <span className="sc-badge-sparkle">✨</span>
        </div>
      )}

      {/* The Interactive Scratch Card Area */}
      <div className="scratch-card-box" ref={cardBoxRef}>
        {/* The Actual Content (Countdown + Date) Underneath */}
        <div className={`scratch-under-content ${isRevealed ? "sc-revealed" : ""}`}>
          {children}
        </div>

        {/* The Scratch Foil Canvas Overlay */}
        <canvas
          ref={canvasRef}
          className={`scratch-canvas ${isScratching ? "is-scratching" : ""}`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          aria-label="Scratch card overlay. Touch and drag to scratch and reveal wedding date."
        />

        {/* Confetti & Sparkles Canvas Overlay */}
        <canvas ref={particlesCanvasRef} className="scratch-particles-canvas" />
      </div>

      {/* Subtle Bottom Action */}
      {isRevealed && (
        <div className="scratch-bottom-actions">
          <div className="sc-revealed-bar">
            <button
              type="button"
              className="btn-sc-reset"
              onClick={handleReset}
              title={lang === "gu" ? "ફરીથી સ્ક્રેચ કરો" : "Scratch again"}
            >
              <span>↻ {lang === "gu" ? "ફરીથી સ્ક્રેચ કરો" : "Scratch Again"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

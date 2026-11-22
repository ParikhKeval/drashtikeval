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

    // 1. Luxurious Multi-stop Metallic Royal Gold & Plum Foil Gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#2F1944"); // Deep twilight violet
    grad.addColorStop(0.22, "#522F70"); // Rich royal plum
    grad.addColorStop(0.48, "#E6B758"); // Shining gold
    grad.addColorStop(0.58, "#FFF0B3"); // Radiant gold highlight
    grad.addColorStop(0.72, "#D49E3E"); // Warm amber gold
    grad.addColorStop(0.88, "#5A3478"); // Deep purple
    grad.addColorStop(1, "#261238"); // Night violet

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(0, 0, width, height, 16);
    ctx.fill();

    // 2. Shimmering Gold Stardust Pattern
    ctx.save();
    for (let i = 0; i < 90; i++) {
      const px = (Math.sin(i * 997) * 0.5 + 0.5) * width;
      const py = (Math.cos(i * 613) * 0.5 + 0.5) * height;
      const psize = (Math.sin(i * 331) * 0.5 + 0.5) * 2.2 + 0.6;
      ctx.fillStyle = i % 2 === 0 ? "rgba(255, 235, 170, 0.6)" : "rgba(255, 255, 255, 0.45)";
      ctx.beginPath();
      ctx.arc(px, py, psize, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 3. Elegant Gold Double-Line Inner Border
    ctx.save();
    ctx.strokeStyle = "rgba(255, 226, 146, 0.85)";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(8, 8, width - 16, height - 16);

    ctx.strokeStyle = "rgba(255, 240, 180, 0.4)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(12, 12, width - 24, height - 24);
    ctx.setLineDash([]);
    ctx.restore();

    // 4. Tangled Golden Sun Crest Emblem
    const centerX = width / 2;
    const centerY = height * 0.28;
    const sunRadius = Math.min(width, height) * 0.12;

    ctx.save();
    // Sun Center Disc with Radiant Glow
    ctx.fillStyle = "#FFF2B2";
    ctx.shadowColor = "rgba(248, 201, 106, 0.95)";
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(centerX, centerY, sunRadius, 0, Math.PI * 2);
    ctx.fill();

    // Radiating Curved Sun Rays
    ctx.strokeStyle = "#F8C96A";
    ctx.lineWidth = 2.4;
    for (let r = 0; r < 14; r++) {
      const angle = (r * Math.PI * 2) / 14;
      const startX = centerX + Math.cos(angle) * (sunRadius + 3);
      const startY = centerY + Math.sin(angle) * (sunRadius + 3);
      const endX = centerX + Math.cos(angle) * (sunRadius + 14);
      const endY = centerY + Math.sin(angle) * (sunRadius + 14);
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
    }
    ctx.restore();

    // 5. Clean, Royal Foil Inscriptions
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Top Inscription
    ctx.font = `600 ${Math.max(11, width * 0.026)}px 'Cinzel Decorative', 'Georgia', serif`;
    ctx.fillStyle = "#FFE8A3";
    ctx.shadowColor = "rgba(0, 0, 0, 0.7)";
    ctx.shadowBlur = 4;
    const topText = lang === "gu" ? "✦ || શ્રી ગણેશાય નમઃ || ✦" : "✦ AUSPICIOUS WEDDING DATE ✦";
    ctx.fillText(topText, centerX, height * 0.11);

    // Bottom Inscription under guide pill
    ctx.font = `600 ${Math.max(12, width * 0.028)}px 'Noto Sans Gujarati', 'Gujarati Sangam MN', 'Shruti', 'Outfit', sans-serif`;
    ctx.fillStyle = "#FFE8A3";
    ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
    ctx.shadowBlur = 5;
    const bottomText =
      lang === "gu"
        ? "✨ માંગલિક વિવાહ તારીખ & કાઉન્ટડાઉન જોવા ઘસો ✨"
        : "✨ Scratch to Unveil Auspicious Wedding Dates ✨";
    ctx.fillText(bottomText, centerX, height * 0.86);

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

        {/* Floating Animated Guide Hand (Disappears once user touches/scratches) */}
        {!hasScratched && !isRevealed && (
          <div className="scratch-guide-hint" aria-hidden="true" onClick={handleMouseDown}>
            <div className="guide-coin-pill">
              <span className="guide-hand-icon">👆</span>
              <span className="guide-text">
                {lang === "gu" ? "સ્પર્શ કરીને અહીં સ્ક્રેચ કરો" : "Touch & Scratch Here"}
              </span>
              <span className="guide-sparkle">✨</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Interactive Controls */}
      <div className="scratch-bottom-actions">
        {!isRevealed ? (
          <div className="sc-unrevealed-bar">
            {scratchPercent > 0 && (
              <span className="sc-percent-pill">
                {lang === "gu" ? `${scratchPercent}% સ્ક્રેચ થયું` : `${scratchPercent}% Scratched`}
              </span>
            )}
            <button
              type="button"
              className="btn-sc-reveal-all"
              onClick={revealCard}
              title={lang === "gu" ? "સીધું ખોલો" : "Reveal all directly"}
            >
              <span>{lang === "gu" ? "✨ આપોઆપ ખોલો (Reveal All) ✨" : "✨ Reveal All Directly ✨"}</span>
            </button>
          </div>
        ) : (
          <div className="sc-revealed-bar">
            <button
              type="button"
              className="btn-sc-reset"
              onClick={handleReset}
              title={lang === "gu" ? "ફરીથી સ્ક્રેચ કરો" : "Scratch again"}
            >
              <span>↻ {lang === "gu" ? "ફરીથી સ્ક્રેચ કરો (Scratch Again)" : "Scratch Again"}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

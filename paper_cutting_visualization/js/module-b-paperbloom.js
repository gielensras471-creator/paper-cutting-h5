/**
 * module-b-paperbloom.js
 * 模块B 效果一：“纸上生花”动态窗花
 * 技术：HTML5 Canvas
 *
 * 修复版说明：
 * 这一版不再依赖 destination-out 真擦除，因为部分浏览器/图层组合下可能导致主体不可见。
 * 改为：先绘制红色剪纸主体，再用宣纸色绘制“镂空孔洞”，视觉上仍是剪纸留白，更稳定。
 */

(function () {
  const COLOR = {
    paper: "#fff9ef",
    paper2: "#f4e6d8",
    redDark: "#8c1f28",
    redMain: "#b83232",
    redLight: "#d66a5a",
    redDeep: "#67141c",
    gold: "#c9a14a",
    ink: "#4d4038"
  };

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function setupBloom(canvas, options = {}) {
    if (!canvas) return null;

    const ctx = canvas.getContext("2d");
    const state = {
      folds: options.folds || 8,
      grow: 0,
      rotation: 0,
      mouseX: 0,
      mouseY: 0,
      hover: 0,
      mode: options.mode || "preview",
      last: performance.now(),
      running: true
    };

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const width = Math.max(320, rect.width);
      const height = Math.max(320, rect.height);
      const dpr = clamp(window.devicePixelRatio || 1, 1, 2);

      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onMove(e) {
      const rect = canvas.getBoundingClientRect();
      state.mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      state.mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      state.hover = 1;
    }

    function onLeave() {
      state.mouseX = 0;
      state.mouseY = 0;
      state.hover = 0;
    }

    function reset(folds) {
      state.folds = folds || state.folds;
      state.grow = 0;
      state.rotation += 0.45;
      state.hover = 1;
    }

    function drawPaperBackground(w, h, t) {
      const g = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, Math.max(w, h) * 0.72);
      g.addColorStop(0, "#fffdf9");
      g.addColorStop(0.55, COLOR.paper);
      g.addColorStop(1, COLOR.paper2);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.globalAlpha = 0.12;
      ctx.strokeStyle = "#b83232";
      ctx.lineWidth = 1;
      for (let i = 0; i < 36; i++) {
        const y = (i * 28 + Math.sin(t * 0.0004 + i) * 6) % h;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(w * 0.28, y - 8, w * 0.68, y + 10, w, y - 4);
        ctx.stroke();
      }
      ctx.restore();
    }

    function petalPath(ctx, innerR, outerR, width) {
      ctx.beginPath();
      ctx.moveTo(innerR, 0);
      ctx.bezierCurveTo(innerR + width, -width * 0.95, outerR - width * 0.42, -width * 0.68, outerR, 0);
      ctx.bezierCurveTo(outerR - width * 0.42, width * 0.68, innerR + width, width * 0.95, innerR, 0);
      ctx.closePath();
    }

    function drawPetal(innerR, outerR, width, angle, fillStyle) {
      ctx.save();
      ctx.rotate(angle);
      ctx.fillStyle = fillStyle;
      petalPath(ctx, innerR, outerR, width);
      ctx.fill();
      ctx.restore();
    }

    function drawLeaf(r, len, width, angle, fillStyle) {
      ctx.save();
      ctx.rotate(angle);
      ctx.translate(r, 0);
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(len * 0.32, -width, len * 0.76, -width * 0.78, len, 0);
      ctx.bezierCurveTo(len * 0.76, width * 0.78, len * 0.32, width, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawFish(r, s, angle, fillStyle) {
      ctx.save();
      ctx.rotate(angle);
      ctx.translate(r, 0);
      ctx.scale(s, s);
      ctx.fillStyle = fillStyle;

      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.bezierCurveTo(-6, -14, 18, -13, 34, 0);
      ctx.bezierCurveTo(18, 13, -6, 14, -22, 0);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.lineTo(-42, -14);
      ctx.lineTo(-36, 0);
      ctx.lineTo(-42, 14);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = COLOR.paper;
      ctx.beginPath();
      ctx.arc(22, -3, 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawButterfly(r, s, angle, fillStyle) {
      ctx.save();
      ctx.rotate(angle);
      ctx.translate(r, 0);
      ctx.scale(s, s);
      ctx.fillStyle = fillStyle;

      ctx.beginPath();
      ctx.ellipse(-12, -10, 13, 19, -0.5, 0, Math.PI * 2);
      ctx.ellipse(12, -10, 13, 19, 0.5, 0, Math.PI * 2);
      ctx.ellipse(-9, 12, 10, 14, 0.55, 0, Math.PI * 2);
      ctx.ellipse(9, 12, 10, 14, -0.55, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = COLOR.redDeep;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(-2.5, -22, 5, 42, 3) : ctx.rect(-2.5, -22, 5, 42);
      ctx.fill();

      ctx.restore();
    }

    function drawHoleCircle(x, y, rx, ry, rot = 0) {
      ctx.save();
      ctx.fillStyle = COLOR.paper;
      ctx.shadowColor = "rgba(103,20,28,0.18)";
      ctx.shadowBlur = 5;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawHolePetal(innerR, outerR, width, angle) {
      ctx.save();
      ctx.rotate(angle);
      ctx.fillStyle = COLOR.paper;
      ctx.shadowColor = "rgba(103,20,28,0.14)";
      ctx.shadowBlur = 4;
      petalPath(ctx, innerR, outerR, width);
      ctx.fill();
      ctx.restore();
    }

    function drawFuHole(radius) {
      ctx.save();
      ctx.fillStyle = COLOR.paper;
      ctx.shadowColor = "rgba(103,20,28,0.16)";
      ctx.shadowBlur = 5;
      ctx.font = `900 ${radius * 0.28}px "SimSun", "STSong", "Microsoft YaHei", serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("福", 0, radius * 0.02);
      ctx.restore();
    }

    function drawBloom(w, h, t) {
      ctx.clearRect(0, 0, w, h);
      drawPaperBackground(w, h, t);

      const cx = w / 2;
      const cy = h / 2;
      const minSide = Math.min(w, h);
      const baseR = minSide * (state.mode === "hero" ? 0.42 : 0.38);

      const ease = 1 - Math.pow(1 - state.grow, 3);
      const breathe = 1 + Math.sin(t * 0.002) * 0.025;
      const hoverScale = 1 + state.hover * 0.065;
      const radius = baseR * ease * breathe * hoverScale;
      const folds = state.folds;

      if (radius < 4) return;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(state.rotation + state.mouseX * 0.16);

      // 阴影
      ctx.save();
      ctx.globalAlpha = 0.18;
      ctx.fillStyle = "rgba(80, 20, 18, 0.45)";
      ctx.beginPath();
      ctx.arc(9, 12, radius * 1.02, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 主红纸圆窗花
      const redG = ctx.createRadialGradient(0, 0, radius * 0.1, 0, 0, radius);
      redG.addColorStop(0, COLOR.redLight);
      redG.addColorStop(0.45, COLOR.redMain);
      redG.addColorStop(1, COLOR.redDark);
      ctx.fillStyle = redG;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();

      // 外圆边
      ctx.strokeStyle = COLOR.redDeep;
      ctx.lineWidth = Math.max(4, radius * 0.018);
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.95, 0, Math.PI * 2);
      ctx.stroke();

      // 菱形边框
      ctx.save();
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = COLOR.redDeep;
      ctx.lineWidth = Math.max(3, radius * 0.014);
      ctx.strokeRect(-radius * 0.66, -radius * 0.66, radius * 1.32, radius * 1.32);
      ctx.restore();

      // 红色纹样加强
      for (let i = 0; i < folds; i++) {
        const a = (Math.PI * 2 / folds) * i;
        drawPetal(radius * 0.08, radius * 0.37, radius * 0.13, a, COLOR.redDeep);
        drawLeaf(radius * 0.42, radius * 0.22, radius * 0.07, a + Math.PI / folds * 0.48, COLOR.redDeep);
        drawLeaf(radius * 0.42, radius * 0.22, radius * 0.07, a - Math.PI / folds * 0.48, COLOR.redDeep);

        if (i % 2 === 0) {
          drawFish(radius * 0.63, radius / 430, a, COLOR.redDeep);
        } else {
          drawButterfly(radius * 0.63, radius / 520, a, COLOR.redDeep);
        }
      }

      // 金色细线
      ctx.save();
      ctx.globalAlpha = 0.38;
      ctx.strokeStyle = COLOR.gold;
      ctx.lineWidth = Math.max(1, radius * 0.006);
      [0.24, 0.48, 0.74].forEach((k) => {
        ctx.beginPath();
        ctx.arc(0, 0, radius * k, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      // 用宣纸色模拟镂空孔洞
      drawFuHole(radius);

      for (let i = 0; i < folds; i++) {
        const a = (Math.PI * 2 / folds) * i;
        ctx.save();
        ctx.rotate(a);

        drawHoleCircle(radius * 0.33, 0, radius * 0.045, radius * 0.11, 0);
        drawHoleCircle(radius * 0.53, radius * 0.10, radius * 0.026, radius * 0.026, 0);
        drawHoleCircle(radius * 0.53, -radius * 0.10, radius * 0.026, radius * 0.026, 0);
        drawHolePetal(radius * 0.68, radius * 0.83, radius * 0.07, 0);

        ctx.restore();
      }

      // 锯齿镂空
      const teeth = folds * 4;
      ctx.fillStyle = COLOR.paper;
      for (let i = 0; i < teeth; i++) {
        const a = (Math.PI * 2 / teeth) * i;
        ctx.save();
        ctx.rotate(a);
        ctx.beginPath();
        ctx.moveTo(radius * 0.86, -radius * 0.018);
        ctx.lineTo(radius * 0.965, 0);
        ctx.lineTo(radius * 0.86, radius * 0.018);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();

      // 红纸碎屑
      ctx.save();
      ctx.globalAlpha = 0.14 * ease;
      ctx.fillStyle = COLOR.redDark;
      const scraps = state.mode === "hero" ? 28 : 12;
      for (let i = 0; i < scraps; i++) {
        const x = (Math.sin(i * 12.989 + t * 0.0003) * 0.5 + 0.5) * w;
        const y = (Math.cos(i * 78.233 + t * 0.00025) * 0.5 + 0.5) * h;
        const s = 4 + (i % 4) * 2;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(t * 0.0005 + i);
        ctx.fillRect(-s / 2, -s / 2, s, s);
        ctx.restore();
      }
      ctx.restore();
    }

    function tick(now) {
      const dt = Math.min(48, now - state.last);
      state.last = now;

      state.grow += (1 - state.grow) * Math.min(1, dt * 0.0022);
      state.rotation += 0.00032 * dt + state.mouseX * 0.0002 * dt;
      state.hover += (0 - state.hover) * 0.01;

      const rect = canvas.getBoundingClientRect();
      drawBloom(rect.width, rect.height, now);

      if (state.running) requestAnimationFrame(tick);
    }

    const eventTarget = canvas.parentElement || canvas;
    window.addEventListener("resize", resize);
    eventTarget.addEventListener("pointermove", onMove);
    eventTarget.addEventListener("pointerleave", onLeave);

    resize();
    requestAnimationFrame(tick);

    return {
      setFolds(folds) {
        reset(folds);
      },
      destroy() {
        state.running = false;
        window.removeEventListener("resize", resize);
        eventTarget.removeEventListener("pointermove", onMove);
        eventTarget.removeEventListener("pointerleave", onLeave);
      }
    };
  }

  const heroBloom = setupBloom(document.getElementById("paperBloomCanvas"), {
    folds: 8,
    mode: "hero"
  });

  const previewBloom = setupBloom(document.getElementById("paperBloomPreviewCanvas"), {
    folds: 8,
    mode: "preview"
  });

  document.querySelectorAll("[data-bloom-folds]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const folds = Number(btn.dataset.bloomFolds);
      document.querySelectorAll("[data-bloom-folds]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      if (heroBloom) heroBloom.setFolds(folds);
      if (previewBloom) previewBloom.setFolds(folds);
    });
  });
})();

/**
 * module-b-generator.js
 * 模块B 效果二：“生成我的一张剪纸”
 * 技术：HTML5 Canvas
 *
 * 交互：
 * - 地域风格：北方粗犷、南方细腻、彩色蔚县、民族图腾
 * - 对称数量：4、6、8、12 折
 * - 纹样元素：花、鸟、鱼、蝶、生肖、福字
 * - 纹样密度：简洁、中等、繁复
 * - 色彩方案：单色红纸、红金、彩色点染
 */

(function () {
  const canvas = document.getElementById("paperCutGeneratorCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  const controls = {
    style: document.getElementById("generatorStyle"),
    folds: document.getElementById("generatorFolds"),
    density: document.getElementById("generatorDensity"),
    palette: document.getElementById("generatorPalette"),
    motifs: Array.from(document.querySelectorAll("[name='generatorMotif']")),
    generateBtn: document.getElementById("generatePaperCutBtn"),
    downloadBtn: document.getElementById("downloadPaperCutBtn"),
    caption: document.getElementById("generatorCaption")
  };

  let seed = Date.now() % 1000000;
  let mouse = { x: 0, y: 0, active: 0 };
  let animationStart = performance.now();

  const styleMap = {
    north: {
      label: "北方粗犷",
      lineScale: 1.25,
      motifScale: 1.08,
      cutScale: 0.95,
      meaning: "构图饱满、线条厚重，强调节庆窗花和民俗生活气息。"
    },
    south: {
      label: "南方细腻",
      lineScale: 0.72,
      motifScale: 0.86,
      cutScale: 1.18,
      meaning: "线条细密、镂空精巧，强调雅致构图和装饰性。"
    },
    yuxian: {
      label: "彩色蔚县",
      lineScale: 0.9,
      motifScale: 1.0,
      cutScale: 1.0,
      meaning: "以点染和套色制造强烈色彩对比，具有年画感。"
    },
    ethnic: {
      label: "民族图腾",
      lineScale: 1.05,
      motifScale: 1.0,
      cutScale: 1.0,
      meaning: "突出图腾、神话、鸟兽和仪式性符号。"
    }
  };

  const paletteMap = {
    red: {
      label: "单色红纸",
      colors: ["#8c1f28", "#b83232", "#d66a5a"],
      accents: ["#8c1f28"]
    },
    redgold: {
      label: "红金",
      colors: ["#8c1f28", "#b83232", "#d66a5a"],
      accents: ["#c9a14a", "#f0d58c"]
    },
    color: {
      label: "彩色点染",
      colors: ["#8c1f28", "#b83232", "#d66a5a"],
      accents: ["#f0c04a", "#2f8a5f", "#2f6fa3", "#d96c8c", "#f28c28"]
    }
  };

  const densityMap = {
    simple: { label: "简洁", layers: 2, smallCuts: 1, outerMarks: 1 },
    medium: { label: "中等", layers: 3, smallCuts: 2, outerMarks: 2 },
    complex: { label: "繁复", layers: 4, smallCuts: 4, outerMarks: 4 }
  };

  function seededRandom() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }

  function choose(list) {
    return list[Math.floor(seededRandom() * list.length)];
  }

  function getSettings() {
    const motifs = controls.motifs
      .filter((item) => item.checked)
      .map((item) => item.value);

    return {
      style: controls.style.value,
      folds: Number(controls.folds.value),
      density: controls.density.value,
      palette: controls.palette.value,
      motifs: motifs.length ? motifs : ["flower", "fu"]
    };
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const width = Math.max(360, rect.width);
    const height = Math.max(420, rect.height);
    const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function drawPaperBackground(w, h) {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.72);
    g.addColorStop(0, "#fffdf9");
    g.addColorStop(0.55, "#fff9ef");
    g.addColorStop(1, "#f2e1d1");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.globalAlpha = 0.12;
    ctx.strokeStyle = "#b83232";
    ctx.lineWidth = 1;
    for (let i = 0; i < 42; i++) {
      const y = i * 22 + Math.sin(i * 2.1) * 6;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.25, y - 7, w * 0.70, y + 9, w, y - 3);
      ctx.stroke();
    }
    ctx.restore();
  }

  function petalPath(ctx, innerR, outerR, width) {
    ctx.beginPath();
    ctx.moveTo(innerR, 0);
    ctx.bezierCurveTo(innerR + width, -width * 0.95, outerR - width * 0.35, -width * 0.68, outerR, 0);
    ctx.bezierCurveTo(outerR - width * 0.35, width * 0.68, innerR + width, width * 0.95, innerR, 0);
    ctx.closePath();
  }

  function drawFlower(r, scale, color, paperColor) {
    ctx.save();
    ctx.fillStyle = color;
    const petals = 5;
    for (let i = 0; i < petals; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 / petals) * i);
      petalPath(ctx, r * 0.02, r * 0.16 * scale, r * 0.07 * scale);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = paperColor;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.035 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawFish(r, scale, color, paperColor) {
    ctx.save();
    ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-24, 0);
    ctx.bezierCurveTo(-8, -14, 20, -14, 38, 0);
    ctx.bezierCurveTo(20, 14, -8, 14, -24, 0);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-24, 0);
    ctx.lineTo(-46, -16);
    ctx.lineTo(-39, 0);
    ctx.lineTo(-46, 16);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = paperColor;
    ctx.beginPath();
    ctx.arc(24, -4, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = paperColor;
    ctx.lineWidth = 2;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.arc(5 + i * 7, 0, 8, -0.65, 0.65);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawButterfly(r, scale, color, paperColor) {
    ctx.save();
    ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(-12, -9, 13, 19, -0.52, 0, Math.PI * 2);
    ctx.ellipse(12, -9, 13, 19, 0.52, 0, Math.PI * 2);
    ctx.ellipse(-9, 12, 10, 14, 0.55, 0, Math.PI * 2);
    ctx.ellipse(9, 12, 10, 14, -0.55, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = paperColor;
    ctx.beginPath();
    ctx.ellipse(-10, -10, 4, 7, -0.4, 0, Math.PI * 2);
    ctx.ellipse(10, -10, 4, 7, 0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = color;
    if (ctx.roundRect) {
      ctx.beginPath();
      ctx.roundRect(-2.3, -22, 4.6, 42, 3);
      ctx.fill();
    } else {
      ctx.fillRect(-2.3, -22, 4.6, 42);
    }
    ctx.restore();
  }

  function drawBird(r, scale, color, paperColor) {
    ctx.save();
    ctx.scale(scale, scale);
    ctx.fillStyle = color;

    ctx.beginPath();
    ctx.moveTo(-32, 4);
    ctx.bezierCurveTo(-10, -22, 18, -14, 34, 2);
    ctx.bezierCurveTo(12, 2, -4, 10, -32, 4);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(6, -4);
    ctx.bezierCurveTo(-4, -32, 22, -32, 30, -10);
    ctx.bezierCurveTo(18, -15, 12, -8, 6, -4);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-28, 2);
    ctx.lineTo(-48, -9);
    ctx.lineTo(-42, 4);
    ctx.lineTo(-50, 14);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = paperColor;
    ctx.beginPath();
    ctx.arc(24, -3, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawZodiac(r, scale, color, paperColor) {
    ctx.save();
    ctx.scale(scale, scale);
    ctx.fillStyle = color;

    // 生肖用兔形符号化处理
    ctx.beginPath();
    ctx.ellipse(0, 8, 24, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(12, -12, 13, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(5, -30, 6, 22, -0.22, 0, Math.PI * 2);
    ctx.ellipse(20, -30, 6, 22, 0.22, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = paperColor;
    ctx.beginPath();
    ctx.arc(16, -14, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawFu(r, scale, color, paperColor) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = `900 ${42 * scale}px "SimSun", "STSong", "Microsoft YaHei", serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("福", 0, 0);

    ctx.fillStyle = paperColor;
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.arc(0, 0, 5 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawMotif(motif, r, scale, color, paperColor) {
    if (motif === "flower") drawFlower(r, scale, color, paperColor);
    if (motif === "fish") drawFish(r, scale, color, paperColor);
    if (motif === "butterfly") drawButterfly(r, scale, color, paperColor);
    if (motif === "bird") drawBird(r, scale, color, paperColor);
    if (motif === "zodiac") drawZodiac(r, scale, color, paperColor);
    if (motif === "fu") drawFu(r, scale, color, paperColor);
  }

  function drawHole(x, y, rx, ry, rotation, paperColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation || 0);
    ctx.fillStyle = paperColor;
    ctx.shadowColor = "rgba(103,20,28,0.12)";
    ctx.shadowBlur = 4;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCutLace(radius, folds, densityConfig, paperColor, styleConfig) {
    const smallCuts = densityConfig.smallCuts;
    for (let layer = 0; layer < smallCuts; layer++) {
      const rr = radius * (0.32 + layer * 0.15);
      for (let i = 0; i < folds; i++) {
        const a = (Math.PI * 2 / folds) * i;
        ctx.save();
        ctx.rotate(a);
        drawHole(rr, radius * 0.06, radius * 0.025 * styleConfig.cutScale, radius * 0.055 * styleConfig.cutScale, 0.25, paperColor);
        drawHole(rr, -radius * 0.06, radius * 0.025 * styleConfig.cutScale, radius * 0.055 * styleConfig.cutScale, -0.25, paperColor);
        ctx.restore();
      }
    }
  }

  function drawOuterMarks(radius, folds, densityConfig, paperColor) {
    const total = folds * (densityConfig.outerMarks + 2);
    ctx.fillStyle = paperColor;
    for (let i = 0; i < total; i++) {
      const a = (Math.PI * 2 / total) * i;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(radius * 0.88, -radius * 0.017);
      ctx.lineTo(radius * 0.98, 0);
      ctx.lineTo(radius * 0.88, radius * 0.017);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  function drawColorDye(radius, folds, paletteConfig) {
    if (!paletteConfig.accents.length) return;

    for (let i = 0; i < folds * 2; i++) {
      const a = (Math.PI * 2 / (folds * 2)) * i;
      const color = paletteConfig.accents[i % paletteConfig.accents.length];

      ctx.save();
      ctx.rotate(a);
      ctx.globalAlpha = 0.75;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(radius * 0.56, 0, radius * 0.045, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(radius * 0.76, 0, radius * 0.026, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawEthnicTriangles(radius, folds, color, paperColor) {
    for (let i = 0; i < folds; i++) {
      const a = (Math.PI * 2 / folds) * i;
      ctx.save();
      ctx.rotate(a);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(radius * 0.42, -radius * 0.04);
      ctx.lineTo(radius * 0.56, 0);
      ctx.lineTo(radius * 0.42, radius * 0.04);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = paperColor;
      ctx.beginPath();
      ctx.arc(radius * 0.48, 0, radius * 0.016, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function draw() {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const settings = getSettings();
    const styleConfig = styleMap[settings.style];
    const paletteConfig = paletteMap[settings.palette];
    const densityConfig = densityMap[settings.density];

    // Reset deterministic random for same seed
    const currentSeed = seed;
    let localSeed = currentSeed;
    seed = currentSeed;

    ctx.clearRect(0, 0, w, h);
    drawPaperBackground(w, h);

    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) * 0.38;
    const paperColor = "#fff9ef";

    const progress = Math.min(1, (performance.now() - animationStart) / 850);
    const ease = 1 - Math.pow(1 - progress, 3);
    const breathe = 1 + Math.sin(performance.now() * 0.002) * 0.012;
    const hoverScale = 1 + mouse.active * 0.04;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(mouse.x * 0.09 + Math.sin(performance.now() * 0.00045) * 0.06);
    ctx.scale(ease * breathe * hoverScale, ease * breathe * hoverScale);

    // Drop shadow
    ctx.save();
    ctx.globalAlpha = 0.17;
    ctx.fillStyle = "rgba(70,20,20,0.36)";
    ctx.beginPath();
    ctx.arc(10, 14, radius * 1.03, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Red paper base
    const g = ctx.createRadialGradient(0, 0, radius * 0.1, 0, 0, radius);
    g.addColorStop(0, paletteConfig.colors[2] || "#d66a5a");
    g.addColorStop(0.48, paletteConfig.colors[1] || "#b83232");
    g.addColorStop(1, paletteConfig.colors[0] || "#8c1f28");

    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    // Border
    ctx.strokeStyle = "#67141c";
    ctx.lineWidth = Math.max(4, radius * 0.018 * styleConfig.lineScale);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.96, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = "#67141c";
    ctx.lineWidth = Math.max(3, radius * 0.012 * styleConfig.lineScale);
    ctx.strokeRect(-radius * 0.66, -radius * 0.66, radius * 1.32, radius * 1.32);
    ctx.restore();

    // Central motif
    const mainMotif = settings.motifs.includes("fu") ? "fu" : settings.motifs[0];
    drawMotif(mainMotif, radius, radius / 170 * styleConfig.motifScale, "#67141c", paperColor);

    // Symmetric motifs
    for (let layer = 0; layer < densityConfig.layers; layer++) {
      const layerR = radius * (0.28 + layer * 0.16);
      for (let i = 0; i < settings.folds; i++) {
        const a = (Math.PI * 2 / settings.folds) * i + layer * 0.08;
        const motif = settings.motifs[(i + layer) % settings.motifs.length];

        ctx.save();
        ctx.rotate(a);
        ctx.translate(layerR, 0);

        const motifScale = (radius / 360) * (0.72 + layer * 0.12) * styleConfig.motifScale;
        const motifColor = layer % 2 === 0 ? "#67141c" : "#8c1f28";
        drawMotif(motif, radius, motifScale, motifColor, paperColor);

        ctx.restore();
      }
    }

    // Style-specific marks
    if (settings.style === "yuxian" || settings.palette === "color") {
      drawColorDye(radius, settings.folds, paletteConfig);
    }

    if (settings.style === "ethnic") {
      drawEthnicTriangles(radius, settings.folds, "#67141c", paperColor);
    }

    // Gold highlights
    if (settings.palette === "redgold") {
      ctx.save();
      ctx.globalAlpha = 0.45;
      ctx.strokeStyle = "#c9a14a";
      ctx.lineWidth = 2;
      [0.22, 0.47, 0.73].forEach((k) => {
        ctx.beginPath();
        ctx.arc(0, 0, radius * k, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();
    }

    // Cutouts
    ctx.save();
    ctx.fillStyle = paperColor;
    drawHole(0, 0, radius * 0.06, radius * 0.06, 0, paperColor);

    for (let i = 0; i < settings.folds; i++) {
      const a = (Math.PI * 2 / settings.folds) * i;
      ctx.save();
      ctx.rotate(a);

      drawHole(radius * 0.18, 0, radius * 0.024 * styleConfig.cutScale, radius * 0.07 * styleConfig.cutScale, 0, paperColor);
      drawHole(radius * 0.41, 0, radius * 0.035 * styleConfig.cutScale, radius * 0.095 * styleConfig.cutScale, 0, paperColor);
      drawHole(radius * 0.64, radius * 0.085, radius * 0.025 * styleConfig.cutScale, radius * 0.025 * styleConfig.cutScale, 0, paperColor);
      drawHole(radius * 0.64, -radius * 0.085, radius * 0.025 * styleConfig.cutScale, radius * 0.025 * styleConfig.cutScale, 0, paperColor);

      ctx.restore();
    }

    drawCutLace(radius, settings.folds, densityConfig, paperColor, styleConfig);
    drawOuterMarks(radius, settings.folds, densityConfig, paperColor);
    ctx.restore();

    ctx.restore();

    // Restore deterministic seed
    seed = localSeed;

    updateCaption(settings, styleConfig, densityConfig, paletteConfig);
  }

  function updateCaption(settings, styleConfig, densityConfig, paletteConfig) {
    const motifText = settings.motifs.map((m) => {
      return {
        flower: "花",
        bird: "鸟",
        fish: "鱼",
        butterfly: "蝶",
        zodiac: "生肖",
        fu: "福字"
      }[m] || m;
    }).join("、");

    controls.caption.innerHTML =
      `<strong>${styleConfig.label}</strong> + <strong>${settings.folds} 折对称</strong> + ` +
      `<strong>${motifText}</strong> + <strong>${densityConfig.label}密度</strong> + ` +
      `<strong>${paletteConfig.label}</strong><br/>` +
      `${styleConfig.meaning}`;
  }

  function animate() {
    draw();
    mouse.active += (0 - mouse.active) * 0.025;
    requestAnimationFrame(animate);
  }

  function regenerate() {
    seed = Math.floor(Math.random() * 999999);
    animationStart = performance.now();
    draw();
  }

  function downloadImage() {
    const link = document.createElement("a");
    link.download = "我的数字剪纸.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  canvas.parentElement.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    mouse.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouse.active = 1;
  });

  canvas.parentElement.addEventListener("pointerleave", () => {
    mouse.x = 0;
    mouse.y = 0;
    mouse.active = 0;
  });

  [controls.style, controls.folds, controls.density, controls.palette].forEach((el) => {
    el.addEventListener("change", regenerate);
  });

  controls.motifs.forEach((item) => {
    item.addEventListener("change", regenerate);
  });

  controls.generateBtn.addEventListener("click", regenerate);
  controls.downloadBtn.addEventListener("click", downloadImage);

  window.addEventListener("resize", resize);

  resize();
  regenerate();
  animate();
})();

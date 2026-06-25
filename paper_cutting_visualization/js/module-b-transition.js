/**
 * module-b-transition.js
 * 模块B 效果四：“从纹样到数据”滚动叙事转场
 * 技术：CSS sticky + JavaScript scroll event + Canvas 粒子过渡 + ECharts 中国地图 + ECharts 小图动画
 *
 * v3 优化：
 * 第二阶段不再手绘地图轮廓，而是直接使用 ECharts 中国地图作为底图；
 * Canvas 粒子根据剪纸国家级项目较集中的省份经纬度疏密分布。
 */

(function () {
  console.log("module-b-transition real map version loaded");

  const section = document.getElementById("moduleb-transition");
  const canvas = document.getElementById("motifToDataCanvas");
  const chartEl = document.getElementById("transitionMiniChart");
  const mapEl = document.getElementById("transitionMapChart");

  if (!section || !canvas) return;

  const ctx = canvas.getContext("2d");
  const PARTICLE_COUNT = 520;
  const particles = [];
  const colors = ["#8c1f28", "#b83232", "#d66a5a", "#67141c"];
  const gold = "#c9a14a";

  let w = 800;
  let h = 520;
  let progress = 0;
  let miniChart = null;
  let mapChart = null;
  let lastStage = -1;

  const stageText = [
    {
      name: "01 纹样生成",
      desc: "红色碎片围绕中心排列，形成具有对称感的剪纸窗花，代表感性艺术语言。"
    },
    {
      name: "02 地域分布",
      desc: "窗花碎片逐渐散开，在真实中国地图底图上按剪纸文化重点地域疏密分布，象征从纹样进入地域数据。"
    },
    {
      name: "03 数据成形",
      desc: "碎片排列成同一坐标系下的柱状图与累计折线，让模块 B 的视觉语言自然进入模块 A 的数据分析。"
    }
  ];

  const heritageClusters = [
    { name: "辽宁", lon: 123.4, lat: 41.8, value: 5, spread: 28 },
    { name: "山东", lon: 117.0, lat: 36.7, value: 4, spread: 26 },
    { name: "山西", lon: 112.5, lat: 37.8, value: 4, spread: 26 },
    { name: "江苏", lon: 118.8, lat: 32.0, value: 4, spread: 25 },
    { name: "福建", lon: 119.3, lat: 26.1, value: 4, spread: 25 },
    { name: "广东", lon: 113.3, lat: 23.1, value: 3, spread: 24 },
    { name: "河南", lon: 113.6, lat: 34.8, value: 3, spread: 24 },
    { name: "浙江", lon: 120.2, lat: 30.3, value: 3, spread: 24 },
    { name: "湖北", lon: 114.3, lat: 30.6, value: 3, spread: 24 },
    { name: "甘肃", lon: 103.8, lat: 36.1, value: 3, spread: 26 },
    { name: "陕西", lon: 108.9, lat: 34.3, value: 3, spread: 25 },
    { name: "内蒙古", lon: 111.7, lat: 40.8, value: 2, spread: 24 },
    { name: "江西", lon: 115.9, lat: 28.7, value: 2, spread: 22 },
    { name: "河北", lon: 114.5, lat: 38.0, value: 2, spread: 22 },
    { name: "湖南", lon: 112.9, lat: 28.2, value: 2, spread: 22 },
    { name: "贵州", lon: 106.7, lat: 26.6, value: 2, spread: 22 },
    { name: "黑龙江", lon: 126.6, lat: 45.8, value: 2, spread: 25 },
    { name: "上海", lon: 121.5, lat: 31.2, value: 1, spread: 18 },
    { name: "云南", lon: 102.7, lat: 25.0, value: 1, spread: 20 },
    { name: "吉林", lon: 125.3, lat: 43.9, value: 1, spread: 20 },
    { name: "宁夏", lon: 106.3, lat: 38.5, value: 1, spread: 18 },
    { name: "安徽", lon: 117.3, lat: 31.8, value: 1, spread: 18 }
  ];

  function easeInOut(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function pseudoRandom(i, salt) {
    const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
    return x - Math.floor(x);
  }

  function getMapStageAlpha() {
    if (progress < 0.25 || progress > 0.72) return 0;
    return Math.sin(clamp((progress - 0.25) / 0.47, 0, 1) * Math.PI);
  }

  function initTransitionMap() {
    if (!mapEl || typeof echarts === "undefined") return;
    try {
      mapChart = echarts.init(mapEl);
      const provinceData = [
        { name: "辽宁", value: 5 }, { name: "山东", value: 4 }, { name: "山西", value: 4 },
        { name: "江苏", value: 4 }, { name: "福建", value: 4 }, { name: "广东", value: 3 },
        { name: "河南", value: 3 }, { name: "浙江", value: 3 }, { name: "湖北", value: 3 },
        { name: "甘肃", value: 3 }, { name: "陕西", value: 3 }, { name: "内蒙古", value: 2 },
        { name: "江西", value: 2 }, { name: "河北", value: 2 }, { name: "湖南", value: 2 },
        { name: "贵州", value: 2 }, { name: "黑龙江", value: 2 }, { name: "上海", value: 1 },
        { name: "云南", value: 1 }, { name: "吉林", value: 1 }, { name: "宁夏", value: 1 },
        { name: "安徽", value: 1 }
      ];

      mapChart.setOption({
        backgroundColor: "transparent",
        tooltip: { show: false },
        visualMap: {
          show: false,
          min: 0,
          max: 5,
          inRange: {
            color: ["rgba(140,31,40,0.05)", "rgba(184,50,50,0.18)", "rgba(140,31,40,0.32)"]
          }
        },
        geo: {
          map: "china",
          roam: false,
          zoom: 1.18,
          top: 34,
          bottom: 20,
          left: 28,
          right: 28,
          itemStyle: {
            areaColor: "rgba(140,31,40,0.055)",
            borderColor: "rgba(140,31,40,0.25)",
            borderWidth: 1.2
          },
          emphasis: { disabled: true },
          label: { show: false }
        },
        series: [
          {
            name: "剪纸项目地域底图",
            type: "map",
            map: "china",
            geoIndex: 0,
            data: provinceData,
            emphasis: { disabled: true },
            label: { show: false }
          },
          {
            name: "剪纸重点地域",
            type: "scatter",
            coordinateSystem: "geo",
            data: heritageClusters.map((item) => ({
              name: item.name,
              value: [item.lon, item.lat, item.value]
            })),
            symbolSize: function (val) {
              return 7 + val[2] * 2.2;
            },
            itemStyle: {
              color: "#8c1f28",
              opacity: 0.32,
              shadowBlur: 12,
              shadowColor: "rgba(140,31,40,0.36)"
            },
            emphasis: { disabled: true },
            silent: true
          }
        ]
      }, true);
    } catch (err) {
      console.warn("transition map init failed:", err);
      mapChart = null;
    }
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = Math.max(360, rect.width);
    h = Math.max(360, rect.height);
    const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));

    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (mapChart) mapChart.resize();
    if (miniChart) miniChart.resize();

    buildParticles();
    draw();
  }

  function flowerPoint(i) {
    const folds = 8;
    const ring = i % 7;
    const perRingAngle = (Math.PI * 2 / folds) * (i % folds);
    const jitter = (pseudoRandom(i, 1) - 0.5) * 0.18;
    const angle = perRingAngle + Math.floor(i / folds) * 0.08 + jitter;
    const baseR = Math.min(w, h) * (0.08 + ring * 0.048);
    const petalWave = 1 + Math.sin(angle * folds) * 0.18;
    const r = baseR * petalWave + pseudoRandom(i, 2) * 16;
    return {
      x: w * 0.50 + Math.cos(angle) * r,
      y: h * 0.50 + Math.sin(angle) * r,
      size: 3 + pseudoRandom(i, 3) * 4,
      color: colors[i % colors.length]
    };
  }

  function chooseCluster(i) {
    const total = heritageClusters.reduce((sum, c) => sum + c.value, 0);
    let r = pseudoRandom(i, 4) * total;
    for (const cluster of heritageClusters) {
      r -= cluster.value;
      if (r <= 0) return cluster;
    }
    return heritageClusters[0];
  }

  function lonLatFallback(lon, lat) {
    // 兜底投影，仅在 ECharts 地图未初始化时使用
    const lonMin = 73;
    const lonMax = 135;
    const latMin = 18;
    const latMax = 54;
    return {
      x: w * 0.15 + ((lon - lonMin) / (lonMax - lonMin)) * w * 0.70,
      y: h * 0.17 + (1 - (lat - latMin) / (latMax - latMin)) * h * 0.64
    };
  }

  function clusterToPixel(cluster) {
    if (mapChart) {
      try {
        const pixel = mapChart.convertToPixel({ geoIndex: 0 }, [cluster.lon, cluster.lat]);
        if (Array.isArray(pixel) && isFinite(pixel[0]) && isFinite(pixel[1])) {
          return { x: pixel[0], y: pixel[1] };
        }
      } catch (err) {}
    }
    return lonLatFallback(cluster.lon, cluster.lat);
  }

  function mapPoint(i) {
    const cluster = chooseCluster(i);
    const center = clusterToPixel(cluster);
    const angle = pseudoRandom(i, 5) * Math.PI * 2;
    const radius = Math.sqrt(pseudoRandom(i, 6)) * cluster.spread * (0.72 + cluster.value * 0.07);

    return {
      x: center.x + Math.cos(angle) * radius + (pseudoRandom(i, 7) - 0.5) * 6,
      y: center.y + Math.sin(angle) * radius + (pseudoRandom(i, 8) - 0.5) * 6,
      size: 3.2 + pseudoRandom(i, 9) * 5.6,
      color: i % 8 === 0 ? gold : colors[i % colors.length]
    };
  }

  function chartPoint(i) {
    const added = [11, 31, 5, 6, 3];
    const cumulative = [11, 42, 47, 53, 56];

    const chartLeft = w * 0.17;
    const chartRight = w * 0.84;
    const chartBottom = h * 0.74;
    const chartTop = h * 0.25;
    const chartW = chartRight - chartLeft;
    const chartH = chartBottom - chartTop;
    const barW = chartW * 0.055;

    if (i < PARTICLE_COUNT * 0.70) {
      const barIndex = i % added.length;
      const rowId = Math.floor(i / added.length);
      const xCenter = chartLeft + (barIndex / (added.length - 1)) * chartW;
      const barH = chartH * (added[barIndex] / 34);
      const rows = Math.max(8, Math.floor(barH / 8));
      const cols = 5;
      const col = rowId % cols;
      const row = Math.floor(rowId / cols) % rows;

      return {
        x: xCenter - barW / 2 + (col / (cols - 1)) * barW + (pseudoRandom(i, 30) - 0.5) * 3,
        y: chartBottom - (row / Math.max(1, rows - 1)) * barH + (pseudoRandom(i, 31) - 0.5) * 3,
        size: 3.5 + pseudoRandom(i, 32) * 4.8,
        color: colors[i % colors.length]
      };
    }

    const lineIndex = i - Math.floor(PARTICLE_COUNT * 0.70);
    const t = lineIndex / Math.max(1, Math.floor(PARTICLE_COUNT * 0.30) - 1);
    const segmentFloat = t * (cumulative.length - 1);
    const seg = Math.min(cumulative.length - 2, Math.floor(segmentFloat));
    const local = segmentFloat - seg;

    const x1 = chartLeft + (seg / (cumulative.length - 1)) * chartW;
    const x2 = chartLeft + ((seg + 1) / (cumulative.length - 1)) * chartW;
    const y1 = chartBottom - chartH * (cumulative[seg] / 60);
    const y2 = chartBottom - chartH * (cumulative[seg + 1] / 60);

    return {
      x: lerp(x1, x2, local) + (pseudoRandom(i, 33) - 0.5) * 8,
      y: lerp(y1, y2, local) + (pseudoRandom(i, 34) - 0.5) * 8,
      size: 3.8 + pseudoRandom(i, 35) * 4.2,
      color: gold
    };
  }

  function buildParticles() {
    particles.length = 0;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        from: flowerPoint(i),
        mid: mapPoint(i),
        to: chartPoint(i),
        drift: {
          x: (pseudoRandom(i, 10) - 0.5) * 120,
          y: (pseudoRandom(i, 11) - 0.5) * 100
        }
      });
    }
  }

  function getMorphPoint(particle, p) {
    if (p < 0.45) {
      const t = easeInOut(p / 0.45);
      const scatter = Math.sin(t * Math.PI) * 0.82;
      return {
        x: lerp(particle.from.x, particle.mid.x, t) + particle.drift.x * scatter,
        y: lerp(particle.from.y, particle.mid.y, t) + particle.drift.y * scatter,
        size: lerp(particle.from.size, particle.mid.size, t),
        color: t > 0.62 ? particle.mid.color : particle.from.color
      };
    }

    const t = easeInOut((p - 0.45) / 0.55);
    const scatter = Math.sin(t * Math.PI) * 0.45;
    return {
      x: lerp(particle.mid.x, particle.to.x, t) + particle.drift.x * scatter * 0.42,
      y: lerp(particle.mid.y, particle.to.y, t) + particle.drift.y * scatter * 0.42,
      size: lerp(particle.mid.size, particle.to.size, t),
      color: t > 0.56 ? particle.to.color : particle.mid.color
    };
  }

  function drawBackground() {
    const mapAlpha = getMapStageAlpha();

    ctx.save();
    ctx.globalAlpha = 1 - mapAlpha * 0.88;
    const g = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, Math.max(w, h) * 0.72);
    g.addColorStop(0, "#fffdf9");
    g.addColorStop(0.55, "#fff9ef");
    g.addColorStop(1, "#f2e1d1");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.13 * (1 - mapAlpha * 0.65);
    ctx.strokeStyle = "#b83232";
    for (let i = 0; i < 36; i++) {
      const y = i * 24 + Math.sin(i * 1.7) * 7;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.25, y - 7, w * 0.70, y + 9, w, y - 3);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawAlignedChartGuides(alpha) {
    const years = ["2006", "2008", "2011", "2014", "2021"];
    const added = [11, 31, 5, 6, 3];
    const cumulative = [11, 42, 47, 53, 56];

    const chartLeft = w * 0.17;
    const chartRight = w * 0.84;
    const chartBottom = h * 0.74;
    const chartTop = h * 0.25;
    const chartW = chartRight - chartLeft;
    const chartH = chartBottom - chartTop;

    ctx.save();
    ctx.globalAlpha = alpha;

    ctx.strokeStyle = "rgba(140,31,40,0.40)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(chartLeft, chartBottom);
    ctx.lineTo(chartRight, chartBottom);
    ctx.moveTo(chartLeft, chartBottom);
    ctx.lineTo(chartLeft, chartTop);
    ctx.stroke();

    ctx.fillStyle = "rgba(140,31,40,0.10)";
    years.forEach((year, index) => {
      const x = chartLeft + (index / (years.length - 1)) * chartW;
      const barH = chartH * (added[index] / 34);
      ctx.fillRect(x - chartW * 0.028, chartBottom - barH, chartW * 0.056, barH);

      ctx.fillStyle = "#8c1f28";
      ctx.font = "700 14px Microsoft YaHei, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(year, x, chartBottom + 24);
      ctx.fillStyle = "rgba(140,31,40,0.10)";
    });

    ctx.strokeStyle = "#c9a14a";
    ctx.lineWidth = 4;
    ctx.beginPath();
    cumulative.forEach((v, index) => {
      const x = chartLeft + (index / (cumulative.length - 1)) * chartW;
      const y = chartBottom - chartH * (v / 60);
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.fillStyle = "#fff9ef";
    ctx.strokeStyle = "#c9a14a";
    ctx.lineWidth = 3;
    cumulative.forEach((v, index) => {
      const x = chartLeft + (index / (cumulative.length - 1)) * chartW;
      const y = chartBottom - chartH * (v / 60);
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    ctx.fillStyle = "#8c1f28";
    ctx.font = "900 24px Microsoft YaHei, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("批次演进", chartLeft + chartW * 0.72, chartTop - 22);
    ctx.fillText("省份排名", chartLeft + chartW * 0.22, chartBottom + 58);

    ctx.restore();
  }

  function drawGuides() {
    ctx.save();

    if (progress < 0.42) {
      ctx.globalAlpha = 0.25 * (1 - progress / 0.42);
      ctx.strokeStyle = "#8c1f28";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.23, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (progress > 0.28 && progress < 0.72) {
      const a = Math.sin(clamp((progress - 0.28) / 0.44, 0, 1) * Math.PI);
      ctx.globalAlpha = 0.20 * a;
      ctx.fillStyle = "#8c1f28";
      ctx.font = "900 32px Microsoft YaHei, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("地域分布", w * 0.50, h * 0.15);
    }

    if (progress > 0.60) {
      const a = clamp((progress - 0.60) / 0.30, 0, 1);
      drawAlignedChartGuides(0.34 * a);
    }

    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    drawBackground();
    drawGuides();

    particles.forEach((particle, i) => {
      const p = getMorphPoint(particle, progress);
      const pulse = 1 + Math.sin(performance.now() * 0.003 + i) * 0.12;
      ctx.save();
      ctx.globalAlpha = 0.96;
      ctx.fillStyle = p.color;
      ctx.shadowColor = "rgba(80,20,20,0.18)";
      ctx.shadowBlur = 3;
      ctx.translate(p.x, p.y);
      ctx.rotate(performance.now() * 0.0007 + i);
      const s = p.size * pulse * 1.35;
      if (i % 5 === 0) {
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.75, 0, Math.PI * 2);
        ctx.fill();
      } else if (i % 5 === 1) {
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s, 0);
        ctx.lineTo(0, s);
        ctx.lineTo(-s, 0);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(-s / 2, -s / 2, s, s);
      }
      ctx.restore();
    });
  }

  function updateStage() {
    const stageIndex = progress < 0.33 ? 0 : progress < 0.66 ? 1 : 2;
    if (stageIndex === lastStage) return;
    lastStage = stageIndex;

    const stageName = document.getElementById("transitionStageName");
    const stageDesc = document.getElementById("transitionStageDesc");
    if (stageName) stageName.textContent = stageText[stageIndex].name;
    if (stageDesc) stageDesc.textContent = stageText[stageIndex].desc;

    document.querySelectorAll(".transition-step").forEach((item, index) => {
      item.classList.toggle("active", index === stageIndex);
    });

    updateMiniChart(stageIndex);
  }

  function updateProgressUI() {
    const bar = document.getElementById("transitionProgressBar");
    const percent = document.getElementById("transitionProgressPercent");
    if (bar) bar.style.width = Math.round(progress * 100) + "%";
    if (percent) percent.textContent = Math.round(progress * 100) + "%";

    const mapAlpha = getMapStageAlpha();
    if (mapEl) mapEl.style.opacity = String(mapAlpha * 0.92);
  }

  function handleScroll() {
    const rect = section.getBoundingClientRect();
    const max = section.offsetHeight - window.innerHeight;
    progress = clamp(-rect.top / max, 0, 1);
    updateStage();
    updateProgressUI();
    draw();
  }

  function initMiniChart() {
    if (!chartEl || typeof echarts === "undefined") return;
    try {
      miniChart = echarts.init(chartEl);
      updateMiniChart(0);
    } catch (err) {
      console.warn("transition mini chart init failed:", err);
      miniChart = null;
    }
  }

  function updateMiniChart(stageIndex) {
    if (!miniChart) return;

    const options = [
      {
        title: { text: "纹样碎片", left: 16, top: 6, textStyle: { color: "#8c1f28", fontSize: 14 } },
        grid: { left: 42, right: 24, top: 44, bottom: 28 },
        xAxis: { type: "category", data: ["花", "鱼", "蝶", "福"], axisLabel: { color: "#6b5b52" } },
        yAxis: { type: "value", show: false },
        series: [{
          type: "bar",
          data: [8, 8, 8, 8],
          barWidth: 24,
          itemStyle: { color: "#b83232", borderRadius: [8, 8, 0, 0] },
          label: { show: true, position: "top", color: "#8c1f28" }
        }]
      },
      {
        title: { text: "地域分布", left: 16, top: 6, textStyle: { color: "#8c1f28", fontSize: 14 } },
        grid: { left: 42, right: 24, top: 44, bottom: 28 },
        xAxis: { type: "category", data: ["辽宁", "山东", "山西", "江苏", "福建"], axisLabel: { color: "#6b5b52" } },
        yAxis: { type: "value", show: false },
        series: [{
          type: "bar",
          data: [5, 4, 4, 4, 4],
          barWidth: 24,
          itemStyle: { color: "#8c1f28", borderRadius: [8, 8, 0, 0] },
          label: { show: true, position: "top", color: "#8c1f28" }
        }]
      },
      {
        title: { text: "批次演进", left: 16, top: 6, textStyle: { color: "#8c1f28", fontSize: 14 } },
        grid: { left: 42, right: 28, top: 44, bottom: 30 },
        xAxis: { type: "category", data: ["2006", "2008", "2011", "2014", "2021"], axisLabel: { color: "#6b5b52" } },
        yAxis: { type: "value", show: false },
        series: [
          {
            type: "bar",
            data: [11, 31, 5, 6, 3],
            barWidth: 18,
            itemStyle: { color: "#b83232", borderRadius: [6, 6, 0, 0] }
          },
          {
            type: "line",
            data: [11, 42, 47, 53, 56],
            smooth: true,
            symbolSize: 8,
            lineStyle: { color: "#c9a14a", width: 3 },
            itemStyle: { color: "#c9a14a" }
          }
        ]
      }
    ];

    try {
      miniChart.setOption(options[stageIndex], true);
    } catch (err) {
      console.warn("transition mini chart update failed:", err);
    }
  }

  function animate() {
    draw();
    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("scroll", handleScroll, { passive: true });

  initTransitionMap();
  resize();
  initMiniChart();
  handleScroll();
  animate();
})();

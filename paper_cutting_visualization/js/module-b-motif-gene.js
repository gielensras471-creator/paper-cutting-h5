/**
 * module-b-motif-gene.js
 * 模块B 效果三：“纹样基因图谱”
 * 技术：SVG + DOM 交互
 *
 * 目的：
 * 将剪纸纹样拆解成基础几何元素，说明本作品不是直接堆照片，
 * 而是用椭圆、贝塞尔曲线、弧线、三角阵列、文字剪影等方式进行图形重构。
 */

(function () {
  const motifData = [
    {
      id: "petal",
      name: "花瓣",
      subtitle: "Petal Gene",
      geometry: "椭圆 + 贝塞尔曲线",
      meaning: "花开富贵、生命繁盛、春日更新。",
      structure: "中心放射 + 花瓣重复 + 圆心留白。",
      style: "窗花 / 喜花 / 春节装饰",
      suitable: "南方细腻型、北方民俗型",
      svg: "petal",
      details: [
        ["基础形", "用椭圆和贝塞尔曲线构成单个花瓣。"],
        ["组织方式", "以中心点为圆心进行旋转复制，形成放射结构。"],
        ["剪纸化", "在花心和花瓣之间保留宣纸色孔洞，模拟镂空。"]
      ]
    },
    {
      id: "fish",
      name: "鱼纹",
      subtitle: "Fish Gene",
      geometry: "纺锤形 + 鳞片弧线",
      meaning: "年年有余、富足吉祥、生活丰盈。",
      structure: "中心轴对称 + 鳞片重复 + 尾部放射。",
      style: "窗花 / 节庆剪纸 / 年俗装饰",
      suitable: "北方民俗型、彩色点染型",
      svg: "fish",
      details: [
        ["基础形", "鱼身由纺锤形曲线构成，头尾沿横轴对称。"],
        ["鳞片", "使用连续弧线重复排列，形成鱼鳞节奏。"],
        ["寓意", "鱼与“余”谐音，是节庆剪纸中常见吉祥纹样。"]
      ]
    },
    {
      id: "bird",
      name: "鸟纹",
      subtitle: "Bird Gene",
      geometry: "曲线翅膀 + 尾羽",
      meaning: "自由、报喜、生命活力与自然灵性。",
      structure: "身体弧线 + 翅膀曲面 + 尾羽分叉。",
      style: "花鸟剪纸 / 民俗叙事剪纸",
      suitable: "南方细腻型、民族图腾型",
      svg: "bird",
      details: [
        ["身体", "用大弧线形成鸟身，保持轻盈的飞翔姿态。"],
        ["翅膀", "通过贝塞尔曲线表现展开的翅膀。"],
        ["尾羽", "尾部用三角和放射线概括，便于剪纸化。"]
      ]
    },
    {
      id: "butterfly",
      name: "蝴蝶",
      subtitle: "Butterfly Gene",
      geometry: "镜像椭圆 + 触角线",
      meaning: "成双成对、生命变化、美好姻缘。",
      structure: "左右镜像 + 上下翅分区 + 中轴身体。",
      style: "婚俗剪纸 / 花鸟纹样 / 窗花",
      suitable: "南方细腻型、北方民俗型",
      svg: "butterfly",
      details: [
        ["镜像", "左右翅膀以中轴线镜像复制，形成天然对称。"],
        ["翅形", "上翅和下翅分别由椭圆变形构成。"],
        ["触角", "用细曲线表示触角，强化昆虫特征。"]
      ]
    },
    {
      id: "cloud",
      name: "云纹",
      subtitle: "Cloud Gene",
      geometry: "螺旋线 + 连续弧线",
      meaning: "祥瑞、流动、天地气韵与祝福。",
      structure: "螺旋卷曲 + 连续曲线 + 方向流动。",
      style: "边饰 / 背景纹样 / 吉祥纹样",
      suitable: "民族图腾型、南方细腻型",
      svg: "cloud",
      details: [
        ["线性", "云纹以连续曲线组织，强调流动感。"],
        ["卷曲", "局部使用螺旋线表现云气翻卷。"],
        ["用途", "常作为边饰和背景纹样，连接主体图案。"]
      ]
    },
    {
      id: "zigzag",
      name: "锯齿纹",
      subtitle: "Zigzag Gene",
      geometry: "三角形阵列",
      meaning: "节奏、边界、民俗装饰和手工痕迹。",
      structure: "三角单元 + 等距重复 + 环形边框。",
      style: "窗花边饰 / 北方粗犷剪纸",
      suitable: "北方民俗型、彩色点染型",
      svg: "zigzag",
      details: [
        ["单元", "以三角形作为最小构成单元。"],
        ["阵列", "沿直线或圆周重复排列，形成锯齿边。"],
        ["效果", "强化民俗剪纸的节奏感和装饰边界。"]
      ]
    },
    {
      id: "crescent",
      name: "月牙纹",
      subtitle: "Crescent Gene",
      geometry: "弧形镂空",
      meaning: "圆缺变化、时间循环、柔和留白。",
      structure: "双弧相切 + 偏心留白 + 方向重复。",
      style: "镂空纹样 / 窗花内部孔洞",
      suitable: "南方细腻型、北方民俗型",
      svg: "crescent",
      details: [
        ["弧形", "用两个不同半径的圆弧组合出月牙形。"],
        ["镂空", "月牙常作为剪纸内部的留白孔洞。"],
        ["节奏", "沿对称轴重复，可形成轻盈的装饰韵律。"]
      ]
    },
    {
      id: "fu",
      name: "福字",
      subtitle: "Fu Character Gene",
      geometry: "几何化文字剪影",
      meaning: "祈福、迎祥、春节祝愿和家庭幸福。",
      structure: "文字中心 + 外框呼应 + 局部镂空。",
      style: "春节窗花 / 门笺 / 祝福剪纸",
      suitable: "北方民俗型、彩色点染型",
      svg: "fu",
      details: [
        ["文字", "以“福”字作为核心视觉符号。"],
        ["剪影", "将文字视为几何剪影，嵌入圆形或方形窗花。"],
        ["民俗", "福字是春节剪纸中最直接的祝福表达。"]
      ]
    }
  ];

  const nodeSvg = document.getElementById("motifGeneMapSvg");
  const previewSvg = document.getElementById("motifPreviewSvg");
  const detailTitle = document.getElementById("motifDetailTitle");
  const detailSubtitle = document.getElementById("motifDetailSubtitle");
  const detailMeaning = document.getElementById("motifDetailMeaning");
  const detailStructure = document.getElementById("motifDetailStructure");
  const detailStyle = document.getElementById("motifDetailStyle");
  const detailSuitable = document.getElementById("motifDetailSuitable");
  const detailGeometry = document.getElementById("motifDetailGeometry");
  const previewCaption = document.getElementById("motifPreviewCaption");

  if (!nodeSvg || !previewSvg) return;

  let activeId = "fish";

  function renderNodeMap() {
    const cx = 300;
    const cy = 280;
    const r = 205;

    let links = "";
    let nodes = "";

    motifData.forEach((item, index) => {
      const angle = -Math.PI / 2 + (Math.PI * 2 / motifData.length) * index;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;

      links += `<line class="motif-link" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"></line>`;

      nodes += `
        <g class="motif-node ${item.id === activeId ? "active" : ""}" data-id="${item.id}" transform="translate(${x}, ${y})">
          <circle r="43"></circle>
          <text y="-4">${item.name}</text>
          <text y="15" style="font-size:10px;font-weight:700;opacity:.72;">${item.geometry.split("+")[0].trim()}</text>
        </g>
      `;
    });

    nodeSvg.innerHTML = `
      <svg viewBox="0 0 600 560" preserveAspectRatio="xMidYMid meet">
        ${links}
        <circle class="motif-center-node" cx="${cx}" cy="${cy}" r="62"></circle>
        <text x="${cx}" y="${cy - 8}" text-anchor="middle" fill="#fffdf9" font-size="18" font-weight="900">纹样</text>
        <text x="${cx}" y="${cy + 18}" text-anchor="middle" fill="#fffdf9" font-size="18" font-weight="900">基因</text>
        ${nodes}
      </svg>
    `;

    nodeSvg.querySelectorAll(".motif-node").forEach((node) => {
      node.addEventListener("click", () => {
        setActive(node.dataset.id);
      });
    });
  }

  function renderPreview(type) {
    const common = `
      <defs>
        <radialGradient id="redGene" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stop-color="#d66a5a"/>
          <stop offset="48%" stop-color="#b83232"/>
          <stop offset="100%" stop-color="#8c1f28"/>
        </radialGradient>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="3" dy="6" stdDeviation="5" flood-color="#5b1a1a" flood-opacity="0.22"/>
        </filter>
      </defs>
      <rect x="0" y="0" width="520" height="420" rx="28" fill="#fff9ef"/>
      <path d="M0 54 C150 30 320 78 520 42" fill="none" stroke="#b83232" stroke-opacity=".12"/>
      <path d="M0 112 C150 88 320 136 520 100" fill="none" stroke="#b83232" stroke-opacity=".10"/>
      <path d="M0 170 C150 146 320 194 520 158" fill="none" stroke="#b83232" stroke-opacity=".10"/>
      <path d="M0 228 C150 204 320 252 520 216" fill="none" stroke="#b83232" stroke-opacity=".10"/>
      <path d="M0 286 C150 262 320 310 520 274" fill="none" stroke="#b83232" stroke-opacity=".10"/>
      <path d="M0 344 C150 320 320 368 520 332" fill="none" stroke="#b83232" stroke-opacity=".10"/>
    `;

    const paper = "#fff9ef";
    let body = "";

    if (type === "petal") {
      body = `
        <g transform="translate(260 210)" filter="url(#softShadow)">
          <circle r="132" fill="url(#redGene)"/>
          ${Array.from({ length: 8 }).map((_, i) => {
            const a = i * 45;
            return `<path transform="rotate(${a})" d="M20 0 C48 -42 106 -38 134 0 C106 38 48 42 20 0Z" fill="#67141c"/>`;
          }).join("")}
          <circle r="38" fill="${paper}"/>
          <circle r="18" fill="#8c1f28"/>
        </g>
      `;
    }

    if (type === "fish") {
      body = `
        <g transform="translate(260 210)" filter="url(#softShadow)">
          <circle r="132" fill="url(#redGene)"/>
          <g fill="#67141c">
            <path d="M-110 0 C-58 -54 58 -54 112 0 C58 54 -58 54 -110 0Z"/>
            <path d="M-110 0 L-162 -42 L-146 0 L-162 42Z"/>
          </g>
          <circle cx="70" cy="-14" r="9" fill="${paper}"/>
          <g fill="none" stroke="${paper}" stroke-width="7" stroke-linecap="round">
            <path d="M-45 -28 C-18 -12 -18 12 -45 28"/>
            <path d="M-10 -32 C16 -12 16 12 -10 32"/>
            <path d="M24 -28 C50 -10 50 10 24 28"/>
          </g>
        </g>
      `;
    }

    if (type === "bird") {
      body = `
        <g transform="translate(260 220)" filter="url(#softShadow)">
          <circle r="132" fill="url(#redGene)"/>
          <path d="M-118 8 C-54 -76 58 -56 120 0 C40 8 -16 42 -118 8Z" fill="#67141c"/>
          <path d="M-8 -18 C-38 -112 78 -118 105 -34 C60 -50 28 -34 -8 -18Z" fill="#67141c"/>
          <path d="M-104 6 L-168 -34 L-146 8 L-170 44Z" fill="#67141c"/>
          <circle cx="78" cy="-14" r="8" fill="${paper}"/>
          <path d="M-12 0 C12 18 42 22 72 12" fill="none" stroke="${paper}" stroke-width="7" stroke-linecap="round"/>
        </g>
      `;
    }

    if (type === "butterfly") {
      body = `
        <g transform="translate(260 214)" filter="url(#softShadow)">
          <circle r="132" fill="url(#redGene)"/>
          <g fill="#67141c">
            <ellipse cx="-54" cy="-34" rx="50" ry="76" transform="rotate(-24 -54 -34)"/>
            <ellipse cx="54" cy="-34" rx="50" ry="76" transform="rotate(24 54 -34)"/>
            <ellipse cx="-44" cy="58" rx="42" ry="52" transform="rotate(26 -44 58)"/>
            <ellipse cx="44" cy="58" rx="42" ry="52" transform="rotate(-26 44 58)"/>
            <rect x="-9" y="-84" width="18" height="168" rx="9"/>
          </g>
          <ellipse cx="-50" cy="-36" rx="15" ry="28" fill="${paper}" transform="rotate(-24 -50 -36)"/>
          <ellipse cx="50" cy="-36" rx="15" ry="28" fill="${paper}" transform="rotate(24 50 -36)"/>
          <path d="M-4 -86 C-38 -128 -64 -122 -74 -96" fill="none" stroke="#67141c" stroke-width="6" stroke-linecap="round"/>
          <path d="M4 -86 C38 -128 64 -122 74 -96" fill="none" stroke="#67141c" stroke-width="6" stroke-linecap="round"/>
        </g>
      `;
    }

    if (type === "cloud") {
      body = `
        <g transform="translate(260 210)" filter="url(#softShadow)">
          <circle r="132" fill="url(#redGene)"/>
          <path d="M-130 12 C-84 -58 -20 -58 -4 -8 C20 -76 104 -60 118 8 C70 4 48 30 10 34 C-34 38 -72 18 -130 12Z" fill="#67141c"/>
          <path d="M-68 2 C-36 -42 22 -18 -8 20 C-28 46 -66 34 -52 4" fill="none" stroke="${paper}" stroke-width="13" stroke-linecap="round"/>
          <path d="M22 4 C64 -44 106 -6 72 28 C54 46 20 40 32 10" fill="none" stroke="${paper}" stroke-width="13" stroke-linecap="round"/>
        </g>
      `;
    }

    if (type === "zigzag") {
      const teeth = Array.from({ length: 24 }).map((_, i) => {
        const a = i * 15;
        return `<path transform="rotate(${a})" d="M104 -8 L150 0 L104 8Z" fill="${paper}"/>`;
      }).join("");

      body = `
        <g transform="translate(260 210)" filter="url(#softShadow)">
          <circle r="142" fill="url(#redGene)"/>
          <circle r="98" fill="#67141c"/>
          <circle r="54" fill="${paper}"/>
          ${teeth}
        </g>
      `;
    }

    if (type === "crescent") {
      body = `
        <g transform="translate(260 210)" filter="url(#softShadow)">
          <circle r="132" fill="url(#redGene)"/>
          ${Array.from({ length: 10 }).map((_, i) => {
            const a = i * 36;
            return `
              <g transform="rotate(${a}) translate(78 0)">
                <ellipse cx="0" cy="0" rx="18" ry="46" fill="${paper}"/>
                <ellipse cx="9" cy="0" rx="18" ry="46" fill="#8c1f28"/>
              </g>
            `;
          }).join("")}
          <circle r="36" fill="${paper}"/>
        </g>
      `;
    }

    if (type === "fu") {
      body = `
        <g transform="translate(260 210)" filter="url(#softShadow)">
          <circle r="138" fill="url(#redGene)"/>
          <rect x="-92" y="-92" width="184" height="184" rx="22" fill="#67141c" transform="rotate(45)"/>
          <text x="0" y="22" text-anchor="middle" font-size="138" font-weight="900" font-family="SimSun, STSong, serif" fill="${paper}">福</text>
          <circle r="122" fill="none" stroke="${paper}" stroke-width="8" stroke-dasharray="16 14"/>
        </g>
      `;
    }

    previewSvg.innerHTML = `
      <svg viewBox="0 0 520 420" preserveAspectRatio="xMidYMid meet">
        ${common}
        ${body}
      </svg>
    `;
  }

  function setActive(id) {
    activeId = id;
    const item = motifData.find((d) => d.id === id);
    if (!item) return;

    renderNodeMap();
    renderPreview(item.svg);

    detailTitle.textContent = item.name;
    detailSubtitle.textContent = item.subtitle;
    detailMeaning.textContent = item.meaning;
    detailStructure.textContent = item.structure;
    detailStyle.textContent = item.style;
    detailSuitable.textContent = item.suitable;

    detailGeometry.innerHTML = item.details.map(([label, text]) => `
      <div class="motif-geometry-item">
        <span>${label}</span>
        <p>${text}</p>
      </div>
    `).join("");

    previewCaption.innerHTML = `
      <strong>${item.name}</strong> 的几何重构方式：${item.geometry}。
      当前预览使用 SVG 基础图形绘制，没有使用照片素材。
    `;
  }

  renderNodeMap();
  setActive(activeId);
})();

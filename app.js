const looks = [
  {
    id: "soft",
    name: "清透原生妆",
    label: "SOFT & NATURAL",
    description: "① 薄涂水光底妆并轻扫蜜桃腮红；② 用浅棕从睫毛根向上晕开，眼线内细外粗、只拉短尾；③ 柔弧眉配玫瑰豆沙唇。",
    contourOpacity: .26,
    shadow: "#a17c70",
    shadowOpacity: .92,
    eyeShadowScale: .92,
    eyeShadowLift: .1,
    linerThickness: .78,
    linerOpacity: .82,
    wingLength: .045,
    wingLift: .018,
    lashLength: .085,
    lashCount: 8,
    lashOpacity: .82,
    baseColor: "#e5c4ad",
    baseOpacity: .07,
    skinSmoothing: .16,
    concealerOpacity: .24,
    baseFinish: "dewy",
    browColor: "#58413a",
    browOpacity: .5,
    browThickness: .9,
    browArch: .018,
    browPeak: .5,
    browTailDrop: .008,
    blush: "#cf8981",
    blushStyle: "soft",
    blushPosition: .48,
    blushOutward: .025,
    blushRadiusX: .3,
    blushRadiusY: .14,
    blushSweep: 0,
    blushOpacity: .36,
    lip: "#b85e69",
    lipOpacity: .32,
    liner: "#3d3035",
    colors: ["#a17c70", "#cf8981", "#b85e69"],
  },
  {
    id: "lift",
    name: "眼尾提气妆",
    label: "SOFT LIFT",
    description: "① 先铺柔焦缎光底妆；② 玫瑰棕由眼尾向眼窝斜向晕染，眼线顺眼型上扬拉长，眉尾轻挑；③ 腮红斜扫颧骨，搭配莓玫唇。",
    contourOpacity: .32,
    shadow: "#a96f68",
    shadowOpacity: .98,
    eyeShadowScale: 1.12,
    eyeShadowLift: .12,
    linerThickness: 1.05,
    linerOpacity: .96,
    wingLength: .12,
    wingLift: .055,
    lashLength: .105,
    lashCount: 10,
    lashOpacity: .88,
    baseColor: "#e4c4ae",
    baseOpacity: .09,
    skinSmoothing: .19,
    concealerOpacity: .28,
    baseFinish: "satin",
    browColor: "#513c37",
    browOpacity: .62,
    browThickness: 1,
    browArch: .065,
    browPeak: .57,
    browTailDrop: -.012,
    blush: "#c98b81",
    blushStyle: "lift",
    blushPosition: .34,
    blushOutward: .075,
    blushRadiusX: .32,
    blushRadiusY: .105,
    blushSweep: .38,
    blushOpacity: .38,
    lip: "#a9505d",
    lipOpacity: .38,
    liner: "#3c2d35",
    colors: ["#a96f68", "#c98b81", "#a9505d"],
  },
  {
    id: "blush",
    name: "元气腮红妆",
    label: "FRESH & ROSY",
    description: "① 轻薄水光底妆；② 桃粉眼影少量扫过眼皮，画贴根细眼线并夹翘睫毛；③ 平直眉配苹果肌圆形腮红，唇涂珊瑚粉。",
    contourOpacity: .22,
    shadow: "#c27d83",
    shadowOpacity: .94,
    eyeShadowScale: .78,
    eyeShadowLift: .055,
    linerThickness: .72,
    linerOpacity: .8,
    wingLength: .025,
    wingLift: .008,
    lashLength: .095,
    lashCount: 9,
    lashOpacity: .84,
    baseColor: "#e8c6b8",
    baseOpacity: .075,
    skinSmoothing: .17,
    concealerOpacity: .25,
    baseFinish: "glow",
    browColor: "#624944",
    browOpacity: .46,
    browThickness: .88,
    browArch: .006,
    browPeak: .48,
    browTailDrop: .014,
    blush: "#d58b8b",
    blushStyle: "apple",
    blushPosition: .58,
    blushOutward: -.015,
    blushRadiusX: .22,
    blushRadiusY: .17,
    blushSweep: 0,
    blushOpacity: .42,
    lip: "#bd6873",
    lipOpacity: .35,
    liner: "#49323d",
    colors: ["#c27d83", "#d58b8b", "#bd6873"],
  },
  {
    id: "glam",
    name: "柔雾浓颜妆",
    label: "SOFT GLAM",
    description: "① 用柔雾底妆压油光；② 梅棕加深眼尾并向上晕开，画清晰上扬眼线、刷浓密睫毛；③ 眉峰立体，修容与腮红斜向提拉，唇涂莓果色。",
    contourOpacity: .38,
    shadow: "#80515c",
    shadowOpacity: 1,
    eyeShadowScale: 1.22,
    eyeShadowLift: .16,
    linerThickness: 1.28,
    linerOpacity: 1,
    wingLength: .16,
    wingLift: .075,
    lashLength: .12,
    lashCount: 12,
    lashOpacity: .92,
    baseColor: "#d9b8a8",
    baseOpacity: .1,
    skinSmoothing: .23,
    concealerOpacity: .3,
    baseFinish: "velvet",
    browColor: "#49343a",
    browOpacity: .7,
    browThickness: 1.08,
    browArch: .09,
    browPeak: .64,
    browTailDrop: -.018,
    blush: "#bd7b80",
    blushStyle: "drape",
    blushPosition: .43,
    blushOutward: .06,
    blushRadiusX: .34,
    blushRadiusY: .11,
    blushSweep: .48,
    blushOpacity: .4,
    lip: "#963c53",
    lipOpacity: .42,
    liner: "#2c232e",
    colors: ["#80515c", "#bd7b80", "#963c53"],
  },
];

const lipOuter = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146];
const lipInner = [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95];
const faceOutline = [
  10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365,
  379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93,
  234, 127, 162, 21, 54, 103,
];
const eyebrowDetails = [
  { outline: [46, 53, 52, 65, 55, 107, 66, 105, 63, 70], arch: [46, 53, 52, 65, 105, 66, 107] },
  { outline: [276, 283, 282, 295, 285, 336, 296, 334, 293, 300], arch: [276, 283, 282, 295, 334, 296, 336] },
];
const eyeDetails = [
  { outer: 33, inner: 133, upper: [33, 160, 158, 133], lower: [33, 144, 145, 133] },
  { outer: 263, inner: 362, upper: [263, 387, 385, 362], lower: [263, 373, 374, 362] },
];
const modelVersion = "0.10.21";
const modelUrl = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";
const visionUrl = `https://unpkg.com/@mediapipe/tasks-vision@${modelVersion}`;
const wasmUrl = `${visionUrl}/wasm`;
const moduleUrl = `${visionUrl}/vision_bundle.mjs`;

const canvas = document.querySelector("#makeup-canvas");
const context = canvas.getContext("2d", { alpha: false });
const stage = document.querySelector("#drop-zone");
const photoInput = document.querySelector("#photo-input");
const emptyState = document.querySelector("#empty-state");
const loadingState = document.querySelector("#loading-state");
const stageStatus = document.querySelector("#stage-status");
const statusText = document.querySelector("#status-text");
const previewHint = document.querySelector("#preview-hint");
const compareButton = document.querySelector("#compare-button");
const removeButton = document.querySelector("#remove-button");
const replaceButton = document.querySelector("#replace-button");
const detailControls = document.querySelector("#detail-controls");
const lookList = document.querySelector("#look-list");

let imageBitmap = null;
let landmarks = null;
let landmarkerPromise = null;
let selectedLook = looks[0];
let isComparing = false;
let faceMeasurements = null;
let photoGeneration = 0;

function svgPortrait(look) {
  const [shadow, blush, lip] = look.colors;
  const eyeShadowWidth = 8 * look.eyeShadowScale;
  const eyeShadowHeight = 5 * look.eyeShadowScale;
  const linerWidth = (look.linerThickness * .9).toFixed(2);
  const lashMarks = Array.from({ length: look.lashCount }, (_, index) => {
    const progress = index / (look.lashCount - 1);
    const x = 36 + progress * 8;
    const length = (look.lashLength * 78 * (.75 + Math.sin(progress * Math.PI) * .35)).toFixed(1);
    return `<path d="M${x.toFixed(1)} 48q-.3-1.4 0-${length}M${(96 - x).toFixed(1)} 48q.3-1.4 0-${length}" fill="none" stroke="${look.liner}" stroke-width=".8" stroke-linecap="round" opacity="${look.lashOpacity}"/>`;
  }).join("");
  const blushMarks = look.blushStyle === "apple"
    ? `<circle cx="36" cy="66" r="6" fill="${blush}" opacity=".28"/><circle cx="60" cy="66" r="6" fill="${blush}" opacity=".28"/>`
    : look.blushStyle === "lift"
      ? `<ellipse cx="35" cy="62" rx="11" ry="3" transform="rotate(-17 35 62)" fill="${blush}" opacity=".32"/><ellipse cx="61" cy="62" rx="11" ry="3" transform="rotate(17 61 62)" fill="${blush}" opacity=".32"/>`
      : look.blushStyle === "drape"
        ? `<ellipse cx="35" cy="64" rx="11" ry="3.5" transform="rotate(-22 35 64)" fill="${blush}" opacity=".32"/><ellipse cx="61" cy="64" rx="11" ry="3.5" transform="rotate(22 61 64)" fill="${blush}" opacity=".32"/>`
        : `<ellipse cx="35" cy="65" rx="10" ry="5" fill="${blush}" opacity=".27"/><ellipse cx="61" cy="65" rx="10" ry="5" fill="${blush}" opacity=".27"/>`;
  const browMarks = look.id === "lift"
    ? `<path d="M35 44q6-5 11-2M53 42q6-3 11 2" fill="none" stroke="${look.browColor}" stroke-width="1.7" stroke-linecap="round"/>`
    : look.id === "blush"
      ? `<path d="M35 44q5-2 11-.5M53 43.5q6-1.5 11 .5" fill="none" stroke="${look.browColor}" stroke-width="1.5" stroke-linecap="round"/>`
      : look.id === "glam"
        ? `<path d="M35 45q5-4 8-3l3-3M53 42l3-1 3 2 5 3" fill="none" stroke="${look.browColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
        : `<path d="M35 44q5-3 11-1M53 43q6-2 11 1" fill="none" stroke="${look.browColor}" stroke-width="1.5" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 96 108" role="img" aria-label="${look.name}妆容示意图">
    <defs>
      <linearGradient id="bg-${look.id}" x2="0.9" y2="1"><stop stop-color="#f0e2d9"/><stop offset="1" stop-color="#d9b8aa"/></linearGradient>
    </defs>
    <rect width="96" height="108" fill="url(#bg-${look.id})"/>
    <circle cx="76" cy="19" r="13" fill="#fff5e8" opacity=".34"/>
    <path d="M12 108c2-24 15-33 36-33s34 9 36 33" fill="#92766c"/>
    <path d="M29 52c-4-24 5-38 19-38 16 0 24 14 19 39l-5 19c-3 10-9 16-15 16S33 82 30 71z" fill="#eac3ae"/>
    <path d="M27 51c-5-27 4-44 22-44 21 0 29 18 21 45l-8-20c-11 5-19 6-29 3z" fill="#57443e"/>
    ${browMarks}
    <path d="M35 48q5-4 10 0M53 48q5-4 10 0" fill="none" stroke="#674a47" stroke-width="2" stroke-linecap="round"/>
    <path d="M35 55q5 3 10 0M53 55q5 3 10 0" fill="none" stroke="${look.liner}" stroke-width="${linerWidth}" stroke-linecap="round"/>
    <path d="M44.5 55q2-1 3.5-2M51 53q2 2 3.5 2" fill="none" stroke="${look.liner}" stroke-width="${(look.wingLength * 8 + .5).toFixed(2)}" stroke-linecap="round" opacity="${look.linerOpacity}"/>
    ${lashMarks}
    <ellipse cx="40" cy="${(53 - look.eyeShadowLift * 8).toFixed(1)}" rx="${eyeShadowWidth.toFixed(1)}" ry="${eyeShadowHeight.toFixed(1)}" fill="${shadow}" opacity="${(look.shadowOpacity * .28).toFixed(2)}"/>
    <ellipse cx="58" cy="${(53 - look.eyeShadowLift * 8).toFixed(1)}" rx="${eyeShadowWidth.toFixed(1)}" ry="${eyeShadowHeight.toFixed(1)}" fill="${shadow}" opacity="${(look.shadowOpacity * .28).toFixed(2)}"/>
    ${blushMarks}
    <path d="M48 54l-2 12 4 1" fill="none" stroke="#c28e7b" stroke-width="1.2"/>
    <path d="M42 75q6-5 12 0-5 7-12 0" fill="${lip}" opacity=".62"/>
    <path d="M38 104q10-14 20 0" fill="none" stroke="#ead4c8" stroke-opacity=".4"/>
  </svg>`;
}

function renderLookCards() {
  const sorted = rankedLooks();
  lookList.innerHTML = sorted.map(({ look, rank }) => `
    <button class="look-card${look.id === selectedLook.id ? " selected" : ""}" type="button" data-look="${look.id}" aria-pressed="${look.id === selectedLook.id}">
      <span class="look-image">${svgPortrait(look)}</span>
      <span class="look-copy">
        <span class="look-card-top"><span class="look-rank">${rank === 1 ? "TOP PICK · " : ""}</span><span class="look-name">${look.name}</span></span>
        <span class="look-desc">${look.description}</span>
        <span class="look-palette">${[look.baseColor, look.browColor, ...look.colors].map((color) => `<i class="palette-dot" style="background:${color}"></i>`).join("")}<span>底妆 · 眉毛 · 眼影 · 腮红 · 唇色</span></span>
      </span>
      <span class="selected-check" aria-hidden="true">✓</span>
    </button>`).join("");

  lookList.querySelectorAll(".look-card").forEach((card) => {
    card.addEventListener("click", () => {
      const next = looks.find((look) => look.id === card.dataset.look);
      if (!next) return;
      selectedLook = next;
      renderLookCards();
      drawPreview();
    });
  });
  document.querySelector("#look-count").textContent = `01 — 0${looks.length}`;
}

function rankedLooks() {
  if (!faceMeasurements) return looks.map((look, index) => ({ look, rank: index + 1 }));
  const { faceShape, eyeSpacing, lipWidth } = faceMeasurements;
  const scores = {
    soft: 2 + (faceShape === "均衡柔和" ? 2 : 0) + (eyeSpacing === "适中" ? 1 : 0),
    lift: 2 + (faceShape === "轮廓偏圆" ? 2 : 0) + (eyeSpacing === "眼距偏近" ? 1 : 0),
    blush: 2 + (faceShape === "纵向线条明显" ? 2 : 0) + (lipWidth === "唇部轮廓明显" ? 1 : 0),
    glam: 2 + (lipWidth === "唇部轮廓明显" ? 2 : 0) + (faceShape === "均衡柔和" ? 1 : 0),
  };
  return [...looks]
    .sort((a, b) => scores[b.id] - scores[a.id] || looks.indexOf(a) - looks.indexOf(b))
    .map((look, index) => ({ look, rank: index + 1 }));
}

function updateFeatureNote() {
  if (!faceMeasurements) {
    document.querySelector("#recommendation-copy").textContent = "上传正脸照片后，自动识别脸部比例，为你推荐不同风格。点选即可上脸预览。";
    document.querySelector("#feature-title").textContent = "等你上传照片";
    document.querySelector("#feature-copy").textContent = "识别脸部轮廓后，会为你整理适合尝试的妆容方向。";
    renderLookCards();
    return;
  }
  const { faceShape, eyeSpacing, lipWidth } = faceMeasurements;
  document.querySelector("#recommendation-copy").textContent =
    `识别到${faceShape}、${eyeSpacing}，根据脸部比例为你推荐妆容。选择卡片即可预览上脸效果。`;
  document.querySelector("#feature-title").textContent = `你的轮廓：${faceShape}`;
  document.querySelector("#feature-copy").textContent =
    `眼距${eyeSpacing}、${lipWidth}。推荐结果只作妆容灵感参考。`;
  renderLookCards();
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function pointAt(index) {
  if (!landmarks || !landmarks[index]) return { x: 0, y: 0 };
  return { x: landmarks[index].x * canvas.width, y: landmarks[index].y * canvas.height };
}

function midpoint(a, b) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

function makeupOffset(prefix) {
  const faceWidth = distance(pointAt(234), pointAt(454));
  return {
    x: Number(document.querySelector(`#${prefix}-x`).value) / 100 * faceWidth,
    y: Number(document.querySelector(`#${prefix}-y`).value) / 100 * faceWidth,
  };
}

function offsetPointAt(index, offset) {
  const point = pointAt(index);
  return { x: point.x + offset.x, y: point.y + offset.y };
}

function tracePoints(points, close = false) {
  if (!points.length) return;
  context.beginPath();
  context.moveTo(points[0].x, points[0].y);
  points.slice(1).forEach((point) => context.lineTo(point.x, point.y));
  if (close) context.closePath();
}

function paintBase(look) {
  const outline = faceOutline.map(pointAt);
  context.save();
  tracePoints(outline, true);
  const top = pointAt(10);
  const bottom = pointAt(152);
  const faceHeight = distance(top, bottom);
  context.clip();

  if (look.skinSmoothing > 0) {
    context.globalAlpha = look.skinSmoothing;
    context.filter = `blur(${Math.max(1.2, faceHeight * .005)}px)`;
    context.drawImage(imageBitmap, 0, 0, canvas.width, canvas.height);
    context.filter = "none";
  }

  context.globalAlpha = Math.min(.24, look.baseOpacity + .1);
  context.globalCompositeOperation = look.baseFinish === "velvet" ? "multiply" : "soft-light";
  context.fillStyle = look.baseColor;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.restore();

  const eyeCenters = eyeDetails.map((eye) => {
    const outer = pointAt(eye.outer);
    const inner = pointAt(eye.inner);
    return { center: midpoint(outer, inner), width: distance(outer, inner), angle: Math.atan2(inner.y - outer.y, inner.x - outer.x) };
  });
  const mouth = midpoint(pointAt(61), pointAt(291));
  for (const eye of eyeCenters) {
    const center = {
      x: eye.center.x + (mouth.x - eye.center.x) * .34,
      y: eye.center.y + (mouth.y - eye.center.y) * .34,
    };
    const radiusX = eye.width * .58;
    const radiusY = eye.width * .27;
    context.save();
    context.translate(center.x, center.y);
    context.rotate(eye.angle);
    const corrector = context.createRadialGradient(0, 0, radiusY * .12, 0, 0, radiusX);
    corrector.addColorStop(0, "#e8b99f76");
    corrector.addColorStop(.55, "#f2d5c375");
    corrector.addColorStop(1, "#f2d5c300");
    context.globalAlpha = look.concealerOpacity;
    context.globalCompositeOperation = "soft-light";
    context.fillStyle = corrector;
    context.beginPath();
    context.ellipse(0, 0, radiusX, radiusY, 0, 0, Math.PI * 2);
    context.fill();
    context.globalAlpha = look.concealerOpacity * .55;
    context.globalCompositeOperation = "screen";
    context.fill();
    context.restore();
  }
}

function paintBrows(look) {
  const eyeDistance = distance(midpoint(pointAt(33), pointAt(133)), midpoint(pointAt(362), pointAt(263)));
  for (const [index, brow] of eyebrowDetails.entries()) {
    const inner = pointAt(index === 0 ? 46 : 276);
    const outer = pointAt(index === 0 ? 70 : 300);
    const axisX = outer.x - inner.x;
    const axisY = outer.y - inner.y;
    const axisLengthSquared = axisX * axisX + axisY * axisY;
    const axisLength = Math.sqrt(axisLengthSquared) || 1;
    const normal = { x: axisY / axisLength, y: -axisX / axisLength };
    if (normal.y > 0) {
      normal.x *= -1;
      normal.y *= -1;
    }
    const shapePoint = (landmarkIndex) => {
      const point = pointAt(landmarkIndex);
      const progress = axisLengthSquared
        ? Math.max(0, Math.min(1, ((point.x - inner.x) * axisX + (point.y - inner.y) * axisY) / axisLengthSquared))
        : .5;
      const arch = Math.exp(-(((progress - look.browPeak) / .32) ** 2)) * look.browArch;
      const tail = progress * progress * look.browTailDrop;
      const shapeOffset = (arch - tail) * eyeDistance;
      return { x: point.x + normal.x * shapeOffset, y: point.y + normal.y * shapeOffset };
    };
    const outline = brow.outline.map(shapePoint);
    context.save();
    tracePoints(outline, true);
    context.globalAlpha = look.browOpacity * .34;
    context.fillStyle = look.browColor;
    context.fill();
    context.globalAlpha = look.browOpacity;
    context.strokeStyle = look.browColor;
    context.lineWidth = Math.max(.8, eyeDistance * .014 * look.browThickness);
    context.lineCap = "round";
    context.lineJoin = "round";
    tracePoints(brow.arch.map(shapePoint));
    context.stroke();
    context.restore();

  }
}

function analyzeFace(points) {
  const pixelDistance = (a, b) => Math.hypot((a.x - b.x) * canvas.width, (a.y - b.y) * canvas.height);
  const faceWidth = pixelDistance(points[234], points[454]);
  const faceHeight = pixelDistance(points[10], points[152]);
  const ratio = faceWidth ? faceHeight / faceWidth : 1.3;
  const eyeDistance = faceWidth ? pixelDistance(points[133], points[362]) / faceWidth : .25;
  const mouthWidth = faceWidth ? pixelDistance(points[61], points[291]) / faceWidth : .4;
  const faceShape = ratio > 1.48 ? "纵向线条明显" : ratio < 1.18 ? "轮廓偏圆" : "均衡柔和";
  const eyeSpacing = eyeDistance < .22 ? "眼距偏近" : eyeDistance > .32 ? "眼距偏宽" : "适中";
  const lipWidth = mouthWidth > .42 ? "唇部轮廓明显" : "自然唇形";
  faceMeasurements = { faceShape, eyeSpacing, lipWidth };
  updateFeatureNote();
}

function paintEye(eye, look, offset) {
  const at = (index) => offsetPointAt(index, offset);
  const outer = at(eye.outer);
  const inner = at(eye.inner);
  const upper = eye.upper.map(at);
  const width = distance(outer, inner);
  if (width < 2) return;
  const center = midpoint(outer, inner);
  const axis = { x: (inner.x - outer.x) / width, y: (inner.y - outer.y) / width };
  const lift = { x: axis.y, y: -axis.x };
  const browAnchor = eye.outer === 33
    ? midpoint(pointAt(46), pointAt(70))
    : midpoint(pointAt(276), pointAt(300));
  const eyeToBrow = { x: browAnchor.x - center.x, y: browAnchor.y - center.y };
  if (lift.x * eyeToBrow.x + lift.y * eyeToBrow.y < 0) {
    lift.x *= -1;
    lift.y *= -1;
  }
  const sampleUpper = (progress) => {
    const scaled = progress * (upper.length - 1);
    const index = Math.min(upper.length - 2, Math.floor(scaled));
    const fraction = scaled - index;
    const start = index === 0 ? upper[0] : midpoint(upper[index], upper[index + 1]);
    const control = upper[index + 1];
    const end = index + 2 < upper.length ? midpoint(upper[index + 1], upper[index + 2]) : upper[index + 1];
    const inverse = 1 - fraction;
    return {
      x: inverse * inverse * start.x + 2 * inverse * fraction * control.x + fraction * fraction * end.x,
      y: inverse * inverse * start.y + 2 * inverse * fraction * control.y + fraction * fraction * end.y,
    };
  };

  context.save();
  context.beginPath();
  upper.forEach((point, index) => {
    if (index === 0) context.moveTo(point.x, point.y);
    else context.lineTo(point.x, point.y);
  });
  for (let index = upper.length - 1; index >= 0; index -= 1) {
    const progress = index / (upper.length - 1);
    const point = upper[index];
    const height = width * (.035 + Math.sin(progress * Math.PI) * .19);
    context.lineTo(point.x + lift.x * height, point.y + lift.y * height);
  }
  context.closePath();
  context.clip();
  const shadowCenter = { x: center.x + lift.x * width * look.eyeShadowLift, y: center.y + lift.y * width * look.eyeShadowLift };
  const shadowRadius = width * .48 * look.eyeShadowScale;
  const shadow = context.createRadialGradient(shadowCenter.x, shadowCenter.y, width * .015, shadowCenter.x, shadowCenter.y, shadowRadius);
  shadow.addColorStop(0, `${look.shadow}88`);
  shadow.addColorStop(.6, `${look.shadow}58`);
  shadow.addColorStop(1, `${look.shadow}00`);
  context.globalAlpha = look.shadowOpacity;
  context.fillStyle = shadow;
  context.fillRect(center.x - shadowRadius, center.y - shadowRadius, shadowRadius * 2, shadowRadius * 2);
  context.restore();

  context.save();
  context.strokeStyle = look.liner;
  context.globalAlpha = look.linerOpacity;
  context.lineCap = "round";
  context.lineJoin = "round";
  const linerSteps = 18;
  for (let index = 0; index < linerSteps; index += 1) {
    const startProgress = index / linerSteps;
    const endProgress = (index + 1) / linerSteps;
    const start = sampleUpper(startProgress);
    const end = sampleUpper(endProgress);
    const progress = (startProgress + endProgress) * .5;
    context.lineWidth = Math.max(.7, width * (.009 + (1 - progress) * .025) * look.linerThickness);
    context.beginPath();
    context.moveTo(start.x, start.y);
    context.lineTo(end.x, end.y);
    context.stroke();
  }
  const eyeAxis = { x: (outer.x - inner.x) / width, y: (outer.y - inner.y) / width };
  const wingLength = width * look.wingLength;
  const wing = {
    x: outer.x + eyeAxis.x * wingLength + lift.x * width * look.wingLift,
    y: outer.y + eyeAxis.y * wingLength + lift.y * width * look.wingLift,
  };
  context.lineWidth = Math.max(.7, width * .012 * look.linerThickness);
  context.beginPath();
  context.moveTo(sampleUpper(.1).x, sampleUpper(.1).y);
  context.quadraticCurveTo(
    outer.x + eyeAxis.x * wingLength * .45 + lift.x * width * look.wingLift * .7,
    outer.y + eyeAxis.y * wingLength * .45 + lift.y * width * look.wingLift * .7,
    wing.x,
    wing.y,
  );
  context.stroke();
  context.restore();

  context.save();
  context.strokeStyle = look.liner;
  context.globalAlpha = look.lashOpacity;
  context.lineWidth = Math.max(.8, width * .014);
  context.lineCap = "round";
  for (let index = 0; index < look.lashCount; index += 1) {
    const progress = .08 + (index / Math.max(1, look.lashCount - 1)) * .84;
    const root = sampleUpper(progress);
    const length = width * look.lashLength * (.75 + Math.sin(progress * Math.PI) * .35);
    const splay = width * (1 - progress) * .08;
    context.beginPath();
    context.moveTo(root.x, root.y);
    context.quadraticCurveTo(
      root.x + lift.x * length * .55 - axis.x * splay * .45,
      root.y + lift.y * length * .55 - axis.y * splay * .45,
      root.x + lift.x * length - axis.x * splay,
      root.y + lift.y * length - axis.y * splay,
    );
    context.stroke();
  }
  context.restore();
}

function paintContour(look) {
  const leftEye = midpoint(pointAt(33), pointAt(133));
  const rightEye = midpoint(pointAt(362), pointAt(263));
  const eyeDistance = distance(leftEye, rightEye);
  const faceWidth = distance(pointAt(234), pointAt(454));
  if (eyeDistance < 2 || faceWidth < 2) return;

  const faceAngle = Math.atan2(rightEye.y - leftEye.y, rightEye.x - leftEye.x);
  const faceCenter = midpoint(leftEye, rightEye);
  const faceBottom = pointAt(152);
  const faceDown = { x: faceBottom.x - faceCenter.x, y: faceBottom.y - faceCenter.y };
  const faceDownLength = Math.hypot(faceDown.x, faceDown.y) || 1;
  faceDown.x /= faceDownLength;
  faceDown.y /= faceDownLength;

  for (const [cheekIndex, mouthIndex, direction] of [[234, 61, -1], [454, 291, 1]]) {
    const cheek = pointAt(cheekIndex);
    const mouthCorner = pointAt(mouthIndex);
    const cheekLength = distance(cheek, mouthCorner);
    const center = {
      x: cheek.x + (mouthCorner.x - cheek.x) * .52 + faceDown.x * eyeDistance * .1,
      y: cheek.y + (mouthCorner.y - cheek.y) * .52 + faceDown.y * eyeDistance * .1,
    };
    const radiusX = Math.max(cheekLength * .62, eyeDistance * .24);
    const radiusY = eyeDistance * .15;
    context.save();
    context.translate(center.x, center.y);
    context.rotate(Math.atan2(mouthCorner.y - cheek.y, mouthCorner.x - cheek.x));
    context.scale(1, radiusY / radiusX);
    const contour = context.createRadialGradient(0, 0, radiusX * .05, 0, 0, radiusX);
    contour.addColorStop(0, "#9a806f30");
    contour.addColorStop(.36, "#9a806f22");
    contour.addColorStop(.72, "#9a806f10");
    contour.addColorStop(1, "#80665d00");
    context.globalAlpha = look.contourOpacity;
    context.globalCompositeOperation = "multiply";
    context.fillStyle = contour;
    context.beginPath();
    context.ellipse(0, 0, radiusX, radiusX, 0, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  const bridgeTop = pointAt(168);
  const bridgeBottom = pointAt(1);
  const bridgeLength = distance(bridgeTop, bridgeBottom);
  if (bridgeLength < 2) return;
  const bridgeAngle = Math.atan2(bridgeBottom.y - bridgeTop.y, bridgeBottom.x - bridgeTop.x);
  const bridgeNormal = { x: -Math.sin(bridgeAngle), y: Math.cos(bridgeAngle) };
  const noseWidth = Math.max(distance(pointAt(98), pointAt(327)), faceWidth * .045);
  const noseRadiusX = Math.max(noseWidth * .18, eyeDistance * .018);
  const noseRadiusY = bridgeLength * .47;
  for (const direction of [-1, 1]) {
    const bridgeCenter = {
      x: bridgeTop.x + (bridgeBottom.x - bridgeTop.x) * .55,
      y: bridgeTop.y + (bridgeBottom.y - bridgeTop.y) * .55,
    };
    const center = {
      x: bridgeCenter.x + bridgeNormal.x * noseWidth * direction * .42,
      y: bridgeCenter.y + bridgeNormal.y * noseWidth * direction * .42,
    };
    context.save();
    context.translate(center.x, center.y);
    context.rotate(bridgeAngle);
    context.scale(1, noseRadiusX / noseRadiusY);
    const contour = context.createRadialGradient(0, 0, noseRadiusY * .05, 0, 0, noseRadiusY);
    contour.addColorStop(0, "#9a806f18");
    contour.addColorStop(.42, "#9a806f0c");
    contour.addColorStop(1, "#80665d00");
    context.globalAlpha = look.contourOpacity * .2;
    context.globalCompositeOperation = "multiply";
    context.fillStyle = contour;
    context.beginPath();
    context.ellipse(0, 0, noseRadiusY, noseRadiusY, 0, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }
}

function paintMakeup(look) {
  paintBase(look);
  paintContour(look);
  paintBrows(look);

  const eyelinerOffset = makeupOffset("eyeliner");
  for (const eye of eyeDetails) paintEye(eye, look, eyelinerOffset);

  const leftEye = midpoint(pointAt(33), pointAt(133));
  const rightEye = midpoint(pointAt(362), pointAt(263));
  const eyeDistance = distance(leftEye, rightEye);
  const faceWidth = distance(pointAt(234), pointAt(454));
  const faceAxisAngle = Math.atan2(rightEye.y - leftEye.y, rightEye.x - leftEye.x);
  const mouthCorners = [pointAt(61), pointAt(291)];
  const outerEyeCorners = [pointAt(33), pointAt(263)];
  for (const [side, direction] of [[0, -1], [1, 1]]) {
    const anchor = outerEyeCorners[side];
    const mouthCorner = mouthCorners[side];
    const center = {
      x: anchor.x + (mouthCorner.x - anchor.x) * look.blushPosition,
      y: anchor.y + (mouthCorner.y - anchor.y) * look.blushPosition,
    };
    const outward = direction * look.blushOutward * faceWidth;
    center.x += Math.cos(faceAxisAngle) * outward;
    center.y += Math.sin(faceAxisAngle) * outward;
    const radiusX = eyeDistance * look.blushRadiusX;
    const radiusY = eyeDistance * look.blushRadiusY;
    const angle = faceAxisAngle - direction * look.blushSweep;
    context.save();
    context.translate(center.x, center.y);
    context.rotate(angle);
    context.scale(radiusX, radiusY);
    const blush = context.createRadialGradient(0, 0, .025, 0, 0, 1);
    blush.addColorStop(0, `${look.blush}40`);
    blush.addColorStop(.42, `${look.blush}2a`);
    blush.addColorStop(.78, `${look.blush}0d`);
    blush.addColorStop(1, `${look.blush}00`);
    context.globalAlpha = look.blushOpacity;
    context.globalCompositeOperation = "soft-light";
    context.fillStyle = blush;
    context.beginPath();
    context.arc(0, 0, 1, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  const lipOffset = makeupOffset("lip");
  const atLip = (index) => offsetPointAt(index, lipOffset);
  const outer = lipOuter.map(atLip);
  const inner = lipInner.map(atLip);
  const lipCenter = midpoint(atLip(13), atLip(14));
  const lipWidth = distance(atLip(61), atLip(291));
  context.save();
  context.beginPath();
  context.moveTo(outer[0].x, outer[0].y);
  outer.slice(1).forEach((point) => context.lineTo(point.x, point.y));
  context.closePath();
  context.moveTo(inner[0].x, inner[0].y);
  inner.slice(1).forEach((point) => context.lineTo(point.x, point.y));
  context.closePath();
  context.clip("evenodd");
  context.globalAlpha = look.lipOpacity;
  context.globalCompositeOperation = "multiply";
  const lipColor = context.createLinearGradient(lipCenter.x, lipCenter.y - lipWidth * .16, lipCenter.x, lipCenter.y + lipWidth * .16);
  lipColor.addColorStop(0, `${look.lip}bc`);
  lipColor.addColorStop(.55, `${look.lip}e0`);
  lipColor.addColorStop(1, `${look.lip}a8`);
  context.fillStyle = lipColor;
  context.fillRect(lipCenter.x - lipWidth * .6, lipCenter.y - lipWidth * .3, lipWidth * 1.2, lipWidth * .6);
  context.globalCompositeOperation = "screen";
  context.globalAlpha = .12;
  const lipHighlight = context.createRadialGradient(lipCenter.x, lipCenter.y + lipWidth * .025, 0, lipCenter.x, lipCenter.y + lipWidth * .025, lipWidth * .16);
  lipHighlight.addColorStop(0, "#fff4ed");
  lipHighlight.addColorStop(1, "rgba(255,244,237,0)");
  context.fillStyle = lipHighlight;
  context.fillRect(lipCenter.x - lipWidth * .2, lipCenter.y - lipWidth * .15, lipWidth * .4, lipWidth * .3);
  context.restore();
}

function drawPreview() {
  if (!imageBitmap) return;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(imageBitmap, 0, 0, canvas.width, canvas.height);
  if (!isComparing && landmarks) paintMakeup(selectedLook);
}

function setStatus(message, isError = false) {
  statusText.textContent = message;
  stageStatus.classList.toggle("status-error", isError);
  stageStatus.hidden = false;
}

async function createLandmarker() {
  if (!landmarkerPromise) {
    landmarkerPromise = (async () => {
      const vision = await import(moduleUrl);
      const fileset = await vision.FilesetResolver.forVisionTasks(wasmUrl);
      const options = {
        baseOptions: { modelAssetPath: modelUrl, delegate: "GPU" },
        runningMode: "IMAGE",
        numFaces: 1,
        minFaceDetectionConfidence: .45,
        minFacePresenceConfidence: .45,
      };
      try {
        return await vision.FaceLandmarker.createFromOptions(fileset, options);
      } catch {
        options.baseOptions.delegate = "CPU";
        return vision.FaceLandmarker.createFromOptions(fileset, options);
      }
    })();
  }
  return landmarkerPromise;
}

async function loadPhoto(file) {
  if (!file || !file.type.startsWith("image/")) {
    setStatus("请选择 JPG、PNG 或 WEBP 图片", true);
    return;
  }
  if (file.size > 15 * 1024 * 1024) {
    setStatus("图片太大，请选择 15 MB 以内的照片", true);
    return;
  }
  const request = ++photoGeneration;
  for (const id of ["eyeliner-x", "eyeliner-y", "lip-x", "lip-y"]) {
    document.querySelector(`#${id}`).value = "0";
  }
  loadingState.hidden = false;
  emptyState.hidden = true;
  stage.classList.add("has-image");
  stageStatus.hidden = true;
  detailControls.hidden = true;
  faceMeasurements = null;
  landmarks = null;
  isComparing = false;
  compareButton.setAttribute("aria-pressed", "false");
  compareButton.disabled = true;

  try {
    const nextBitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    if (request !== photoGeneration) {
      nextBitmap.close();
      return;
    }
    if (imageBitmap) imageBitmap.close();
    imageBitmap = nextBitmap;
    const ratio = Math.min(1, 1600 / Math.max(imageBitmap.width, imageBitmap.height));
    canvas.width = Math.round(imageBitmap.width * ratio);
    canvas.height = Math.round(imageBitmap.height * ratio);
    drawPreview();
    document.querySelector("#remove-button").hidden = false;
    replaceButton.hidden = false;
    compareButton.disabled = false;
    setStatus("正在识别人脸五官…");
    loadingState.hidden = false;

    try {
      const landmarker = await createLandmarker();
      if (request !== photoGeneration) return;
      const result = landmarker.detect(imageBitmap);
      if (!result.faceLandmarks || result.faceLandmarks.length === 0) {
        loadingState.hidden = true;
        previewHint.textContent = "未检测到人脸，未叠加妆效；请尝试光线更好、正面清晰的照片。";
        setStatus("未检测到清晰人脸，未应用妆效", true);
        document.querySelector("#feature-title").textContent = "未检测到人脸";
        document.querySelector("#feature-copy").textContent = "请上传光线充足、正面清晰且五官无遮挡的照片，再自动识别定位。";
        return;
      }
      landmarks = result.faceLandmarks[0];
      analyzeFace(landmarks);
      loadingState.hidden = true;
      detailControls.hidden = false;
      previewHint.textContent = "已根据脸部关键点生成试妆效果";
      setStatus("已识别人脸 · 妆效已上脸");
      drawPreview();
    } catch (error) {
      if (request !== photoGeneration) return;
      landmarkerPromise = null;
      loadingState.hidden = true;
      detailControls.hidden = true;
      previewHint.textContent = "自动识别未完成，照片保持原样；请检查网络后重试。";
      setStatus("人脸识别资源加载失败，未应用妆效", true);
      document.querySelector("#feature-title").textContent = "识别资源加载失败";
      document.querySelector("#feature-copy").textContent =
        `照片仍在本机显示，但未叠加妆效。请检查网络连接后重新上传；${error?.message || "人脸识别模型无法加载"}`;
    }
  } catch (error) {
    if (request !== photoGeneration) return;
    loadingState.hidden = true;
    emptyState.hidden = false;
    detailControls.hidden = true;
    stage.classList.remove("has-image");
    setStatus(`照片读取失败：${error?.message || "请换一张图片再试"}`, true);
  }
}

function resetPhoto() {
  photoGeneration += 1;
  if (imageBitmap) imageBitmap.close();
  imageBitmap = null;
  landmarks = null;
  faceMeasurements = null;
  canvas.width = 0;
  canvas.height = 0;
  photoInput.value = "";
  stage.classList.remove("has-image");
  emptyState.hidden = false;
  loadingState.hidden = true;
  stageStatus.hidden = true;
  detailControls.hidden = true;
  removeButton.hidden = true;
  replaceButton.hidden = true;
  compareButton.disabled = true;
  isComparing = false;
  updateFeatureNote();
}

photoInput.addEventListener("change", (event) => {
  const [file] = event.target.files || [];
  loadPhoto(file);
});

photoInput.addEventListener("click", () => {
  photoInput.value = "";
});

removeButton.addEventListener("click", resetPhoto);
replaceButton.addEventListener("click", () => photoInput.click());

compareButton.addEventListener("click", () => {
  if (!imageBitmap) return;
  isComparing = !isComparing;
  compareButton.setAttribute("aria-pressed", String(isComparing));
  previewHint.textContent = isComparing ? "正在查看原图" : "已恢复妆效预览";
  drawPreview();
});

for (const id of ["eyeliner-x", "eyeliner-y", "lip-x", "lip-y"]) {
  document.querySelector(`#${id}`).addEventListener("input", drawPreview);
}

for (const eventName of ["dragenter", "dragover"]) {
  stage.addEventListener(eventName, (event) => {
    event.preventDefault();
    stage.classList.add("dragging");
  });
}
for (const eventName of ["dragleave", "drop"]) {
  stage.addEventListener(eventName, (event) => {
    event.preventDefault();
    stage.classList.remove("dragging");
  });
}
stage.addEventListener("drop", (event) => {
  const [file] = event.dataTransfer?.files || [];
  if (file) loadPhoto(file);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && imageBitmap) resetPhoto();
});

if (typeof createImageBitmap !== "function") {
  document.querySelector(".upload-limit").textContent = "当前浏览器不支持图片预览，请使用新版 Chrome、Edge 或 Firefox。";
  photoInput.disabled = true;
}

renderLookCards();
updateFeatureNote();

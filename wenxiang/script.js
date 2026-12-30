const ritualWorld = document.querySelector("#ritual-world");
const ritualScenes = [...document.querySelectorAll(".ritual-scene")];
const ritualChoices = [...document.querySelectorAll("[data-enter-scene]")];
const returnTable = document.querySelector("#return-table");
const worldCaption = document.querySelector("#world-caption");

const sceneIds = {
  threshold: "threshold-scene",
  answer: "answer-scene",
  coins: "coin-scene",
  result: "result-scene"
};

const sceneCaptions = {
  threshold: "案上有两件物，选一件靠近。",
  answer: "别急着问。先把心里的杂音放下。",
  coins: "每一次落币，都会成为一爻。",
  result: "卦已经落在纸上，慢慢读。"
};

function setScene(name) {
  ritualWorld.dataset.scene = name;
  document.getElementById(sceneIds[name]).scrollTop = 0;
  ritualWorld.scrollLeft = ritualWorld.scrollTop = 0;
  ritualScenes.forEach((scene) => scene.classList.toggle("is-active", scene.id === sceneIds[name]));
  worldCaption.textContent = sceneCaptions[name];
  if (name === "threshold") hide(returnTable);
  else reveal(returnTable);
  if (name === "threshold" && lastChoice) lastChoice.focus({preventScroll:true});
  if (name !== "threshold") {
    const title = document.getElementById(sceneIds[name]).querySelector("h2");
    title.setAttribute("tabindex", "-1");
    title.focus({preventScroll:true});
  }
  if (name === "coins") {
    if (!coinRenderer && !threeCoinsReady && !(window.WenxiangMini && window.WenxiangMini.flat)) initThreeCoins();
    fitTray();
    if (threeCoinsReady) resizeThreeCoins();
    else if (window.WenxiangMini) window.WenxiangMini.useFlatCoins();
    else SpaceUI.graphicsFailure();
  } else {
    stopCoinFrames();
  }
}

let lastChoice;
ritualChoices.forEach((choice) => {
  choice.addEventListener("click", () => {
    lastChoice = choice;
    const target = choice.dataset.enterScene;
    if (target === "answer") resetAnswer.click();
    if (target === "coins") resetCasting();
    setScene(target);
  });
});

returnTable.addEventListener("click", () => {
  resetAnswer.click();
  resetCasting();
  setScene("threshold");
});

const answers = [
  "先别急着证明自己，先把真正想要的东西说清楚。",
  "答案不是向前冲，而是把手里这件事做完。",
  "打开备忘录，写下手头这件事的一个已知事实。",
  "把刚才想到的一个步骤，放进今天的日程。",
  "把问题缩小一半，路会自己亮出来。",
  "此刻最重要的不是选择，而是停止反复改题。",
  "先退一步，看看是谁在替你着急。",
  "不要用完美的计划拖延一个粗糙的开始。",
  "有些门不是推开的，是等风停后才看见没锁。",
  "如果这件事需要勇气，答案偏向于做；如果只需要惯性，答案偏向于停。",
  "把判断交给三天后的自己，再看一次。",
  "先保留余地。真正的机会通常不怕多等一个夜晚。",
  "问题里最刺眼的词，就是这次的钥匙。",
  "别人给你的答案只能做灯，不能替你走路。",
  "此事可试，但要留下回头路。",
  "你需要的不是更多信息，而是一个清楚的边界。",
  "若心里发紧，先不答应；若心里变宽，可以靠近。",
  "放下手机，去窗边看看远处，再回来继续。",
  "结果未必马上出现，但今天的第一步可以很小。",
  "先看代价，再看愿望。",
  "把旧承诺清掉一点，新答案才有地方落下。",
  "真正的问题不是能不能，而是你愿意为它换掉什么。",
  "此刻宜慢，慢不是拒绝，是给判断留氧气。",
  "答案在关系里，不在单独的一句话里。"
];

const startAnswer = document.querySelector("#start-answer");
const openAnswer = document.querySelector("#open-answer");
const resetAnswer = document.querySelector("#reset-answer");
const answerTitle = document.querySelector("#answer-title");
const answerCopy = document.querySelector("#answer-stage-copy");
const breathOrb = document.querySelector("#breath-orb");
const breathNumber = document.querySelector("#breath-number");
const breathLabel = document.querySelector("#breath-label");
const book = document.querySelector("#book");
const answerText = document.querySelector("#answer-text");

let answerTimer = null;
let audioContext = null;
let masterVolume = null;
const soundSwitch = document.querySelector(".sound-switch");
soundSwitch.addEventListener("click", () => {
  const on = soundSwitch.getAttribute("aria-pressed") !== "true";
  soundSwitch.setAttribute("aria-pressed", String(on));
  soundSwitch.title = on ? "关闭音效" : "开启音效";
  if (masterVolume) masterVolume.gain.setTargetAtTime(on ? 1 : 0, audioContext.currentTime, .012);
});
let whiteNoiseSource = null;
let whiteNoiseGain = null;
let whiteNoiseHighpass = null;
let whiteNoiseLowpass = null;
let pageTurnSources = [];
let pageTurnSoundToken = 0;
let bookMotionTimer = null;

function reveal(element) {
  element.classList.remove("is-hidden");
}

function hide(element) {
  element.classList.add("is-hidden");
}

function escapeHtml(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

function getAudioContext() {
  if (!audioContext) {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (Context) {
      audioContext = new Context();
      masterVolume = audioContext.createGain();
      masterVolume.gain.value = soundSwitch.getAttribute("aria-pressed") === "true" ? 1 : 0;
      masterVolume.connect(audioContext.destination);
    }
  }
  return audioContext;
}

function stopWhiteNoise(fadeSeconds = 0.6) {
  delete breathOrb.dataset.soundPhase;
  if (!whiteNoiseSource || !whiteNoiseGain || !audioContext) return;
  const source = whiteNoiseSource;
  const gain = whiteNoiseGain;
  const now = audioContext.currentTime;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.001), now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + fadeSeconds);
  source.stop(now + fadeSeconds + 0.05);
  whiteNoiseSource = null;
  whiteNoiseGain = null;
  whiteNoiseHighpass = null;
  whiteNoiseLowpass = null;
}

function setBreathNoisePhase(phase) {
  breathOrb.dataset.soundPhase = phase;
  if (!audioContext || !whiteNoiseGain || !whiteNoiseHighpass || !whiteNoiseLowpass) return;

  // Shape filtered air into a soft intake, a quiet pause and a longer outward sigh.
  const now = audioContext.currentTime;
  function sweep(param, points) {
    const value = Math.max(.0001, param.value);
    param.cancelScheduledValues(now);
    param.setValueAtTime(value, now);
    for (const [delay, target] of points) param.exponentialRampToValueAtTime(target, now + delay);
  }
  const [low, high, volume] = {
    inhale: [[[.12, 280], [1.35, 680], [1.95, 360]], [[.14, 1850], [1.25, 3900], [1.95, 1650]],
      [[.14, .034], [.56, .056], [1.22, .062], [1.68, .038], [1.98, .002]]],
    hold: [[[.16, 90]], [[.16, 550]], [[.15, .003]]],
    exhale: [[[.15, 200], [2.95, 80]], [[.16, 2200], [1.9, 1550], [2.98, 640]],
      [[.18, .064], [.55, .072], [1.8, .045], [2.5, .019], [2.98, .001]]]
  }[phase];
  sweep(whiteNoiseHighpass.frequency, low);
  sweep(whiteNoiseLowpass.frequency, high);
  sweep(whiteNoiseGain.gain, volume);
}

function startWhiteNoise() {
  const ctx = getAudioContext();
  if (!ctx) return;
  stopWhiteNoise(0.05);
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 6, ctx.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let index = 0; index < samples.length; index += 1) {
    samples[index] = Math.random() * 2 - 1;
  }
  const source = ctx.createBufferSource();
  const highpass = ctx.createBiquadFilter();
  const lowpass = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = buffer;
  source.loop = true;
  highpass.type = "highpass";
  highpass.frequency.setValueAtTime(220, ctx.currentTime);
  highpass.Q.setValueAtTime(0.52, ctx.currentTime);
  lowpass.type = "lowpass";
  lowpass.frequency.setValueAtTime(1250, ctx.currentTime);
  lowpass.Q.setValueAtTime(0.48, ctx.currentTime);
  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  source.connect(highpass);
  highpass.connect(lowpass);
  lowpass.connect(gain);
  gain.connect(masterVolume);
  whiteNoiseSource = source;
  whiteNoiseGain = gain;
  whiteNoiseHighpass = highpass;
  whiteNoiseLowpass = lowpass;
  source.start();
}

function stopPageTurnSound() {
  pageTurnSoundToken += 1;
  pageTurnSources.forEach((source) => {
    try {
      source.stop();
    } catch (error) {
      // A source may already have reached its scheduled stop time.
    }
  });
  pageTurnSources = [];
  delete book.dataset.pageSound;
}

async function playPageTurnSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  stopPageTurnSound();
  const token = pageTurnSoundToken;
  book.dataset.pageSound = "playing";

  const buffer = ctx.createBuffer(1, Math.round(ctx.sampleRate * 2.4), ctx.sampleRate);
  const samples = buffer.getChannelData(0);
  let previous = 0;
  for (let index = 0; index < samples.length; index += 1) {
    previous = previous * 0.38 + (Math.random() * 2 - 1) * 0.62;
    samples[index] = previous;
  }

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.82, ctx.currentTime);
  master.connect(masterVolume);
  const startAt = ctx.currentTime + 0.025;

  const scheduleRustle = ({ delay, duration, from, to, gainValue, panFrom, panTo, type = "bandpass", q = 0.62 }) => {
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const begins = startAt + delay;
    const ends = begins + duration;

    source.buffer = buffer;
    source.playbackRate.setValueAtTime(0.92 + Math.random() * 0.16, begins);
    filter.type = type;
    filter.Q.setValueAtTime(q, begins);
    filter.frequency.setValueAtTime(from, begins);
    filter.frequency.exponentialRampToValueAtTime(to, ends);
    gain.gain.setValueAtTime(0.0001, begins);
    gain.gain.exponentialRampToValueAtTime(gainValue, begins + duration * 0.2);
    gain.gain.exponentialRampToValueAtTime(Math.max(gainValue * 0.62, 0.0002), begins + duration * 0.58);
    gain.gain.exponentialRampToValueAtTime(0.0001, ends);

    source.connect(filter);
    filter.connect(gain);
    if (panner) {
      panner.pan.setValueAtTime(panFrom, begins);
      panner.pan.linearRampToValueAtTime(panTo, ends);
      gain.connect(panner);
      panner.connect(master);
    } else {
      gain.connect(master);
    }

    pageTurnSources.push(source);
    source.onended = () => {
      pageTurnSources = pageTurnSources.filter((item) => item !== source);
      if (token === pageTurnSoundToken && pageTurnSources.length === 0) delete book.dataset.pageSound;
    };
    source.start(begins, Math.random() * 0.14);
    source.stop(ends + 0.02);
  };

  scheduleRustle({ delay: 0, duration: 0.74, from: 620, to: 1850, gainValue: 0.042, panFrom: 0.52, panTo: -0.18, q: 0.54 });
  scheduleRustle({ delay: 0.48, duration: 0.56, from: 1350, to: 3300, gainValue: 0.024, panFrom: 0.42, panTo: -0.52 });
  scheduleRustle({ delay: 0.74, duration: 0.58, from: 1650, to: 3600, gainValue: 0.022, panFrom: 0.38, panTo: -0.58 });
  scheduleRustle({ delay: 1.01, duration: 0.64, from: 1850, to: 3050, gainValue: 0.025, panFrom: 0.44, panTo: -0.62 });
  scheduleRustle({
    delay: 1.62,
    duration: 0.18,
    from: 480,
    to: 190,
    gainValue: 0.032,
    panFrom: -0.34,
    panTo: -0.12,
    type: "lowpass",
    q: 0.7
  });
}

function stopAnswerTimers() {
  if (answerTimer) window.clearInterval(answerTimer);
  answerTimer = null;
}

const skipAnswer = document.querySelector("#skip-answer");
function readyToOpen() {
  stopAnswerTimers();
  stopWhiteNoise(.08);
  breathOrb.classList.remove("is-breathing");
  book.parentElement.classList.remove("during-breath");
  breathNumber.textContent = "3";
  breathLabel.textContent = "遍";
  answerTitle.textContent = "默念三遍你的问题";
  answerCopy.textContent = "一次只问一件事，想清楚就翻开。";
  worldCaption.textContent = "同一个问题，在心里清楚地说三遍。";
  hide(startAnswer);
  reveal(openAnswer);
  skipAnswer.textContent = "直接看答案";
}
startAnswer.addEventListener("click", () => {
  hide(startAnswer);
  skipAnswer.textContent = "跳过呼吸";
  try {
    const ctx = getAudioContext();
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
  } catch (_) { /* Silent breathing remains available when audio is blocked. */ }

  stopAnswerTimers();
  stopPageTurnSound();
  if (bookMotionTimer) window.clearTimeout(bookMotionTimer);
  startAnswer.disabled = true;
  hide(openAnswer);
  hide(resetAnswer);
  book.classList.remove("is-open");
  answerText.textContent = "放松片刻，翻开一页日常启发。";
  breathOrb.classList.remove("is-breathing");
  void breathOrb.offsetWidth;
  breathOrb.classList.add("is-breathing");
  book.parentElement.classList.add("during-breath");
  breathOrb.style.setProperty("--progress", "360deg");
  try { startWhiteNoise(); } catch (_) { /* Audio is optional. */ }

  const cues = [
    ["inhale", "吸气", 2, "轻轻吸一口气，跟着光环向外。"],
    ["hold", "停一停", 1, "放松肩膀，稍停一拍。"],
    ["exhale", "呼气", 3, "慢慢呼出来，让肩膀落下。"]
  ];
  const start = performance.now();
  let lastPhase = "";
  function tick() {
    const elapsed = (performance.now() - start) / 1000;
    if (elapsed >= 12) return readyToOpen();
    let t = elapsed % 6;
    for (const [phase, label, duration, copy] of cues) {
      if (t >= duration) { t -= duration; continue; }
      if (phase !== lastPhase) {
        lastPhase = phase;
        answerTitle.textContent = elapsed < 6 ? "第一轮呼吸" : "第二轮呼吸";
        breathLabel.textContent = label;
        answerCopy.textContent = copy;
        worldCaption.textContent = label + "，" + duration + " 秒";
        setBreathNoisePhase(phase);
      }
      const remaining = String(Math.ceil(duration - t));
      if (breathNumber.textContent !== remaining) breathNumber.textContent = remaining;
      breathOrb.style.setProperty("--progress", 360 * (1 - t / duration) + "deg");
      break;
    }
  }
  tick();
  answerTimer = window.setInterval(tick, 50);
});

function finishBook(instant) {
  if (bookMotionTimer) clearTimeout(bookMotionTimer);
  bookMotionTimer = null;
  if (instant) {
    stopPageTurnSound();
    book.classList.add("instant");
  }
  delete book.dataset.motion;
  hide(skipAnswer);
  reveal(resetAnswer);
}
function openBook(instant) {
  if (book.classList.contains("is-open")) return;
  hide(startAnswer);
  breathOrb.classList.add("is-hidden");
  const page = Math.floor(Math.random() * answers.length);
  answerText.textContent = answers[page];
  book.querySelector(".page-number").textContent = String(page + 1).padStart(2, "0");
  if (!instant) playPageTurnSound().catch(() => {});
  book.classList.toggle("instant", instant);
  skipAnswer.textContent = "跳过翻页";
  book.classList.remove("is-open");
  void book.offsetWidth;
  book.dataset.motion = "opening";
  book.querySelector(".book-spread").setAttribute("aria-hidden","false");
  book.classList.add("is-open");
  answerTitle.textContent = "今天，读到这一句";
  answerCopy.textContent = "翻开书签，看看今天可以做什么。";
  worldCaption.textContent = "把一句启发，变成今天可以完成的一件事。";
  hide(openAnswer);
  hide(resetAnswer);
  const motionDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 120 : 2180;
  if (instant) finishBook(true);
  else bookMotionTimer = window.setTimeout(() => finishBook(false), motionDuration);
}
openAnswer.addEventListener("click", () => openBook(false));
skipAnswer.addEventListener("click", () => {
  if (answerTimer !== null) readyToOpen();
  else if (book.classList.contains("is-open")) finishBook(true);
  else openBook(true);
});

resetAnswer.addEventListener("click", () => {
  reveal(skipAnswer);
  skipAnswer.textContent = "直接看答案";
  breathOrb.classList.remove("is-hidden", "is-breathing");
  book.parentElement.classList.remove("during-breath");
  book.classList.remove("instant");
  book.querySelector(".book-spread").setAttribute("aria-hidden","true");
  stopAnswerTimers();
  stopWhiteNoise(0.15);
  stopPageTurnSound();
  if (bookMotionTimer) window.clearTimeout(bookMotionTimer);
  bookMotionTimer = null;
  delete book.dataset.motion;
  book.classList.remove("is-open");
  answerText.textContent = "把问题放轻，答案会从缝隙里浮上来。";
  breathNumber.textContent = "12";
  breathLabel.textContent = "准备";
  breathOrb.style.setProperty("--progress", "360deg");
  answerTitle.textContent = "先让呼吸慢下来";
  answerCopy.textContent = "两轮呼吸，每轮吸 2 秒、停 1 秒、呼 3 秒。";
  worldCaption.textContent = "别急着问。先把心里的杂音放下。";
  reveal(startAnswer);
  startAnswer.disabled = false;
  hide(openAnswer);
  hide(resetAnswer);
});

const trigramMeta = {
  "111": { name: "乾", image: "天", virtue: "健" },
  "110": { name: "兑", image: "泽", virtue: "悦" },
  "101": { name: "离", image: "火", virtue: "明" },
  "100": { name: "震", image: "雷", virtue: "动" },
  "011": { name: "巽", image: "风", virtue: "入" },
  "010": { name: "坎", image: "水", virtue: "险" },
  "001": { name: "艮", image: "山", virtue: "止" },
  "000": { name: "坤", image: "地", virtue: "顺" }
};

const hexTable = {
  "乾": {
    "乾": [1, "乾为天"],
    "兑": [10, "天泽履"],
    "离": [13, "天火同人"],
    "震": [25, "天雷无妄"],
    "巽": [44, "天风姤"],
    "坎": [6, "天水讼"],
    "艮": [33, "天山遯"],
    "坤": [12, "天地否"]
  },
  "兑": {
    "乾": [43, "泽天夬"],
    "兑": [58, "兑为泽"],
    "离": [49, "泽火革"],
    "震": [17, "泽雷随"],
    "巽": [28, "泽风大过"],
    "坎": [47, "泽水困"],
    "艮": [31, "泽山咸"],
    "坤": [45, "泽地萃"]
  },
  "离": {
    "乾": [14, "火天大有"],
    "兑": [38, "火泽睽"],
    "离": [30, "离为火"],
    "震": [21, "火雷噬嗑"],
    "巽": [50, "火风鼎"],
    "坎": [64, "火水未济"],
    "艮": [56, "火山旅"],
    "坤": [35, "火地晋"]
  },
  "震": {
    "乾": [34, "雷天大壮"],
    "兑": [54, "雷泽归妹"],
    "离": [55, "雷火丰"],
    "震": [51, "震为雷"],
    "巽": [32, "雷风恒"],
    "坎": [40, "雷水解"],
    "艮": [62, "雷山小过"],
    "坤": [16, "雷地豫"]
  },
  "巽": {
    "乾": [9, "风天小畜"],
    "兑": [61, "风泽中孚"],
    "离": [37, "风火家人"],
    "震": [42, "风雷益"],
    "巽": [57, "巽为风"],
    "坎": [59, "风水涣"],
    "艮": [53, "风山渐"],
    "坤": [20, "风地观"]
  },
  "坎": {
    "乾": [5, "水天需"],
    "兑": [60, "水泽节"],
    "离": [63, "水火既济"],
    "震": [3, "水雷屯"],
    "巽": [48, "水风井"],
    "坎": [29, "坎为水"],
    "艮": [39, "水山蹇"],
    "坤": [8, "水地比"]
  },
  "艮": {
    "乾": [26, "山天大畜"],
    "兑": [41, "山泽损"],
    "离": [22, "山火贲"],
    "震": [27, "山雷颐"],
    "巽": [18, "山风蛊"],
    "坎": [4, "山水蒙"],
    "艮": [52, "艮为山"],
    "坤": [23, "山地剥"]
  },
  "坤": {
    "乾": [11, "地天泰"],
    "兑": [19, "地泽临"],
    "离": [36, "地火明夷"],
    "震": [24, "地雷复"],
    "巽": [46, "地风升"],
    "坎": [7, "地水师"],
    "艮": [15, "地山谦"],
    "坤": [2, "坤为地"]
  }
};

const hexKeywords = {
  1: "刚健、创造、主动",
  2: "承载、顺势、厚积",
  3: "初创、艰难、蓄势",
  4: "启蒙、求教、去疑",
  5: "等待、滋养、蓄锐",
  6: "争执、边界、慎辩",
  7: "组织、纪律、统御",
  8: "亲比、合作、归属",
  9: "小畜、蓄养、暂缓",
  10: "履行、谨慎、礼法",
  11: "通达、交泰、顺行",
  12: "闭塞、阻隔、守正",
  13: "同道、协作、公开",
  14: "大有、资源、明盛",
  15: "谦退、节制、蓄德",
  16: "预备、鼓舞、顺势",
  17: "跟随、适应、响应",
  18: "整饬、修旧、去腐",
  19: "临近、监督、成长",
  20: "观察、审视、示范",
  21: "清障、咬合、决断",
  22: "文饰、礼仪、成形",
  23: "剥落、削弱、止损",
  24: "复归、转机、重启",
  25: "无妄、真诚、止妄",
  26: "大畜、积累、约束",
  27: "养育、口实、自养",
  28: "过载、突破、非常",
  29: "险陷、反复、试炼",
  30: "光明、依附、辨明",
  31: "感应、吸引、互通",
  32: "恒久、节奏、守常",
  33: "退避、保存、远害",
  34: "强盛、克制、壮行",
  35: "晋升、前进、受赏",
  36: "藏明、低调、守光",
  37: "家人、秩序、内务",
  38: "分歧、异中求同",
  39: "阻难、绕行、求援",
  40: "解除、松绑、舒展",
  41: "减损、取舍、修身",
  42: "增益、助力、扩张",
  43: "决断、宣告、去阴",
  44: "相遇、诱因、警醒",
  45: "聚集、会合、资源",
  46: "上升、渐进、积阶",
  47: "困顿、节用、守心",
  48: "井养、供给、更新",
  49: "变革、革新、改制",
  50: "鼎新、承载、定型",
  51: "震动、惊醒、行动",
  52: "止步、边界、静定",
  53: "渐进、成长、有序",
  54: "归妹、失位、调适",
  55: "丰盛、盛极、明断",
  56: "旅途、暂居、谨慎",
  57: "入微、顺入、沟通",
  58: "悦纳、交流、和乐",
  59: "涣散、释结、再聚",
  60: "节制、制度、分寸",
  61: "中孚、诚信、内信",
  62: "小过、小事、慎行",
  63: "既济、守成、防乱",
  64: "未济、待成、续行"
};

const questionInput = document.querySelector("#question-input");
const beginCast = document.querySelector("#begin-cast");
const throwCoins = document.querySelector("#throw-coins");
const resetCast = document.querySelector("#reset-cast");
const castStatus = document.querySelector("#cast-status");
const coinCanvas = document.querySelector("#coin-canvas");
const coinFallback = document.querySelector("#coin-webgl-fallback");
const hexStack = document.querySelector("#hex-stack");
const lineLog = document.querySelector("#line-log");
const coinScene = document.querySelector("#coin-scene");
const resultScene = document.querySelector("#result-scene");
const chartWrap = document.querySelector("#chart-wrap");
const readingGrid = document.querySelector("#reading-grid");
const downloadChart = document.querySelector("#download-chart");
const historyCount = document.querySelector("#history-count");
const castProgress = document.querySelector("#cast-progress");
const questionEcho = document.querySelector("#question-echo");

let castLines = [];
let latestChart = "";
let isCasting = false;
let coinRenderer = null;
let coinCamera = null;
let coinThreeScene = null;
let coinMeshes = [];
let coinRenderFrame = null;
let coinTossFrame = null;
let coinTossResolve = null;
let threeCoinsReady = false;
let coinPhysics = null;
let coinAtmosphere = null;
let coinLastRenderAt = 0;
const skipThrow = document.querySelector("#skip-throw");
const finishCast = document.querySelector("#finish-cast");
let resumeToss = null, settleToss = null, completeRemaining = false;
let castingRound = 0;
let coinSize = "";
let coinObserver;

function stopCoinFrames() {
  if (coinRenderFrame) cancelAnimationFrame(coinRenderFrame);
  if (coinTossFrame) cancelAnimationFrame(coinTossFrame);
  coinRenderFrame = coinTossFrame = null;
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopCoinFrames();
  else if (ritualWorld.dataset.scene === "coins") {
    if (resumeToss && !coinTossFrame) resumeToss();
    if (threeCoinsReady) resizeThreeCoins();
  }
});

const coinRestPositions = [
  [-2.28, -0.028, 0.45],
  [0, -0.028, -0.72],
  [2.28, -0.028, 0.45]
];

// The same brush lettering is used for the cards and the raised inscription.
function brushText(ctx, text, cx, baseline, size, tracking = 0, stroke = false) {
  const advance = size + tracking;
  let x = cx - (text.length * advance - tracking) / 2;
  for (const ch of text) {
    ctx.save();
    ctx.translate(x, baseline);
    if (window.Path2D && inkLettering[ch]) {
      ctx.scale(size / 300, size / 300);
      const glyph = new Path2D(inkLettering[ch]);
      if (stroke) ctx.stroke(glyph);
      ctx.fill(glyph);
    } else {
      ctx.font = size + 'px "Kaiti SC", serif';
      ctx.textAlign = "left";
      ctx.fillText(ch, 0, 0);
    }
    ctx.restore();
    x += advance;
  }
}

function makeCoinFaceTexture(Three, face, anisotropy) {
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = 512;
  textureCanvas.height = 512;
  const context = textureCanvas.getContext("2d");
  const surface = context.createImageData(512, 512);
  const hash = (x, y) => {
    let value = Math.imul(x, 374761393) + Math.imul(y, 668265263);
    value = Math.imul(value ^ (value >>> 13), 1274126177);
    return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
  };
  function noise(x, y, size) {
    const gx = Math.floor(x / size), gy = Math.floor(y / size);
    let u = x / size - gx, v = y / size - gy;
    u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
    return (hash(gx, gy) * (1 - u) + hash(gx + 1, gy) * u) * (1 - v) +
      (hash(gx, gy + 1) * (1 - u) + hash(gx + 1, gy + 1) * u) * v;
  }
  for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) {
    const worn = noise(x, y, 55) * 0.6 + noise(x, y, 19) * 0.4;
    const grain = hash(x, y) * 28 - 14;
    const patina = Math.min(1, Math.max(0, (0.49 - worn) * 2.8));
    const offset = (y * 512 + x) * 4;
    surface.data[offset] = 163 - patina * 102 + grain;
    surface.data[offset + 1] = 118 - patina * 51 + grain;
    surface.data[offset + 2] = 72 - patina * 14 + grain;
    surface.data[offset + 3] = 255;
  }
  context.putImageData(surface, 0, 0);
  const raised = context.createLinearGradient(95, 35, 386, 470);
  ["#ffdea0","#cd8845","#ffe1a0","#e3a354","#f9c980"].forEach((c, i) => raised.addColorStop(i / 4, c));
  context.save();
  context.translate(256, 256);
  context.strokeStyle = "#57341c";
  context.lineWidth = 18;
  context.beginPath();
  context.arc(0, 0, 226, 0, Math.PI * 2);
  context.stroke();
  context.fillStyle = "#eebb73";
  for (let i = 0; i < 72; i++) {
    context.fillRect(-5, -231, 10, 10);
    context.rotate(Math.PI / 36);
  }
  context.restore();

  // Recess the field on both faces so the raised details survive mobile minification.
  context.save();
  context.fillStyle = "rgba(37, 32, 19, .42)";
  context.strokeStyle = raised;
  context.lineWidth = 5;
  context.beginPath();
  context.arc(256, 256, 214, 0, Math.PI * 2);
  context.fill();
  context.stroke();
  context.fillStyle = raised;
  context.strokeStyle = "#3d301d";
  context.lineJoin = "round";
  context.shadowColor = "#251e12";
  context.shadowBlur = 3;
  context.shadowOffsetY = 4;
  if (face === "yang") {
    context.lineWidth = 15;
    for (const [text, x, y] of [["乾", 256, 115], ["隆", 256, 397], ["通", 397, 256], ["宝", 115, 256]]) {
      brushText(context, text, x, y + 38, 116, 0, true);
    }
  } else {
    // The reverse is a continuous lotus motif, legible at any landing angle.
    context.translate(256, 256);
    const petal = context.createLinearGradient(-35, 0, 35, 0);
    ["#a86c35", "#f8ce85", "#ffdfa1", "#dba35d", "#b5702c"].forEach((c, i) => petal.addColorStop(i / 4, c));
    for (let i = 0; i < 8; i++) {
      context.fillStyle = petal;
      context.beginPath();
      context.moveTo(0, -207);
      context.bezierCurveTo(43, -177, 56, -141, 0, -113);
      context.bezierCurveTo(-56, -141, -43, -177, 0, -207);
      context.closePath();
      context.stroke();
      context.fill();
      context.fillStyle = "#7c4826";
      context.beginPath();
      context.moveTo(0, -188);
      context.quadraticCurveTo(15, -145, 0, -128);
      context.quadraticCurveTo(-15, -145, 0, -188);
      context.fill();
      context.rotate(Math.PI / 4);
    }
    context.strokeStyle = "#d9a85c";
    context.lineWidth = 6;
    context.beginPath();
    context.arc(0, 0, 108, 0, Math.PI * 2);
    context.stroke();
  }
  context.restore();
  context.strokeStyle = "#9a602d";
  context.lineWidth = 8;
  context.strokeRect(183, 183, 146, 146);
  for (let index = 0; index < 4200; index += 1) {
    const angle = index * 2.399963;
    const radius = Math.sqrt((index * 47) % 65536);
    const x = 256 + Math.cos(angle) * radius;
    const y = 256 + Math.sin(angle) * radius;
    context.fillStyle = index % 3 === 0 ? "rgba(43, 64, 48, 0.2)" : "rgba(230, 222, 187, 0.16)";
    context.fillRect(x, y, 1 + (index % 4), 1 + (index % 4));
  }

  if (!Three) {
    context.clearRect(191, 191, 130, 130);
    return textureCanvas;
  }
  const texture = new Three.CanvasTexture(textureCanvas);
  texture.colorSpace = Three.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
}

function createThreeCoin(Three, materials, index) {
  const group = new Three.Group();
  group.rotation.order = "YXZ";
  group.userData.index = index;

  const outline = new Three.Shape();
  outline.absarc(0, 0, 0.88, 0, Math.PI * 2, false);
  const hole = new Three.Path();
  hole.moveTo(-0.2, -0.2);
  hole.lineTo(-0.2, 0.2);
  hole.lineTo(0.2, 0.2);
  hole.lineTo(0.2, -0.2);
  hole.closePath();
  outline.holes.push(hole);
  const bodyGeometry = new Three.ExtrudeGeometry(outline, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.014, bevelSegments: 2, curveSegments: 64, steps: 1 });
  bodyGeometry.translate(0, 0, -0.07);
  bodyGeometry.rotateX(-Math.PI / 2);
  // A darker recessed edge with two polished lips, including inside the square hole.
  const colors = [];
  const points = bodyGeometry.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const y = points.getY(i), angle = Math.atan2(points.getZ(i), points.getX(i));
    const light = Math.abs(y) > .072 ? 1.1 : .48 + .12 * Math.cos(47 * angle) + y * 2.4;
    colors.push(light, light * .88, light * .78);
  }
  bodyGeometry.setAttribute("color", new Three.Float32BufferAttribute(colors, 3));
  const edge = materials[0].clone();
  edge.vertexColors = true;
  const body = new Three.Mesh(bodyGeometry, edge);
  body.name = "pierced-bronze-body";
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Planar UVs keep each inscription fixed to its own physical face.
  [-1, 1].forEach(side => {
    const geometry = new Three.ShapeGeometry(outline, 64);
    const positions = geometry.attributes.position;
    const uv = geometry.attributes.uv;
    for (let vertex = 0; vertex < positions.count; vertex++) {
      uv.setXY(vertex, (positions.getX(vertex) + 0.88) / 1.76, (positions.getY(vertex) + 0.88) / 1.76);
    }
    geometry.rotateX(side === 1 ? -Math.PI / 2 : Math.PI / 2);
    const face = new Three.Mesh(geometry, materials[side === 1 ? 1 : 2]);
    face.position.y = side * 0.085;
    face.receiveShadow = true;
    face.name = side === 1 ? "inscribed-front" : "patterned-back";
    group.add(face);
  });

  const ridgeGeometry = new Three.TorusGeometry(0.825, 0.018, 12, 64);
  ridgeGeometry.rotateX(Math.PI / 2);
  [-0.083, 0.083].forEach((height) => {
    const ridge = new Three.Mesh(ridgeGeometry, materials[0]);
    ridge.position.y = height;
    ridge.castShadow = true;
    group.add(ridge);
  });

  const frameMaterial = materials[0];
  const horizontalFrame = new Three.BoxGeometry(0.48, 0.015, 0.025);
  const verticalFrame = new Three.BoxGeometry(0.025, 0.015, 0.48);
  [-1, 1].forEach((side) => {
    const height = side * 0.086;
    const yOffset = side * 0.006;
    [
      [horizontalFrame, 0, height, 0.24],
      [horizontalFrame, 0, height, -0.24],
      [verticalFrame, 0.24, height, 0],
      [verticalFrame, -0.24, height, 0]
    ].forEach(([geometry, x, y, z]) => {
      const bar = new Three.Mesh(geometry, frameMaterial);
      bar.position.set(x, y + yOffset, z);
      bar.castShadow = true;
      group.add(bar);
    });
  });
  return group;
}

// Scale the illustrated bronze plate and the physical world to the same viewport.
const castField = document.querySelector("#casting-stage");
function trayDiameter(width, height) { return Math.min(width * .94, height * 1.23); }
function fitTray() {
  if (ritualWorld.dataset.scene !== "coins") return;
  castField.style.setProperty("--tray", trayDiameter(castField.clientWidth,castField.clientHeight) + "px");
}
if (window.ResizeObserver) new ResizeObserver(fitTray).observe(castField);
else window.addEventListener("resize",fitTray);
function cameraDistance() {
  const width = coinCanvas.clientWidth, height = coinCanvas.clientHeight;
  const tangent = Math.tan(coinCamera.fov * Math.PI / 360);
  return Math.max(10.8, 4.75 * height / (tangent * trayDiameter(width,height)));
}
function resizeThreeCoins() {
  fitTray();
  if (!threeCoinsReady || document.hidden || ritualWorld.dataset.scene !== "coins") return;
  const width = coinCanvas.clientWidth, height = coinCanvas.clientHeight;
  if (!width || !height) return;
  if (!coinRenderFrame) coinRenderFrame = requestAnimationFrame(renderThreeCoins);
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const size = [width, height, ratio].join("/");
  if (coinSize === size) return;
  coinSize = size;
  coinRenderer.setDrawingBufferSize(width, height, ratio);
  coinCamera.aspect = width / height;
  const distance = cameraDistance();
  coinCamera.position.set(0, distance * 0.65, distance * 0.76);
  coinCamera.lookAt(0, 0.45, 0);
  coinCamera.updateProjectionMatrix();
}

function renderThreeCoins(now = performance.now()) {
  coinRenderFrame = null;
  if (!threeCoinsReady || document.hidden || ritualWorld.dataset.scene !== "coins") return;
  const delta = Math.min(0.05, Math.max(0, (now - coinLastRenderAt) / 1000));
  coinLastRenderAt = now;
  if (!document.hidden && ritualWorld.dataset.scene === "coins") {
    const baseDistance = cameraDistance();
    let distance = baseDistance;
    coinMeshes.forEach(coin => {
      const radius = Math.hypot(coin.position.x,coin.position.z) + 1.12;
      distance = Math.max(distance, radius * baseDistance / 4.65 + Math.max(0, coin.position.z) * 0.8);
    });
    const currentDistance = coinCamera.position.length();
    const eased = currentDistance + (distance - currentDistance) * Math.min(1, delta * (distance > currentDistance ? 10 : 2));
    coinCamera.position.set(0, eased * 0.65, eased * 0.76);
    coinCamera.lookAt(0, 0.45, 0);
    if (coinAtmosphere) coinAtmosphere.update(delta, coinMeshes);
    coinRenderer.render(coinThreeScene, coinCamera);
  }
  if (coinTossFrame || now < coinSettleUntil) coinRenderFrame = requestAnimationFrame(renderThreeCoins);
}

let coinSettleUntil = 0;
function resetThreeCoins() {
  settleToss = null;
  resumeToss = null;
  coinSettleUntil = 0;
  if (window.WenxiangMini) window.WenxiangMini.resetFlatCoins();
  CoinSound.stopAll();
  if (coinTossFrame) window.cancelAnimationFrame(coinTossFrame);
  coinTossFrame = null;
  coinPhysics = null;
  if (coinAtmosphere) coinAtmosphere.reset();
  if (coinTossResolve) coinTossResolve(false);
  coinTossResolve = null;
  coinMeshes.forEach((coin, index) => {
    const [x, y, z] = coinRestPositions[index];
    coin.position.set(x, y, z);
    coin.rotation.set(0, index * 0.42 - 0.38, 0);
  });
  if (coinCanvas) {
    coinCanvas.dataset.motion = "false";
    coinCanvas.dataset.faces = "yang,yang,yang";
  }
  resizeThreeCoins();
}

function initThreeCoins() {
  const Three = window.THREE;
  if (!Three || !coinCanvas || !window.CANNON?.World || !window.CoinPhysics) {
    reveal(coinFallback);
    return;
  }

  try {
    coinRenderer = new Three.WebGLRenderer({
      canvas: coinCanvas,
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true
    });
    coinRenderer.setClearColor(0x000000, 0);
    coinRenderer.outputColorSpace = Three.SRGBColorSpace;
    coinRenderer.toneMapping = Three.ACESFilmicToneMapping;
    coinRenderer.toneMappingExposure = 1.16;
    coinRenderer.shadowMap.enabled = true;
    coinRenderer.shadowMap.type = Three.PCFSoftShadowMap;

    coinThreeScene = new Three.Scene();
    coinCamera = new Three.PerspectiveCamera(34, 1, 0.1, 60);
    coinCamera.position.set(0, 6.7, 7.8);
    coinCamera.lookAt(0, 0.3, 0);

    const hemiLight = new Three.HemisphereLight(0xf5f7f1, 0x39473b, 0.8);
    coinThreeScene.add(hemiLight);
    const keyLight = new Three.DirectionalLight(0xfff4da, 3.15);
    keyLight.position.set(-3.5, 7.5, 4.5);
    keyLight.castShadow = true;
    const shadowSize = window.innerWidth < 700 ? 1024 : 2048;
    keyLight.shadow.mapSize.set(shadowSize, shadowSize);
    keyLight.shadow.normalBias = 0.012;
    keyLight.shadow.bias = -0.0001;
    keyLight.shadow.radius = 3;
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -5;
    coinThreeScene.add(keyLight);
    const fillLight = new Three.DirectionalLight(0xb9d5ce, 0.65);
    fillLight.position.set(4, 3, -3);
    coinThreeScene.add(fillLight);

    const anisotropy = Math.min(8, coinRenderer.capabilities.getMaxAnisotropy());
    const edgeMaterial = new Three.MeshStandardMaterial({
      color: 0xd49850,
      metalness: 0.76,
      roughness: 0.38
    });
    const yangMaterial = new Three.MeshStandardMaterial({
      map: makeCoinFaceTexture(Three, "yang", anisotropy),
      metalness: 0.68,
      roughness: 0.42
    });
    const yinMaterial = new Three.MeshStandardMaterial({
      map: makeCoinFaceTexture(Three, "yin", anisotropy),
      metalness: 0.68,
      roughness: 0.42
    });
    const materials = [edgeMaterial, yangMaterial, yinMaterial];
    materials.forEach(material => { material.envMapIntensity = 0.8; });
    [yangMaterial, yinMaterial].forEach(material => {
      material.bumpMap = material.map;
      material.bumpScale = 0.026;
    });

    coinMeshes = coinRestPositions.map((position, index) => {
      const coin = createThreeCoin(Three, materials, index);
      coin.position.set(...position);
      coinThreeScene.add(coin);
      return coin;
    });

    const ground = new Three.Mesh(
      new Three.PlaneGeometry(24, 18),
      new Three.ShadowMaterial({ color: 0x17211b, opacity: 0.26 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.13;
    ground.receiveShadow = true;
    coinThreeScene.add(ground);
    coinAtmosphere = CoinAtmosphere.create(Three, coinRenderer, coinThreeScene, CoinPhysics.FLOOR);

    threeCoinsReady = true;
    resetThreeCoins();
    resizeThreeCoins();
    if (window.ResizeObserver) {
      if (!coinObserver) coinObserver = new ResizeObserver(resizeThreeCoins);
      coinObserver.observe(coinCanvas);
    } else window.addEventListener("resize", resizeThreeCoins);
  } catch (error) {
    threeCoinsReady = false;
    reveal(coinFallback);
    coinCanvas.classList.add("is-hidden");
    console.error("3D coins could not be initialized", error);
  }
}

function recoverThreeCoins() {
  stopCoinFrames();
  coinSize = "";
  threeCoinsReady = false;
  resetThreeCoins();
  if (coinRenderer) coinRenderer.dispose();
  if (coinThreeScene) {
    if (coinAtmosphere) coinAtmosphere.dispose();
    coinThreeScene.traverse(object => {
      if (object.geometry) object.geometry.dispose();
      const materials = object.material ? (Array.isArray(object.material) ? object.material : [object.material]) : [];
      materials.forEach(material => { if (material.map) material.map.dispose(); material.dispose(); });
    });
  }
  hide(coinFallback);
  coinCanvas.classList.remove("is-hidden");
  initThreeCoins();
}

coinCanvas.addEventListener("webglcontextlost", event => {
  event.preventDefault();
  threeCoinsReady = false;
  if (coinRenderFrame) cancelAnimationFrame(coinRenderFrame);
  if (ritualWorld.dataset.scene === "coins") {
    if (window.WenxiangMini) window.WenxiangMini.useFlatCoins();
    else SpaceUI.graphicsFailure();
  }
});
coinCanvas.addEventListener("webglcontextrestored", () => {
  if (window.WenxiangMini && window.WenxiangMini.flat) return;
  recoverThreeCoins();
  if (threeCoinsReady && ritualWorld.dataset.scene === "coins") SpaceUI.hide();
});

function tossThreeCoins() {
  if (window.WenxiangMini && window.WenxiangMini.flat) return window.WenxiangMini.tossFlatCoins();
  if (!threeCoinsReady || !window.CoinPhysics) return Promise.resolve(null);
  if (coinTossFrame) window.cancelAnimationFrame(coinTossFrame);
  delete coinCanvas.dataset.faces;
  coinCanvas.dataset.motion = "true";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const poses = coinMeshes.map(coin => ({ position: coin.position.toArray(), quaternion: coin.quaternion.toArray() }));
  let fast = false;
  const physics = new CoinPhysics.Toss({ poses, onImpact(hit) {
    if (reducedMotion || fast) return;
    const strength = Math.min(1, Math.pow(hit.speed / 6, 0.8)) * (hit.ground ? 1 : 0.65);
    CoinSound.play(audioContext, hit.index, strength, hit.point.x, masterVolume);
    coinAtmosphere?.impact(hit);
  } });
  coinPhysics = physics;

  return new Promise(resolve => {
    coinTossResolve = resolve;
    let previous = physics.poses();
    let accumulator = 0;
    let last = performance.now();
    const started = last;
    const fromPosition = new THREE.Vector3();
    const fromRotation = new THREE.Quaternion();
    const toPosition = new THREE.Vector3();
    const toRotation = new THREE.Quaternion();
    if (reducedMotion) while (!physics.done && !physics.failed) physics.step();

    settleToss = () => {
      if (coinPhysics !== physics) return;
      fast = true;
      if (coinTossFrame) cancelAnimationFrame(coinTossFrame);
      CoinSound.stopAll();
      while (!physics.done && !physics.failed) physics.step();
      animate(performance.now());
      resizeThreeCoins();
    };

    function finish() {
      settleToss = null;
      resumeToss = null;
      coinSettleUntil = performance.now() + 650;
      coinTossFrame = null;
      // Commit the last physics pose even if the render loop ran earlier this frame.
      coinRenderer.render(coinThreeScene, coinCamera);
      const physicalFaces = physics.results();
      // A collision can exchange two coins. Keep body/mesh indices paired and
      // order only the reading by the centres the camera actually sees.
      const results = physicalFaces && coinMeshes
        .map((coin, i) => ({ x: coin.position.clone().project(coinCamera).x, face: physicalFaces[i] }))
        .sort((a, b) => a.x - b.x)
        .map(entry => entry.face);
      if (results) coinCanvas.dataset.faces = results.map(value => value ? "yang" : "yin").join(",");
      coinCanvas.dataset.motion = "false";
      coinTossResolve = null;
      resolve(results);
    }

    function animate(now) {
      if (coinPhysics !== physics) return;
      if (document.hidden) {
        last = now;
        coinTossFrame = requestAnimationFrame(animate);
        return;
      }
      // Fixed 120 Hz simulation with pose interpolation, independent of display refresh rate.
      accumulator += Math.min(0.05, (now - last) / 1000);
      last = now;
      while (!reducedMotion && accumulator >= CoinPhysics.STEP && !physics.done && !physics.failed) {
        previous = physics.poses();
        physics.step();
        accumulator -= CoinPhysics.STEP;
      }
      const current = physics.poses();
      const alpha = physics.done || physics.failed ? 1 : Math.min(1, accumulator / CoinPhysics.STEP);
      if (fast || !reducedMotion || now - started >= 420) {
        coinMeshes.forEach((coin, index) => {
          fromPosition.fromArray(previous[index].position);
          toPosition.fromArray(current[index].position);
          fromRotation.fromArray(previous[index].quaternion);
          toRotation.fromArray(current[index].quaternion);
          coin.position.copy(fromPosition).lerp(toPosition, alpha);
          coin.quaternion.copy(fromRotation).slerp(toRotation, alpha);
        });
      }
      if ((physics.done || physics.failed) && (fast || !reducedMotion || now - started >= 420)) {
        if (!fast && reducedMotion && physics.done) CoinSound.play(audioContext, 1, 0.35, null, masterVolume);
        finish();
        return;
      }
      coinTossFrame = requestAnimationFrame(animate);
    }
    resumeToss = () => {
      last = performance.now();
      coinTossFrame = requestAnimationFrame(animate);
    };
    resumeToss();
    resizeThreeCoins();
  });
}

function trigramName(bits) {
  return trigramMeta[bits.join("")].name;
}

function getHexagram(lines) {
  const lower = trigramName(lines.slice(0, 3));
  const upper = trigramName(lines.slice(3, 6));
  const [number, name] = hexTable[upper][lower];
  return {
    number,
    name,
    fullName: `${number}. ${name}`,
    upper,
    lower,
    keywords: hexKeywords[number],
    lines: [...lines]
  };
}

function movingToChanged(lines, moving) {
  return lines.map((line, index) => (moving[index] ? 1 - line : line));
}

function invertLines(lines) {
  return lines.map((line) => 1 - line);
}

function reverseLines(lines) {
  return [...lines].reverse();
}

function mutualLines(lines) {
  return [lines[1], lines[2], lines[3], lines[2], lines[3], lines[4]];
}

// Build UI with text nodes; questions and action copy never become executable HTML.
function ui(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (value === false || value == null) return;
    node.setAttribute(key, value === true ? "" : String(value));
  });
  const append = child => {
    if (Array.isArray(child)) child.forEach(append);
    else if (child != null) node.appendChild(child instanceof Node ? child : document.createTextNode(String(child)));
  };
  append(children);
  return node;
}

function clearUI(node) { while (node.firstChild) node.removeChild(node.firstChild); }
function putUI(node, children) {
  clearUI(node);
  (Array.isArray(children) ? children : [children]).forEach(child => node.appendChild(child));
}

function hexNode(hex, color = "#31594d", className = "") {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 82 95");
  svg.setAttribute("aria-hidden", "true");
  if (className) svg.setAttribute("class", className);
  for (let row = 0; row < 6; row += 1) {
    const yang = hex.lines[5 - row];
    (yang ? [0] : [0, 48]).forEach(x => {
      const rect = document.createElementNS(ns, "rect");
      Object.entries({ x, y: row * 17, width: yang ? 82 : 34, height: 10, rx: 2, fill: color }).forEach(([key, value]) => rect.setAttribute(key, value));
      svg.appendChild(rect);
    });
  }
  return svg;
}

function lineShape(line) {
  const type = line.yang ? "yang" : "yin";
  const moving = line.moving ? " moving" : "";
  return ui("div", { class: `hex-line-row${moving}` }, [
    ui("span", {}, line.position),
    ui("div", { class: `line-shape ${type}` }, type === "yin" ? [ui("span"), ui("span")] : [ui("span")]),
    ui("span", { class: "line-mark" }, line.moving ? line.symbol : "")
  ]);
}

function renderBuildStack() {
  const positions = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];
  const rows = [];
  for (let index = 5; index >= 0; index -= 1) {
    const line = castLines[index];
    if (line) {
      rows.push(
        lineShape({
          position: positions[index],
          yang: line.yang,
          moving: line.moving,
          symbol: line.symbol
        })
      );
    } else {
      rows.push(ui("div", { class: "empty-line" }, [ui("span", {}, positions[index]), ui("span"), ui("span")]));
    }
  }
  putUI(hexStack, rows);
}

function renderLineLog() {
  putUI(lineLog, castLines
    .map((line, index) => {
      const coins = line.coins.map((coin) => (coin ? "阳" : "阴")).join(" ");
      return ui("div", { class: "log-item", "aria-label": "第" + (index+1) + "投 " + coins + " " + line.label }, [
        ui("span", {}, coins), ui("strong", {}, line.total), ui("span", {}, line.label.slice(0,2) + (line.moving ? " · 动" : ""))
      ]);
    }));
  historyCount.textContent = `${castLines.length} / 6`;
}

function coinPoints(isYang) {
  return isYang ? 3 : 2;
}

function classifyCoins(coins) {
  const total = coins.reduce((sum, coin) => sum + coinPoints(coin), 0);
  const map = {
    6: { yang: false, moving: true, label: "老阴（动，阴变阳）", symbol: "×" },
    7: { yang: true, moving: false, label: "少阳（静）", symbol: "" },
    8: { yang: false, moving: false, label: "少阴（静）", symbol: "" },
    9: { yang: true, moving: true, label: "老阳（动，阳变阴）", symbol: "○" }
  };
  return { total, ...map[total] };
}

function beginCasting() {
  castLines = [];
  latestChart = "";
  isCasting = false;
  clearUI(chartWrap);
  clearUI(readingGrid);
  smallActionReading = null;
  completedSmallActions.clear();
  openedActionSlips.clear();
  hide(beginCast);
  reveal(throwCoins);
  reveal(finishCast);
  reveal(resetCast);
  questionInput.disabled = true;
  throwCoins.disabled = false;
  resetCast.disabled = false;
  coinScene.classList.add("is-casting");
  resizeThreeCoins();
  renderBuildStack();
  renderLineLog();
  const question = questionInput.value.trim();
  questionEcho.textContent = question || "每次记一爻，自下而上。";
  castProgress.textContent = "第 1 投 · 初爻";
  throwCoins.textContent = "掷下第一爻";
  castStatus.textContent = "字面计 3（阳），莲纹背面计 2（阴）。";
  worldCaption.textContent = "第一次落币会成为最下面的初爻。";
}

beginCast.addEventListener("click", beginCasting);

function showReadingNow() {
  if (ritualWorld.dataset.scene !== "coins") return;
  // Only uncast lines use fresh, independent three-coin draws.
  while (castLines.length < 6) {
    const coins = Array.from({length:3}, () => Math.random() < .5);
    castLines.push({ ...classifyCoins(coins), coins });
  }
  renderBuildStack();
  renderLineLog();
  completeRemaining = false;
  hide(finishCast);
  hide(skipThrow);
  hide(throwCoins);
  renderDivination();
}

function skipInFlight() {
  if (window.WenxiangMini && window.WenxiangMini.flat) window.WenxiangMini.settleFlat?.();
  else if (settleToss) settleToss();
}
skipThrow.addEventListener("click", skipInFlight);
finishCast.addEventListener("click", () => {
  if (!isCasting) return showReadingNow();
  completeRemaining = true;
  skipInFlight();
});
document.querySelector("#quick-cast").addEventListener("click", () => {
  beginCasting();
  showReadingNow();
});
throwCoins.addEventListener("click", async () => {
  if (castLines.length >= 6 || isCasting) return;
  const round = castingRound;
  isCasting = true;
  hide(throwCoins);
  reveal(skipThrow);
  throwCoins.disabled = true;
  resetCast.disabled = true;
  try {
    const ctx = getAudioContext();
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
  } catch (_) { /* Audio availability must not block a cast. */ }
  castProgress.textContent = `第 ${castLines.length + 1} 投 · 铜钱离手`;
  castStatus.textContent = "可跳过动画，也可以直接成卦。";
  worldCaption.textContent = "每一投记录一爻。";
  let coins;
  try { coins = await tossThreeCoins(); }
  catch (error) {
    CoinSound.stopAll();
    coinCanvas.dataset.motion = "false";
    console.error("Coin simulation failed", error);
  }
  if (round !== castingRound) return;
  hide(skipThrow);
  reveal(throwCoins);
  if (!coins) {
    completeRemaining = false;
    if (!isCasting) return;
    isCasting = false;
    throwCoins.disabled = false;
    resetCast.disabled = false;
    castStatus.textContent = "铜钱未能平稳落定，请重新掷这一爻。";
    castProgress.textContent = `第 ${castLines.length + 1} 投 · 请重掷`;
    return;
  }

  const line = classifyCoins(coins);
  castLines.push({ ...line, coins });
  renderBuildStack();
  renderLineLog();
  isCasting = false;
  resetCast.disabled = false;

  if (completeRemaining || castLines.length === 6) return showReadingNow();
  if (castLines.length < 6) {
    const nextName = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"][castLines.length];
    throwCoins.disabled = false;
    castProgress.textContent = `第 ${castLines.length + 1} 投 · ${nextName}`;
    throwCoins.textContent = "掷下第" + "一二三四五六"[castLines.length] + "爻";
    const scores = coins.map(coin => (coin ? "字面 " : "莲纹 ") + coinPoints(coin)).join(" ＋ ");
    castStatus.textContent = `从左到右　${scores} ＝ ${line.total}`;
    worldCaption.textContent = `已落下 ${castLines.length} 爻，还剩 ${6 - castLines.length} 爻。`;
    return;
  }

});

function resetCasting() {
  castingRound++;
  completeRemaining = false;
  hide(skipThrow);
  hide(finishCast);
  castLines = [];
  latestChart = "";
  smallActionReading = null;
  completedSmallActions.clear();
  openedActionSlips.clear();
  clearUI(readingGrid);
  clearUI(document.querySelector("#hex-analysis-list"));
  clearUI(document.querySelector("#report-summary"));
  isCasting = false;
  resetThreeCoins();
  reveal(beginCast);
  hide(throwCoins);
  hide(resetCast);
  questionInput.disabled = false;
  throwCoins.disabled = false;
  resetCast.disabled = false;
  coinScene.classList.remove("is-casting");
  renderBuildStack();
  renderLineLog();
  castProgress.textContent = "铜钱六爻";
  questionEcho.textContent = "每次落币记一爻，自下而上，六爻成卦。";
  castStatus.textContent = "六次落币，自下而上。";
  worldCaption.textContent = "每一次落币，都会成为一爻。";
}

resetCast.addEventListener("click", resetCasting);

function svgLine(yang, x, y, width = 82, height = 10, color = "#171313") {
  if (yang) {
    return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="2" fill="${color}" />`;
  }
  const gap = 18;
  const part = (width - gap) / 2;
  return `
    <rect x="${x}" y="${y}" width="${part}" height="${height}" rx="2" fill="${color}" />
    <rect x="${x + part + gap}" y="${y}" width="${part}" height="${height}" rx="2" fill="${color}" />
  `;
}

function svgHexagram(hex, x, y, color = "#171313") {
  const rows = [];
  for (let index = 5; index >= 0; index -= 1) {
    rows.push(svgLine(hex.lines[index], x, y + (5 - index) * 22, 82, 10, color));
  }
  return rows.join("");
}

function makeChart(items) {
  const width = 1000;
  const height = 330;
  const column = 190;
  const startX = 54;
  const blocks = items
    .map((item, index) => {
      const x = startX + index * column;
      const lineColor = index === 0 ? "#a8362d" : "#17130f";
      return `
        <g>
          <text x="${x + 41}" y="42" text-anchor="middle" font-family="Songti SC, STSong, serif" font-size="14" fill="#a8362d">${item.role}</text>
          <text x="${x + 41}" y="70" text-anchor="middle" font-family="Songti SC, STSong, serif" font-size="20" font-weight="700" fill="#17130f">${item.hex.name}</text>
          ${svgHexagram(item.hex, x, 96, lineColor)}
          <text x="${x + 41}" y="252" text-anchor="middle" font-family="Songti SC, STSong, serif" font-size="12" fill="#665b4c">${item.hex.upper}上 ${item.hex.lower}下</text>
          <text x="${x + 41}" y="278" text-anchor="middle" font-family="Songti SC, STSong, serif" font-size="11" fill="#245f54">${item.hex.keywords}</text>
        </g>
      `;
    })
    .join("");

  return `
    <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="本卦、变卦、错卦、综卦、互卦五卦图">
      <rect width="${width}" height="${height}" fill="#f6f8f6" />
      <path d="M28 18H972M28 304H972" stroke="#a8362d" stroke-opacity="0.3" />
      ${blocks}
      <text x="500" y="315" text-anchor="middle" font-family="Songti SC, STSong, serif" font-size="11" fill="#746957">本卦立其身 · 变卦观其往 · 错综互卦照见旁侧与内里</text>
    </svg>
  `;
}

const lineNames = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];
function movingLabel(moving) {
  const moved = lineNames.filter((_, i) => moving[i]);
  if (!moved.length) return "六爻皆静";
  if (moved.length === 6) return "六爻皆动";
  return moved.join("、") + "动";
}

// Concrete visual readings of the upper and lower trigrams, in hexagram order.
const imagesByNumber = [null,
  "天行不息，六条阳爻都是向前的力量", "重重厚土承载万物，也需要休养", "雷声响在雨云之下，万物刚刚萌动", "泉水从山下涌出，还在寻找去路",
  "云聚在天上，雨还没有落下", "天向上，水向下，两边的方向不同", "水藏在地下，分散的力量可以聚拢", "水在地上汇流，彼此靠近便有了助力",
  "风吹过天际，云还在慢慢积聚", "上天下泽，行走时要留神脚下", "地气上升，天气下降，彼此相通", "天在上、地在下，双方渐行渐远",
  "火光直上天空，远近的人都看得见", "太阳高照，眼前的东西都能派上用场", "高山藏在地中，有分量却不张扬", "雷声从地下传出，万物将动",
  "雷声藏在泽中，动静要合着时节", "风吹到山脚受阻，积久的事需要清理", "大地贴近湖泽，岸边的情形看得更清楚", "风行地上，远近万物尽收眼底",
  "雷与电相伴，既要照清阻碍，也要动手清除", "火照山脚，照出了山石的纹理", "山立在地上，根基受损便会剥落", "雷藏在地下，一点生机重新萌动",
  "天下雷动，万物各循本性", "天藏在山中，力量正在积蓄", "山下有雷，像上下颌一静一动，关乎日常滋养", "泽水淹过树木，负荷已重",
  "上下皆水，像刚过一道险滩，又见一段急流", "两重火光相接，照亮彼此依靠的地方", "山上有泽，山托住水，水也润泽山", "雷风相随，靠的是长久的节奏",
  "天下有山，越往高处，越能留出距离", "雷响在天上，力量正盛", "太阳升到地面之上，进展逐渐显现", "太阳没入地下，光芒暂时收敛",
  "风从火中生起，近处的事也能影响远方", "火向上，泽水向下，同处却不同向", "山上有水，前路湿滑难行", "雷雨一过，积压的闷气慢慢散开",
  "山下有泽，一边减少，一边得到补充", "风雷相助，彼此增添力量", "泽水升到天上，积累到了决断的关口", "风行天下，带来意料外的相遇",
  "水聚在地面，点滴汇成湖泽", "树木从地下生长，一寸寸向上", "泽中的水沉到下方，可用的水变少", "木器从水中汲取井水，旧井也能供给日常",
  "泽中有火，水与火相遇，旧形态随之改变", "木在火下燃烧，食材在鼎中变成一餐", "雷声接连响起，先稳住脚下", "两山相对，各有停步之处",
  "山上的树扎稳根，才能慢慢长高", "泽上雷动，两边的节奏难免有差别", "电闪雷鸣，光与声一齐到来", "山上有火，火光随燃料转移，难以久留",
  "风接着风，细微的影响渐渐深入", "两泽相连，水可以彼此补充", "风过水面，原本聚在一起的水纹散开", "湖泽上有水，岸线决定了能容多少",
  "风吹过湖面，水纹随之回应", "山上雷声越过山顶，细小的动静也值得留意", "水在火上，各在其位，仍要照看火候", "火在上、水在下，两者还没有接上"
];

function describeCast({origin, changed, moving, movingCount}) {
  const first = "「" + origin.name + "」" + imagesByNumber[origin.number] + "。";
  if (!movingCount) return first + "这次六爻皆静，本卦与变卦相同，重点在如何维持眼下的平衡。";
  const shifts = ["lower","upper"].map((part,i) => {
    if (origin[part] === changed[part]) return "";
    return (i ? "上卦" : "下卦") + "从" + origin[part] + "变为" + changed[part];
  }).filter(Boolean);
  const pos = moving.indexOf(true);
  const move = movingCount === 1 ? lineNames[pos] + (origin.lines[pos] ? "由阳转阴" : "由阴转阳") : movingLabel(moving);
  return first + move + "，" + shifts.join("、") + "。再看「" + changed.name + "」，" + imagesByNumber[changed.number] + "。";
}

let smallActionReading = null;
const completedSmallActions = new Set();
const openedActionSlips = new Set();

function smallActionsMarkup(context) {
  return ui("section", { class: "small-actions", "aria-labelledby": "small-actions-title" }, [
    ui("header", { class: "small-actions-heading" }, [
      ui("div", {}, [ui("h3", { id: "small-actions-title" }, "可以怎么做")]),
      ui("span", { class: "small-actions-progress", id: "small-actions-progress", role: "status" })
    ]),
    ui("div", { class: "small-actions-context" }, [
      ui("label", { for: "small-actions-context" }, "放到生活里"),
      ui("select", { id: "small-actions-context" }, Object.entries(SmallActions.contexts).map(([key, value]) => ui("option", { value: key, selected: key === context }, value.label)))
    ]),
    ui("p", { class: "small-actions-reading", id: "small-actions-reading" }),
    ui("button", {type:"button",class:"reveal-slips","aria-expanded":"false"}, "展开三条行动建议"),
    ui("div", { id: "action-options" }),
    ui("p", { class: "small-actions-note" }, "挑一件合适的试试，做法和时间都可以自己定。")
  ]);
}

function updateSmallActionProgress() {
  const total = readingGrid.querySelectorAll("[data-small-action]").length;
  const checked = readingGrid.querySelectorAll("[data-small-action]:checked").length;
  const progress = document.querySelector("#small-actions-progress");
  progress.hidden = total === 0;
  progress.textContent = checked ? `已完成 ${checked} / ${total} 项` : `${total} 项建议`;
}

function renderSmallActions(context) {
  if (!smallActionReading) return;
  const result = SmallActions.build({ ...smallActionReading, context });
  if (window.WenxiangMini) window.WenxiangMini.reading = result;
  const { origin, changed, recommendedIndices } = smallActionReading;
  const example = SmallActions.portrait(origin, changed, context).example;
  const paragraph = document.querySelector("#small-actions-reading");
  paragraph.textContent = example;
  paragraph.hidden = !example;
  putUI(document.querySelector("#action-options"), recommendedIndices.map((index, i) => {
    const action = result.items[index];
    return ui("details", { class: "action-surprise action-slip-content", "data-action-slip": action.id, open: openedActionSlips.has(action.id) }, [
      ui("summary", {}, [
        ui("span", { class: "action-seal", "aria-hidden": "true" }, "一二三"[i]),
        ui("span", { class: "action-envelope-copy" }, [
          ui("h5", {}, action.title),
          ui("span", {}, action.source.role + " · " + action.source.hex.name + "　" + action.category)
        ]),
        ui("span", { class: "action-slip-number", "aria-hidden": "true" })
      ]),
      ui("div", { class: "action-body" }, [
        ui("p", {class:"action-link"}, "取「" + action.source.hex.name + "」的" + action.source.hex.keywords.split("、")[0] + "之意。" + action.bridge),
        ui("ol", { class: "action-steps" }, action.steps.map(step => ui("li", {}, step))),
        ui("div", { class:"action-controls" }, [
          ui("label", { class: "small-action-check action-done" }, [
            ui("input", { type: "checkbox", "data-small-action": action.id, checked: completedSmallActions.has(action.id), "aria-label": "完成：" + action.title }),
            ui("span", { class: "small-action-title" }, "做完了")
          ]),
          ui("button", {type:"button", "data-swap":index, disabled:completedSmallActions.has(action.id)}, "换个做法")
        ])
      ])
    ]);
  }));
  putUI(document.querySelector("#hex-analysis-list"), result.analysis.map((item, index) => {
    const body = ui("div", { class: "reading-body" }, [
      ui("dl", { class: "small-action-mapping" }, [
        ui("div", {}, [ui("dt", {}, "卦意"), ui("dd", {}, item.meaning)]),
        ui("div", {}, [ui("dt", {}, "日常联想"), ui("dd", {}, item.angle)])
      ])
    ]);
    body.appendChild(ui("details", { class: "small-action-reason" }, [ui("summary", {}, "这一卦从哪里来"), ui("p", {}, item.source.formation)]));
    return ui("li", { class: "hex-analysis-item", id: `reading-${index}` }, [
      ui("header", { class: "small-action-source" }, [
        ui("span", { class: "reading-index" }, "第" + item.source.hex.number + "卦"),
        ui("span", { class: "small-action-role" }, `${item.source.role} · ${item.source.lens}`),
        ui("h4", {}, item.source.hex.name), hexNode(item.source.hex, index === 0 ? "#a34d42" : "#31594d", "reading-mini-hex")
      ]), body
    ]);
  }));
  updateSmallActionProgress();
  syncSlipToggle();
}
function syncSlipToggle() {
  const button = readingGrid.querySelector(".reveal-slips");
  if (!button) return;
  const expanded = !readingGrid.querySelector(".action-surprise:not([open])");
  button.setAttribute("aria-expanded",String(expanded));
  button.textContent = expanded ? "收起全部做法" : "展开全部做法";
}
readingGrid.addEventListener("click",event => {
  if (event.target.matches("[data-swap]")) {
    const index = Number(event.target.dataset.swap);
    const context = document.querySelector("#small-actions-context").value;
    const {items} = SmallActions.build({...smallActionReading, context});
    const keys = SmallActions.nextChoice(items, index);
    smallActionReading.choices[context] = keys;
    openedActionSlips.add(index + "-" + keys[index]);
    renderSmallActions(context);
    readingGrid.querySelector('[data-swap="' + index + '"]').focus({preventScroll:true});
    return;
  }
  if (!event.target.matches(".reveal-slips")) return;
  const open = event.target.getAttribute("aria-expanded") === "false";
  readingGrid.querySelectorAll(".action-surprise").forEach(node => {node.open = open;});
  syncSlipToggle();
});

readingGrid.addEventListener("toggle", (event) => {
  if (!event.target.matches("[data-action-slip]") || !event.target.isConnected) return;
  const id = event.target.dataset.actionSlip;
  if (event.target.open) openedActionSlips.add(id);
  else openedActionSlips.delete(id);
  syncSlipToggle();
}, true);

readingGrid.addEventListener("change", (event) => {
  if (event.target.id === "small-actions-context") renderSmallActions(event.target.value);
  if (event.target.matches("[data-small-action]")) {
    const id = event.target.dataset.smallAction;
    if (event.target.checked) completedSmallActions.add(id);
    else completedSmallActions.delete(id);
    event.target.closest("details").querySelector("[data-swap]").disabled = event.target.checked;
    updateSmallActionProgress();
  }
});

function renderDivination() {
  const originLines = castLines.map((line) => (line.yang ? 1 : 0));
  const moving = castLines.map((line) => line.moving);
  const origin = getHexagram(originLines);
  const changed = getHexagram(movingToChanged(originLines, moving));
  const inverted = getHexagram(invertLines(originLines));
  const reversed = getHexagram(reverseLines(originLines));
  const mutual = getHexagram(mutualLines(originLines));
  const movingCount = moving.filter(Boolean).length;
  const items = [
    { role: "本卦", hex: origin },
    { role: "变卦", hex: changed },
    { role: "错卦", hex: inverted },
    { role: "综卦", hex: reversed },
    { role: "互卦", hex: mutual }
  ];

  latestChart = makeChart(items);
  const lenses = ["看当下", movingCount ? "看变化" : "看守稳", "看反面", "换视角", "看过程"];
  putUI(chartWrap, items.map((item, index) => ui("a", { class: "overview-hex", href: `#reading-${index}`, "aria-label": `查看${item.role}${item.hex.fullName}的解读` }, [
    ui("span", { class: "overview-role" }, item.role), hexNode(item.hex, index === 0 ? "#a34d42" : "#31594d"),
    ui("strong", {}, item.hex.name), ui("span", { class: "overview-lens" }, lenses[index])
  ])));
  const question = questionInput.value.trim();
  smallActionReading = { origin, changed, inverted, reversed, mutual, movingCount, moving, question, choices:{}, recommendedIndices: SmallActions.chooseSlots() };
  completedSmallActions.clear();
  openedActionSlips.clear();
  const context = SmallActions.inferContext(question);
  document.querySelector("#report-cast-meta").textContent = "轻点卦象，查看它和本卦的关系。";
  const portrait = ReadingCards.portrait(smallActionReading);
  putUI(document.querySelector("#report-summary"), ui("section", { class: "oracle-summary" }, [
    portrait,
    ui("div", { class:"cast-story" }, [
      ui("h3", {hidden: !question}, question),
      ui("p", {}, describeCast(smallActionReading))
    ])
  ]));
  putUI(readingGrid, smallActionsMarkup(context));
  renderSmallActions(context);
  castStatus.textContent = `成卦：${origin.fullName}，动爻 ${movingCount} 个。`;
  resultScene.scrollTop = 0;
  setScene("result");
}

chartWrap.addEventListener("click", (event) => {
  const link = event.target.closest(".overview-hex");
  if (!link) return;
  event.preventDefault();
  const target = document.querySelector(link.getAttribute("href"));
  if (!target) return;
  const top = resultScene.scrollTop + target.getBoundingClientRect().top - resultScene.getBoundingClientRect().top - document.querySelector(".world-mark").offsetHeight;
  resultScene.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
});

downloadChart.addEventListener("click", () => {
  if (!smallActionReading) return;
  const nodes = [["本卦", "origin"], ["变卦", "changed"], ["错卦", "inverted"], ["综卦", "reversed"], ["互卦", "mutual"]].map(([role, key]) => {
    const hex = smallActionReading[key];
    return ui("section", { class: "expanded-hex" }, [ui("span", {}, role), hexNode(hex), ui("strong", {}, hex.name), ui("small", {}, `${hex.upper}上 · ${hex.lower}下`)]);
  });
  SpaceUI.show({ title: "五卦同图", message: "从下到上读六爻，对照五种组合的异同。", content: nodes, actions: [{ label: "返回读本", run: SpaceUI.hide }] });
});

renderBuildStack();
renderLineLog();
setScene("threshold");

// Header date follows the device calendar, even when offline.
function showToday() {
  const now = new Date();
  const node = document.querySelector("#today-copy");
  node.textContent = now.getFullYear() + "年" + (now.getMonth()+1) + "月" + now.getDate() + "日";
  try {
    const lunar = new Intl.DateTimeFormat("zh-CN-u-ca-chinese",{year:"numeric",month:"long",day:"numeric"});
    if (lunar.resolvedOptions().calendar !== "chinese") return;
    const values = {};
    lunar.formatToParts(now).forEach(p => {values[p.type] = p.value;});
    const day = Number(values.day);
    const digits = "十一二三四五六七八九";
    const label = day === 20 ? "二十" : day === 30 ? "三十" : (day <= 10 ? "初" : day < 20 ? "十" : "廿") + digits[day % 10];
    if (day && values.month && values.yearName) node.textContent = values.yearName + "年 · " + values.month + label;
  } catch (_) { /* Some older WebViews offer Gregorian dates only. */ }
}
showToday();
document.addEventListener("visibilitychange", () => { if (!document.hidden) showToday(); });
document.querySelector(".guide-open").addEventListener("click", () => {
  const guide = ui("div", {class:"guide-text"}, [
    ui("h3", {}, "答案之书"),
    ui("p", {}, "选一个想问的问题，随光环呼吸两轮，每轮吸 2 秒、停 1 秒、呼 3 秒。在心里默念三遍，再翻开一页。也可以直接看答案。"),
    ui("h3", {}, "铜钱六爻"),
    ui("p", {}, "每投一次，三枚铜钱合成一爻。落定后从左往右看，刻有「乾隆通宝」的字面记阳，计 3，八瓣莲纹的背面记阴，计 2。总数为奇数记阳爻，偶数记阴爻。6 和 9 是动爻。"),
    ui("p", {}, "六爻从下往上排成一卦。随时可以一键补齐，已经落定的爻会保留。"),
    ui("h3", {}, "读卦图"),
    ui("p", {}, "先看图里的本卦，朱色标记对应动爻。选一个生活场景，展开感兴趣的做法。下方有五卦对照和逐卦解读。")
  ]);
  SpaceUI.show({title:"体验指南",message:"",content:[guide],actions:[{label:"知道了",run:SpaceUI.hide}]});
});
document.querySelector("#cast-again").addEventListener("click", () => { resetCasting(); setScene("coins"); });
document.querySelector("#back-top").addEventListener("click", () => {
  resultScene.scrollTop = 0;
  document.querySelector("#result-title").focus({preventScroll:true});
});

const skyMotes = document.querySelector(".motes");
for (let i=0; i<38; i++) {
  const point = ui("i");
  point.style.left = ((i * 47.6) % 100) + "%";
  point.style.top = ((i * 13.9) % 98) + "%";
  point.style.animationDelay = -(i*1.324) + "s";
  point.style.animationDuration = 6+i%8 + "s";
  skyMotes.appendChild(point);
}
// Eight trigrams on the rim of the bronze tray. Keep the middle clear for the live meshes.
const dialBits = ["111","011","010","001","000","100","101","110"];
dialBits.forEach((bits,k) => {
  const g = document.createElementNS("http://www.w3.org/2000/svg","g");
  g.setAttribute("transform","rotate("+k*45+")");
  [...bits].forEach((bit,j) => {
    const d = document.createElementNS(g.namespaceURI,"path");
    d.setAttribute("d","M-13 "+(-174+j*6)+(bit==="1" ? "h26" : "h10m6 0h10"));
    g.appendChild(d);
  });
  document.getElementById("trigram-dial").appendChild(g);
});

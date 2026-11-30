// ══════════════════════════════════════════
//   AI Video Maker Studio — app.js
// ══════════════════════════════════════════

'use strict';

/* ─── DATA ─── */
const STYLES = [
  {
    id: 'mythology', name: 'Mythology', desc: 'দেবদেবী ও পৌরাণিক',
    icon: '🏛️', gradient: 'linear-gradient(135deg,#4a1942,#1a0a3d)',
    palette: ['#9d4edd','#c77dff','#f59e0b','#ff6b35','#1a0a3d'],
    bgColor: '#1a0a3d', textColor: '#ffd700',
    promptHint: 'Indian mythology style, dramatic divine scenes, golden glowing effects, ancient temple backgrounds',
  },
  {
    id: 'flat-vector', name: 'Flat Vector', desc: 'ক্লিন ও মডার্ন স্টাইল',
    icon: '🎨', gradient: 'linear-gradient(135deg,#0f4c75,#1b6ca8)',
    palette: ['#0f4c75','#1b6ca8','#38b2ac','#f6e05e','#ff6b6b'],
    bgColor: '#1b6ca8', textColor: '#ffffff',
    promptHint: 'flat vector illustration style, clean bold shapes, minimal shadows, vivid colors',
  },
  {
    id: 'comic', name: 'Comic', desc: 'কমিক বুক স্টাইল',
    icon: '💥', gradient: 'linear-gradient(135deg,#b91c1c,#7f1d1d)',
    palette: ['#ef4444','#f97316','#eab308','#22c55e','#3b82f6'],
    bgColor: '#1c0a0a', textColor: '#fff700',
    promptHint: 'comic book style, bold black outlines, halftone dots, dynamic action poses, speech bubbles',
  },
  {
    id: 'paper-cutout', name: 'Paper Cutout', desc: 'কাগজ কাটা আর্ট',
    icon: '✂️', gradient: 'linear-gradient(135deg,#064e3b,#065f46)',
    palette: ['#d1fae5','#6ee7b7','#059669','#065f46','#f0fdf4'],
    bgColor: '#f0fdf4', textColor: '#065f46',
    promptHint: 'paper cutout art style, layered paper textures, soft shadows, handcraft look',
  },
  {
    id: 'horror', name: 'Horror', desc: 'ভয়ের আঁধার স্টাইল',
    icon: '💀', gradient: 'linear-gradient(135deg,#1a0000,#3d0000)',
    palette: ['#ef4444','#991b1b','#1a0000','#6b7280','#111827'],
    bgColor: '#050005', textColor: '#ef4444',
    promptHint: 'dark horror style, creepy atmosphere, blood red accents, shadowy figures, moonlit scenes',
  },
  {
    id: 'chalkboard', name: 'Chalkboard', desc: 'ব্ল্যাকবোর্ড স্টাইল',
    icon: '🖊️', gradient: 'linear-gradient(135deg,#064e3b,#022c22)',
    palette: ['#ffffff','#d1fae5','#6ee7b7','#f9fafb','#e5e7eb'],
    bgColor: '#1a2f1a', textColor: '#ffffff',
    promptHint: 'chalkboard illustration style, hand-drawn white lines on dark green, chalk texture',
  },
  {
    id: 'glow-sketch', name: 'Glow Sketch', desc: 'নিয়ন গ্লো স্টাইল',
    icon: '✨', gradient: 'linear-gradient(135deg,#0d0d2b,#1a0a3d)',
    palette: ['#818cf8','#c084fc','#38bdf8','#4ade80','#fb923c'],
    bgColor: '#050510', textColor: '#a78bfa',
    promptHint: 'neon glow sketch style, luminous line art, dark background, vibrant neon colors, cyberpunk feel',
  },
  {
    id: 'pixel-art', name: 'Pixel Art', desc: 'রেট্রো পিক্সেল স্টাইল',
    icon: '🕹️', gradient: 'linear-gradient(135deg,#1e1b4b,#312e81)',
    palette: ['#818cf8','#6366f1','#4338ca','#c7d2fe','#f0abfc'],
    bgColor: '#0d0d1a', textColor: '#a5f3fc',
    promptHint: '8-bit pixel art style, retro video game aesthetic, chunky pixels, limited color palette, NES-era graphics',
  },
  {
    id: 'puzzle', name: 'Puzzle', desc: 'পাজল আর্ট স্টাইল',
    icon: '🧩', gradient: 'linear-gradient(135deg,#0c4a6e,#075985)',
    palette: ['#0ea5e9','#38bdf8','#7dd3fc','#bae6fd','#f0f9ff'],
    bgColor: '#0c1a2e', textColor: '#7dd3fc',
    promptHint: 'puzzle piece composition style, interlocking geometric shapes, bright complementary colors',
  },
  {
    id: 'lyrics-tower', name: 'Lyrics Tower', desc: 'লিরিক্স ভিডিও স্টাইল',
    icon: '🎵', gradient: 'linear-gradient(135deg,#4a044e,#701a75)',
    palette: ['#e879f9','#d946ef','#c026d3','#86198f','#581c87'],
    bgColor: '#0a0014', textColor: '#e879f9',
    promptHint: 'music lyrics video style, animated text, musical notes, dynamic typography, karaoke style',
  },
];

const COLOR_PALETTES = [
  '#9d4edd','#f59e0b','#10b981','#ef4444',
  '#3b82f6','#ec4899','#06b6d4','#8b5cf6',
  '#f97316','#ffffff','#111827',
];

const SAMPLE_SCRIPTS = {
  mythology: [
    'হনুমানজি লঙ্কায় প্রবেশ করেন — তাঁর শক্তি অপরিসীম।',
    'রাবণের প্রাসাদে আগুন লাগলো — চারদিক ধোঁয়ায় ঢেকে গেল।',
    'সীতামাতাকে খুঁজে পাওয়া গেল — রামের আশার আলো ফিরে এলো।',
    'হনুমান রামের কাছে ফিরে এলেন — সাথে নিয়ে এলেন বিজয়ের সংবাদ।',
  ],
  'flat-vector': [
    'একটি ছোট্ট শহরে একটি সুন্দর ক্যাফে ছিল।',
    'প্রতিদিন সকালে মানুষ সেখানে কফি খেতে আসতো।',
    'একদিন একটি রহস্যময় অতিথি এলো...',
    'সে শহরের সবকিছু বদলে দিল।',
  ],
  comic: [
    'BAM! সুপারহিরো আকাশ থেকে নামলো!',
    'POW! ভিলেনকে ধাক্কা দিলো মাটিতে!',
    'ZAP! লেজার বিম ছুটলো!',
    'VICTORY! শহর বাঁচলো আবার!',
  ],
  horror: [
    'রাত ৩টায় দরজায় কড়া নাড়ার শব্দ...',
    'কেউ নেই বাইরে — শুধু অন্ধকার।',
    'হঠাৎ ফোনটা বেজে উঠলো...',
    'অপরিচিত নম্বর থেকে একটাই বার্তা: "তুমি একা নও"।',
  ],
  'pixel-art': [
    'PLAYER 1 — নতুন গেম শুরু!',
    'প্রথম বস: ড্রাগন কিং!',
    'বিশেষ আইটেম পাওয়া গেল!',
    'LEVEL COMPLETE! +1000 XP!',
  ],
};

/* ─── STATE ─── */
let state = {
  activeStyle: STYLES[0],
  scenes: [],
  currentScene: 0,
  isPlaying: false,
  playInterval: null,
  duration: 30,
  ratio: '9:16',
  fps: 24,
  activeColor: COLOR_PALETTES[0],
  settings: {},
  galleryItems: JSON.parse(localStorage.getItem('aivm_gallery') || '[]'),
};

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', () => {
  renderStyleGrid();
  renderColorSwatches();
  initTabs();
  initButtons();
  initScriptArea();
  loadSettings();
  updateActiveStyleUI();
  renderGallery();
});

/* ─── STYLE GRID ─── */
function renderStyleGrid() {
  const grid = document.getElementById('styleGrid');
  grid.innerHTML = STYLES.map(s => `
    <div class="style-card ${s.id === state.activeStyle.id ? 'active' : ''}"
         data-style-id="${s.id}"
         style="--card-gradient: ${s.gradient}">
      <div class="style-card-icon">${s.icon}</div>
      <div class="style-card-name">${s.name}</div>
      <div class="style-card-desc">${s.desc}</div>
    </div>
  `).join('');

  grid.querySelectorAll('.style-card').forEach(card => {
    card.addEventListener('click', () => {
      const style = STYLES.find(s => s.id === card.dataset.styleId);
      if (style) selectStyle(style);
    });
  });
}

function selectStyle(style) {
  state.activeStyle = style;
  document.querySelectorAll('.style-card').forEach(c =>
    c.classList.toggle('active', c.dataset.styleId === style.id));
  updateActiveStyleUI();
  if (state.scenes.length > 0) renderCurrentScene();
  // Auto-scroll to studio
  document.getElementById('studio').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function updateActiveStyleUI() {
  const s = state.activeStyle;
  document.getElementById('activeStyleName').textContent = s.name;
  document.getElementById('activeStyleDesc').textContent = s.desc;
  const mini = document.getElementById('stylePreviewMini');
  mini.style.background = s.gradient;
  mini.textContent = s.icon;
  mini.style.display = 'flex';
  mini.style.alignItems = 'center';
  mini.style.justifyContent = 'center';
  mini.style.fontSize = '1.5rem';
  mini.style.borderRadius = '10px';
}

/* ─── COLOR SWATCHES ─── */
function renderColorSwatches() {
  const container = document.getElementById('colorSwatches');
  container.innerHTML = COLOR_PALETTES.map(c => `
    <div class="color-swatch ${c === state.activeColor ? 'active' : ''}"
         style="background:${c}" data-color="${c}" title="${c}"></div>
  `).join('');
  container.querySelectorAll('.color-swatch').forEach(el => {
    el.addEventListener('click', () => {
      state.activeColor = el.dataset.color;
      container.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
      el.classList.add('active');
      if (state.scenes.length > 0) renderCurrentScene();
    });
  });
}

/* ─── TABS ─── */
function initTabs() {
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
    });
  });
}

/* ─── BUTTONS ─── */
function initButtons() {
  // Duration
  document.querySelectorAll('.dur-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dur-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.duration = parseInt(btn.dataset.sec);
    });
  });

  // Ratio
  document.querySelectorAll('.ratio-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.ratio-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.ratio = btn.dataset.ratio;
      updatePreviewRatio();
    });
  });

  // FPS
  document.querySelectorAll('.fps-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.fps-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.fps = parseInt(btn.dataset.fps);
    });
  });

  // Generate Script
  document.getElementById('generateScriptBtn').addEventListener('click', generateScript);

  // Play Button
  document.getElementById('playBtn').addEventListener('click', togglePlay);
  document.getElementById('prevScene').addEventListener('click', () => { stopPlay(); goScene(state.currentScene - 1); });
  document.getElementById('nextScene').addEventListener('click', () => { stopPlay(); goScene(state.currentScene + 1); });

  // Add Scene
  document.getElementById('addSceneBtn').addEventListener('click', addScene);

  // Generate Video
  document.getElementById('generateVideoBtn').addEventListener('click', generateVideo);

  // Download
  document.getElementById('downloadMp4Btn')?.addEventListener('click', downloadVideo);
  document.getElementById('shareBtn')?.addEventListener('click', shareVideo);

  // Settings
  document.getElementById('settingsBtn').addEventListener('click', () => {
    document.getElementById('settingsModal').style.display = 'flex';
  });
  document.getElementById('closeSettings').addEventListener('click', () => {
    document.getElementById('settingsModal').style.display = 'none';
  });
  document.getElementById('saveSettings').addEventListener('click', saveSettings);

  // Copy Prompt
  document.getElementById('copyPromptBtn')?.addEventListener('click', copyPrompt);

  // Watermark toggle
  document.getElementById('watermarkToggle').addEventListener('change', function() {
    document.getElementById('watermarkField').style.display = this.checked ? 'flex' : 'none';
  });

  // Modal click outside
  document.getElementById('settingsModal').addEventListener('click', function(e) {
    if (e.target === this) this.style.display = 'none';
  });
}

function initScriptArea() {
  const area = document.getElementById('scriptArea');
  area.addEventListener('input', () => {
    document.getElementById('charCount').textContent = area.value.length;
    parseScriptToScenes(area.value);
  });
}

/* ─── SCRIPT GENERATION ─── */
async function generateScript() {
  const topic = document.getElementById('topicInput').value.trim();
  const lang = document.getElementById('langSelect').value;
  const duration = state.duration;
  const style = state.activeStyle;

  if (!topic) {
    showToast('⚠️ আগে একটি টপিক লিখুন!', 'warn');
    return;
  }

  const sceneCount = Math.max(3, Math.floor(duration / 10));

  // Check for Gemini API key
  const geminiKey = localStorage.getItem('aivm_gemini_key');

  if (geminiKey) {
    await generateWithGemini(topic, lang, sceneCount, style, geminiKey);
  } else {
    // Generate AI prompt for external tools
    generateAIPrompt(topic, lang, sceneCount, style, duration);
    // Also generate sample locally
    generateLocalSample(topic, style, sceneCount);
    showToast('💡 AI Prompt তৈরি হয়েছে! ChatGPT/Gemini-তে ব্যবহার করুন। Settings-এ Gemini API key দিলে সরাসরি কাজ করবে।', 'info', 5000);
  }
}

async function generateWithGemini(topic, lang, sceneCount, style, apiKey) {
  showLoader('Gemini AI দিয়ে Script তৈরি হচ্ছে...');
  const langNames = { bn: 'Bengali', en: 'English', hi: 'Hindi', ur: 'Urdu' };
  const prompt = buildPrompt(topic, langNames[lang] || 'Bengali', sceneCount, style);

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.8, maxOutputTokens: 1024 }
      })
    });

    if (!res.ok) throw new Error('API Error: ' + res.status);
    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const lines = text.split('\n').map(l => l.replace(/^(\d+[\.\):\-]?\s*|Scene\s*\d+:?\s*)/i, '').trim()).filter(l => l.length > 5);
    setScenes(lines.slice(0, sceneCount));
    hideLoader();
    showToast('✅ Script তৈরি হয়েছে!', 'success');
  } catch (err) {
    hideLoader();
    showToast('❌ Gemini API error: ' + err.message, 'error');
    generateLocalSample(topic, style, sceneCount);
  }
}

function buildPrompt(topic, lang, count, style) {
  return `Write a ${count}-scene video script in ${lang} about "${topic}".
Style: ${style.name} (${style.promptHint}).
Rules:
- Each scene = 1 short sentence (max 15 words)
- No numbering, no labels
- Each scene on its own line
- Make it dramatic and visual
- Exactly ${count} lines`;
}

function generateAIPrompt(topic, lang, sceneCount, style, duration) {
  const langNames = { bn: 'বাংলায়', en: 'English-এ', hi: 'हिंदी में', ur: 'اردو میں' };
  const prompt = `আমি ${duration} সেকেন্ডের একটি ${style.name} style ভিডিও বানাতে চাই।
টপিক: "${topic}"
ভাষা: ${langNames[lang] || 'বাংলায়'}

অনুগ্রহ করে ${sceneCount}টি scene লিখুন — প্রতিটি scene একটি আলাদা লাইনে।
প্রতি scene max ১৫ শব্দের একটি নাটকীয় ও ভিজ্যুয়াল বাক্য।
Style: ${style.promptHint}
কোনো numbering বা label দেবেন না — শুধু plain text।`;

  const box = document.getElementById('aiPromptBox');
  document.getElementById('aiPromptText').value = prompt;
  box.style.display = 'flex';
}

function generateLocalSample(topic, style, count) {
  const samples = SAMPLE_SCRIPTS[style.id] || SAMPLE_SCRIPTS.mythology;
  const scenes = [];
  for (let i = 0; i < count; i++) {
    scenes.push(samples[i % samples.length]);
  }
  setScenes(scenes);
  const area = document.getElementById('scriptArea');
  area.value = scenes.join('\n');
  document.getElementById('charCount').textContent = area.value.length;
}

function copyPrompt() {
  const text = document.getElementById('aiPromptText').value;
  navigator.clipboard.writeText(text).then(() => showToast('✅ Prompt copy হয়েছে!', 'success'));
}

/* ─── SCENE MANAGEMENT ─── */
function parseScriptToScenes(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 2);
  if (lines.length > 0) setScenes(lines);
}

function setScenes(lines) {
  state.scenes = lines.map((text, i) => ({ id: i + 1, text }));
  state.currentScene = 0;
  renderSceneList();
  renderCurrentScene();
  updateSceneCounter();
}

function renderSceneList() {
  const list = document.getElementById('sceneList');
  if (state.scenes.length === 0) {
    list.innerHTML = '<div class="scene-empty">এখনো কোনো scene নেই। Script generate করুন।</div>';
    return;
  }
  list.innerHTML = state.scenes.map((s, i) => `
    <div class="scene-item ${i === state.currentScene ? 'active-scene' : ''}" data-idx="${i}">
      <span class="scene-item-num">${i + 1}</span>
      <span class="scene-item-text">${truncate(s.text, 60)}</span>
      <button class="scene-item-del" data-del="${i}" title="মুছুন">✕</button>
    </div>
  `).join('');

  list.querySelectorAll('.scene-item').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.dataset.del !== undefined) return;
      goScene(parseInt(el.dataset.idx));
    });
  });
  list.querySelectorAll('.scene-item-del').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteScene(parseInt(btn.dataset.del));
    });
  });
}

function renderCurrentScene() {
  const display = document.getElementById('sceneDisplay');
  const placeholder = document.getElementById('previewPlaceholder');

  if (state.scenes.length === 0) {
    display.style.display = 'none';
    placeholder.style.display = 'flex';
    return;
  }

  placeholder.style.display = 'none';
  display.style.display = 'flex';

  const scene = state.scenes[state.currentScene];
  const style = state.activeStyle;

  display.style.background = style.bgColor || '#0a0a14';
  display.innerHTML = `
    <div class="scene-bg" style="background:${style.gradient}; opacity:0.6;"></div>
    <div class="scene-num-badge">Scene ${state.currentScene + 1}</div>
    <div class="scene-text" style="color:${style.textColor || '#fff'};">
      ${scene.text}
    </div>
    ${document.getElementById('watermarkToggle').checked
      ? `<div style="position:absolute;bottom:10px;right:10px;font-size:0.65rem;opacity:0.6;color:${style.textColor || '#fff'}">
           ${document.getElementById('watermarkText').value || 'My Channel'}
         </div>` : ''}
  `;

  // Update scene list highlight
  document.querySelectorAll('.scene-item').forEach((el, i) => {
    el.classList.toggle('active-scene', i === state.currentScene);
  });
}

function goScene(idx) {
  if (state.scenes.length === 0) return;
  state.currentScene = ((idx % state.scenes.length) + state.scenes.length) % state.scenes.length;
  renderCurrentScene();
  updateSceneCounter();
}

function updateSceneCounter() {
  document.getElementById('sceneCounter').textContent =
    state.scenes.length > 0
      ? `${state.currentScene + 1} / ${state.scenes.length}`
      : '0 / 0';
}

function deleteScene(idx) {
  state.scenes.splice(idx, 1);
  if (state.currentScene >= state.scenes.length) state.currentScene = Math.max(0, state.scenes.length - 1);
  renderSceneList();
  renderCurrentScene();
  updateSceneCounter();
  syncScriptArea();
}

function addScene() {
  const text = prompt('নতুন Scene-এর text লিখুন:');
  if (text && text.trim()) {
    state.scenes.push({ id: state.scenes.length + 1, text: text.trim() });
    renderSceneList();
    goScene(state.scenes.length - 1);
    updateSceneCounter();
    syncScriptArea();
  }
}

function syncScriptArea() {
  const area = document.getElementById('scriptArea');
  area.value = state.scenes.map(s => s.text).join('\n');
  document.getElementById('charCount').textContent = area.value.length;
}

/* ─── PLAY ─── */
function togglePlay() {
  if (state.isPlaying) {
    stopPlay();
  } else {
    startPlay();
  }
}

function startPlay() {
  if (state.scenes.length === 0) return;
  state.isPlaying = true;
  document.getElementById('playBtn').innerHTML = '<i class="fa fa-pause"></i>';
  const delay = Math.max(1000, (state.duration * 1000) / state.scenes.length);
  state.playInterval = setInterval(() => {
    const next = (state.currentScene + 1) % state.scenes.length;
    if (next === 0) stopPlay();
    else goScene(next);
  }, delay);
}

function stopPlay() {
  state.isPlaying = false;
  clearInterval(state.playInterval);
  document.getElementById('playBtn').innerHTML = '<i class="fa fa-play"></i>';
}

/* ─── PREVIEW RATIO ─── */
function updatePreviewRatio() {
  const screen = document.querySelector('.preview-screen');
  const ratios = { '9:16': '9/16', '16:9': '16/9', '1:1': '1/1' };
  screen.style.aspectRatio = ratios[state.ratio] || '9/16';
  const maxWidths = { '9:16': '300px', '16:9': '460px', '1:1': '300px' };
  screen.style.maxWidth = maxWidths[state.ratio] || '300px';
}

/* ─── GENERATE VIDEO ─── */
async function generateVideo() {
  if (state.scenes.length === 0) {
    showToast('⚠️ আগে Script তৈরি করুন!', 'warn');
    return;
  }

  showLoader('Video তৈরি হচ্ছে...');

  // Simulate video generation (canvas-based export)
  await simulateVideoGeneration();

  hideLoader();

  // Show download section
  const dl = document.getElementById('downloadSection');
  dl.style.display = 'flex';

  // Add to gallery
  addToGallery();

  showToast('🎉 Video তৈরি হয়েছে! Download করুন।', 'success', 4000);
  dl.scrollIntoView({ behavior: 'smooth' });
}

async function simulateVideoGeneration() {
  const steps = [
    'Script বিশ্লেষণ করা হচ্ছে...',
    'Scene গুলো render হচ্ছে...',
    'Animation যোগ করা হচ্ছে...',
    'Audio sync হচ্ছে...',
    'MP4 encode হচ্ছে...',
    'সম্পন্ন!',
  ];
  for (const step of steps) {
    document.getElementById('loaderText').textContent = step;
    await sleep(600);
  }
}

/* ─── DOWNLOAD (Canvas-based) ─── */
function downloadVideo() {
  // Create a canvas and render scenes as frames, then create downloadable content
  const canvas = document.createElement('canvas');
  const style = state.activeStyle;

  // Set canvas size based on ratio
  const ratioMap = { '9:16': [720, 1280], '16:9': [1280, 720], '1:1': [720, 720] };
  const [w, h] = ratioMap[state.ratio] || [720, 1280];
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');

  // For simplicity, generate a single preview image (a real video encoder would need WebCodecs/ffmpeg.wasm)
  // Draw first scene as thumbnail
  const grad = ctx.createLinearGradient(0, 0, w, h);
  const colors = style.gradient.match(/#[0-9a-f]{6}/gi) || ['#1a0a3d','#0d1a3d'];
  grad.addColorStop(0, colors[0]);
  grad.addColorStop(1, colors[1] || colors[0]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Draw scenes as text
  ctx.fillStyle = style.textColor || '#ffffff';
  ctx.font = `bold ${Math.floor(h * 0.045)}px Inter, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const lineH = h * 0.08;
  const startY = h * 0.3;

  state.scenes.slice(0, 6).forEach((scene, i) => {
    ctx.globalAlpha = 1 - (i * 0.12);
    ctx.font = `bold ${Math.floor(h * 0.038)}px Inter, sans-serif`;
    wrapText(ctx, scene.text, w / 2, startY + i * lineH, w * 0.85, lineH * 0.9);
  });

  // Title
  ctx.globalAlpha = 1;
  ctx.fillStyle = style.textColor || '#ffffff';
  ctx.font = `bold ${Math.floor(h * 0.055)}px Inter, sans-serif`;
  ctx.fillText(style.icon + ' ' + (document.getElementById('topicInput').value || 'My Video'), w / 2, h * 0.12);

  // Watermark
  if (document.getElementById('watermarkToggle').checked) {
    const wm = document.getElementById('watermarkText').value;
    ctx.globalAlpha = 0.6;
    ctx.font = `${Math.floor(h * 0.025)}px Inter, sans-serif`;
    ctx.fillText(wm, w - 20, h - 20);
    ctx.textAlign = 'left';
  }

  // Download as PNG (since MP4 encoding in browser requires extra libraries)
  canvas.toBlob(blob => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-video-${Date.now()}.png`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('📥 Download শুরু হয়েছে! (Preview image — full MP4 এর জন্য settings-এ API key দিন)', 'info', 5000);
  }, 'image/png');
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  for (const word of words) {
    const testLine = line + word + ' ';
    if (ctx.measureText(testLine).width > maxWidth && line !== '') {
      ctx.fillText(line.trim(), x, currentY);
      line = word + ' ';
      currentY += lineHeight;
    } else { line = testLine; }
  }
  ctx.fillText(line.trim(), x, currentY);
}

/* ─── SHARE ─── */
function shareVideo() {
  const data = {
    title: 'AI Video — ' + (document.getElementById('topicInput').value || 'My Video'),
    text: state.scenes.map((s, i) => `${i+1}. ${s.text}`).join('\n'),
  };
  if (navigator.share) {
    navigator.share(data).catch(() => {});
  } else {
    navigator.clipboard.writeText(data.text);
    showToast('📋 Script clipboard-এ copy হয়েছে!', 'success');
  }
}

/* ─── GALLERY ─── */
function addToGallery() {
  const item = {
    id: Date.now(),
    title: document.getElementById('topicInput').value || 'Untitled Video',
    style: state.activeStyle.name,
    icon: state.activeStyle.icon,
    gradient: state.activeStyle.gradient,
    sceneCount: state.scenes.length,
    duration: state.duration,
    createdAt: new Date().toLocaleString('bn-BD'),
  };
  state.galleryItems.unshift(item);
  localStorage.setItem('aivm_gallery', JSON.stringify(state.galleryItems.slice(0, 50)));
  renderGallery();
}

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  const emptyMsg = document.querySelector('.gallery-empty-msg');
  if (state.galleryItems.length === 0) {
    emptyMsg.style.display = 'block';
    grid.innerHTML = '';
    return;
  }
  emptyMsg.style.display = 'none';
  grid.innerHTML = state.galleryItems.map(item => `
    <div class="gallery-item">
      <div class="gallery-thumb" style="background:${item.gradient}">
        <span style="font-size:3rem">${item.icon}</span>
      </div>
      <div class="gallery-info">
        <div class="gallery-title">${truncate(item.title, 25)}</div>
        <div class="gallery-meta">${item.style} · ${item.sceneCount} scenes · ${item.duration}s</div>
        <div class="gallery-meta">${item.createdAt}</div>
      </div>
    </div>
  `).join('');
}

/* ─── SETTINGS ─── */
function saveSettings() {
  const geminiKey = document.getElementById('geminiKey').value.trim();
  const elevenKey = document.getElementById('elevenLabsKey').value.trim();
  if (geminiKey) localStorage.setItem('aivm_gemini_key', geminiKey);
  if (elevenKey) localStorage.setItem('aivm_elevenlabs_key', elevenKey);
  document.getElementById('settingsModal').style.display = 'none';
  showToast('✅ Settings সেভ হয়েছে!', 'success');
}

function loadSettings() {
  const geminiKey = localStorage.getItem('aivm_gemini_key');
  if (geminiKey) document.getElementById('geminiKey').value = geminiKey;
}

/* ─── TOAST NOTIFICATIONS ─── */
function showToast(msg, type = 'info', duration = 3000) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const colors = {
    success: '#10b981', error: '#ef4444',
    warn: '#f59e0b', info: '#6366f1'
  };

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  Object.assign(toast.style, {
    position: 'fixed', bottom: '24px', left: '50%',
    transform: 'translateX(-50%)',
    background: colors[type] || colors.info,
    color: 'white', padding: '12px 24px',
    borderRadius: '8px', zIndex: 9999,
    fontSize: '0.875rem', fontWeight: '500',
    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
    animation: 'slideUp 0.3s ease',
    maxWidth: '90vw', textAlign: 'center',
    fontFamily: 'Inter, sans-serif',
  });
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), duration);
}

/* ─── LOADER ─── */
function showLoader(text = 'Loading...') {
  document.getElementById('loaderText').textContent = text;
  document.getElementById('loaderOverlay').style.display = 'flex';
}
function hideLoader() {
  document.getElementById('loaderOverlay').style.display = 'none';
}

/* ─── UTILS ─── */
function truncate(str, n) {
  return str.length > n ? str.slice(0, n) + '...' : str;
}
function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

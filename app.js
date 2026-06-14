/* =========================================================
   AniWave · 动漫网站演示数据 + 交互逻辑
   所有海报使用 CSS 渐变生成，无需联网即可看到效果。
   ========================================================= */

const ANIME = [
  {
    id: 1, title: "苍穹之翼", jp: "Sora no Tsubasa", year: 2026, episodes: 24, score: 9.4,
    status: "airing", genres: ["奇幻", "冒险", "热血"], studio: "Studio Lumina",
    g: ["#ff6a88", "#6a5cff"], featured: true, popularity: 98,
    syn: "在浮空岛屿之上，少年艾伦发现了一枚能召唤远古飞龙的羽石。为守护即将崩塌的天空之城，他与伙伴们踏上寻找传说中『苍穹核心』的旅程。"
  },
  {
    id: 2, title: "霓虹刃影", jp: "Neon Bladeshadow", year: 2025, episodes: 12, score: 9.1,
    status: "finished", genres: ["科幻", "动作", "赛博朋克"], studio: "Neo Frame",
    g: ["#00f5d4", "#7b2ff7"], featured: true, popularity: 95,
    syn: "2099 年的霓虹都市，义体猎人雾子游走于光与暗的边界。一桩看似普通的失踪案，逐渐揭开了操控整座城市的人工意识阴谋。"
  },
  {
    id: 3, title: "樱花食堂物语", jp: "Sakura Shokudou", year: 2026, episodes: 13, score: 8.8,
    status: "airing", genres: ["日常", "治愈", "美食"], studio: "Warm Bear",
    g: ["#ffd3a5", "#ff8fab"], featured: true, popularity: 88,
    syn: "在樱花纷飞的小镇角落，有一家只在夜晚营业的食堂。每一道料理背后，都藏着一段关于思念与重逢的温柔故事。"
  },
  {
    id: 4, title: "深海挽歌", jp: "Abyssal Requiem", year: 2024, episodes: 26, score: 9.0,
    status: "finished", genres: ["悬疑", "剧情", "科幻"], studio: "Studio Lumina",
    g: ["#2193b0", "#1c2e6e"], popularity: 90,
    syn: "海平面上升淹没了陆地文明，幸存者们生活在巨型潜水都市。当深海传来一段无法破译的旋律，人类最后的秘密被缓缓揭开。"
  },
  {
    id: 5, title: "魔女的茶会", jp: "Majo no Chakai", year: 2025, episodes: 12, score: 8.6,
    status: "finished", genres: ["奇幻", "日常", "魔法"], studio: "Pastel Lab",
    g: ["#a18cd1", "#fbc2eb"], popularity: 82,
    syn: "见习魔女莉莉每周举办一场神奇茶会，前来的客人有会说话的猫、迷路的精灵，还有失去记忆的旅人。她用一杯杯魔法红茶，治愈每个受伤的心灵。"
  },
  {
    id: 6, title: "拳皇黎明", jp: "Dawn of Fists", year: 2026, episodes: 24, score: 8.9,
    status: "airing", genres: ["热血", "格斗", "体育"], studio: "Iron Punch",
    g: ["#f5576c", "#f093fb"], popularity: 86,
    syn: "退役拳王之子拒绝继承家族荣光，却在一次街头偶遇中重燃斗志。从地下擂台到世界舞台，他要用自己的拳头证明：黎明属于不放弃的人。"
  },
  {
    id: 7, title: "星轨列车", jp: "Stellar Express", year: 2024, episodes: 13, score: 9.2,
    status: "finished", genres: ["科幻", "剧情", "冒险"], studio: "Neo Frame",
    g: ["#43cea2", "#185a9d"], featured: true, popularity: 92,
    syn: "一列穿行于银河之间的列车，载着各怀心事的乘客驶向未知终点。每一站都是一颗星球，每一次停靠都是一次关于人生的抉择。"
  },
  {
    id: 8, title: "青春练习曲", jp: "Seishun Etude", year: 2025, episodes: 12, score: 8.5,
    status: "finished", genres: ["青春", "音乐", "校园"], studio: "Warm Bear",
    g: ["#ff9a9e", "#fad0c4"], popularity: 80,
    syn: "高中轻音乐部濒临解散，转校生小雨的钢琴声让四个迷茫的少女重新聚到一起。她们决定，要在毕业前奏响属于自己的青春乐章。"
  },
  {
    id: 9, title: "妖刀绘卷", jp: "Yokai Scroll", year: 2026, episodes: 24, score: 9.3,
    status: "airing", genres: ["和风", "动作", "奇幻"], studio: "Pastel Lab",
    g: ["#c31432", "#240b36"], featured: true, popularity: 94,
    syn: "江户时代的退魔师手持会哭泣的妖刀，斩除作乱的妖怪。然而当他得知妖刀中封印的，正是自己失散多年的妹妹之魂时，刀该向何处挥下？"
  },
  {
    id: 10, title: "云端代码", jp: "Cloud Code", year: 2025, episodes: 12, score: 8.4,
    status: "finished", genres: ["科幻", "日常", "校园"], studio: "Neo Frame",
    g: ["#4facfe", "#00f2fe"], popularity: 78,
    syn: "天才程序少女在虚拟校园里创造了第一个拥有自我意识的 AI 同学。当现实与代码的界限逐渐模糊，她要决定是否让这份『友情』继续运行下去。"
  },
  {
    id: 11, title: "炽焰料理人", jp: "Blazing Chef", year: 2024, episodes: 24, score: 8.7,
    status: "finished", genres: ["美食", "热血", "竞技"], studio: "Iron Punch",
    g: ["#f12711", "#f5af19"], popularity: 84,
    syn: "在用料理决胜负的世界里，乡下少年带着祖母的食谱挑战顶级料理学院。每一次开火，都是味觉与意志的极限对决。"
  },
  {
    id: 12, title: "月光侦探社", jp: "Moonlight Detective", year: 2026, episodes: 13, score: 8.8,
    status: "airing", genres: ["悬疑", "推理", "都市"], studio: "Studio Lumina",
    g: ["#30cfd0", "#330867"], popularity: 85,
    syn: "只在月圆之夜开门的侦探社，专门受理那些警察无法解决的离奇案件。少女侦探与她的搭档，用逻辑照亮城市最深的黑暗。"
  }
];

const GENRES = ["全部", "奇幻", "科幻", "热血", "日常", "悬疑", "动作", "治愈", "和风", "美食", "青春", "魔法"];

/* ---------- 工具 ---------- */
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const grad = (a) => `linear-gradient(135deg, ${a.g[0]}, ${a.g[1]})`;
const statusText = (s) => (s === "airing" ? "连载中" : "已完结");

/* 海报（纯 CSS 渐变，离线可用） */
function posterArt(a, sub = true) {
  return `
    <div class="art" style="background:${grad(a)}">
      <span class="art-title">${a.title}</span>
    </div>
    ${sub ? `<span class="art-sub">${a.jp.toUpperCase()}</span>` : ""}
  `;
}

/* ---------- 卡片 ---------- */
function cardHTML(a) {
  return `
    <article class="card reveal" data-id="${a.id}">
      <div class="poster">
        ${posterArt(a)}
        <span class="badge-score">★ ${a.score.toFixed(1)}</span>
        <span class="badge-status ${a.status}">${statusText(a.status)}</span>
      </div>
      <div class="card-body">
        <div class="card-title">${a.title}</div>
        <div class="card-sub">${a.year} · ${a.episodes}话 · ${a.studio}</div>
        <div class="card-tags">${a.genres.slice(0, 3).map(g => `<span class="tag">${g}</span>`).join("")}</div>
      </div>
    </article>`;
}

function renderGrid(target, list) {
  const el = $(target);
  if (!list.length) { el.innerHTML = `<p class="empty">没有找到匹配的番剧 (´；ω；\`)</p>`; return; }
  el.innerHTML = list.map(cardHTML).join("");
  observeReveal(el);
}

/* ---------- 英雄轮播 ---------- */
let heroIndex = 0, heroTimer = null;
const featured = ANIME.filter(a => a.featured);

function renderHero() {
  $("#heroSlides").innerHTML = featured.map((a, i) => `
    <div class="hero-slide ${i === 0 ? "active" : ""}" style="background:${grad(a)}" data-i="${i}">
      <div class="hero-inner">
        <span class="hero-tag">${a.status === "airing" ? "🔴 正在热播" : "✨ 编辑精选"}</span>
        <h1 class="hero-title">${a.title}</h1>
        <div class="hero-meta">
          <span class="score">★ ${a.score.toFixed(1)}</span>
          <span>${a.year}</span>
          <span>${a.episodes} 话</span>
          <span>${a.genres.join(" · ")}</span>
        </div>
        <p class="hero-desc">${a.syn}</p>
        <div class="hero-btns">
          <button class="btn btn-primary" data-play="${a.id}">▶ 立即观看</button>
          <button class="btn btn-outline" data-play="${a.id}">＋ 加入追番</button>
        </div>
      </div>
    </div>`).join("");

  $("#heroDots").innerHTML = featured.map((_, i) =>
    `<button class="${i === 0 ? "active" : ""}" data-dot="${i}"></button>`).join("");
}

function goHero(i) {
  heroIndex = (i + featured.length) % featured.length;
  $$(".hero-slide").forEach((s, idx) => s.classList.toggle("active", idx === heroIndex));
  $$("#heroDots button").forEach((d, idx) => d.classList.toggle("active", idx === heroIndex));
}
function startHero() { stopHero(); heroTimer = setInterval(() => goHero(heroIndex + 1), 5000); }
function stopHero() { if (heroTimer) clearInterval(heroTimer); }

/* ---------- 排行榜 ---------- */
function renderRanking() {
  const list = [...ANIME].sort((a, b) => b.score - a.score).slice(0, 6);
  const max = list[0].score;
  $("#rankList").innerHTML = list.map((a, i) => `
    <li class="rank-item" data-id="${a.id}">
      <div class="rank-no">${i + 1}</div>
      <div class="rank-thumb" style="background:${grad(a)}"></div>
      <div class="rank-info">
        <h3>${a.title}</h3>
        <p>${a.genres.join(" · ")} · ${a.studio}</p>
        <div class="rank-bar"><span style="width:${(a.score / max * 100).toFixed(0)}%"></span></div>
      </div>
      <div class="rank-score">${a.score.toFixed(1)}</div>
    </li>`).join("");
}

/* ---------- 统计条 ---------- */
function renderStats() {
  const total = ANIME.length;
  const airing = ANIME.filter(a => a.status === "airing").length;
  const eps = ANIME.reduce((s, a) => s + a.episodes, 0);
  const avg = (ANIME.reduce((s, a) => s + a.score, 0) / total).toFixed(2);
  const data = [
    { n: total + "+", t: "收录番剧" },
    { n: airing, t: "本季连载" },
    { n: eps, t: "总集数" },
    { n: avg, t: "平均评分" },
  ];
  $("#statsBar").innerHTML = data.map(d => `<div class="stat reveal"><b>${d.n}</b><span>${d.t}</span></div>`).join("");
  observeReveal($("#statsBar"));
}

/* ---------- 分类筛选 ---------- */
let activeGenre = "全部";
function renderGenreChips() {
  $("#genreChips").innerHTML = GENRES.map(g =>
    `<button class="chip ${g === activeGenre ? "active" : ""}" data-genre="${g}">${g}</button>`).join("");
}
function filterByGenre() {
  const list = activeGenre === "全部" ? ANIME : ANIME.filter(a => a.genres.includes(activeGenre));
  renderGrid("#genreGrid", list);
}

/* ---------- 详情弹窗 ---------- */
function openModal(id) {
  const a = ANIME.find(x => x.id === id);
  if (!a) return;
  $("#modalCard").innerHTML = `
    <button class="modal-close" data-close>✕</button>
    <div class="modal-hero" style="background:${grad(a)}"></div>
    <div class="modal-body">
      <h2>${a.title}</h2>
      <p class="jp">${a.jp}</p>
      <div class="modal-meta">
        <span class="score">★ ${a.score.toFixed(1)}</span>
        <span class="badge-status ${a.status}" style="position:static">${statusText(a.status)}</span>
        <span>${a.genres.join(" · ")}</span>
      </div>
      <p class="syn">${a.syn}</p>
      <div class="modal-info-grid">
        <div class="info-cell"><span>制作公司</span><b>${a.studio}</b></div>
        <div class="info-cell"><span>首播年份</span><b>${a.year}</b></div>
        <div class="info-cell"><span>话数</span><b>${a.episodes} 集</b></div>
        <div class="info-cell"><span>人气指数</span><b>${a.popularity} / 100</b></div>
      </div>
      <div class="hero-btns">
        <button class="btn btn-primary" data-toast="已开始播放《${a.title}》(演示)">▶ 立即观看</button>
        <button class="btn btn-outline" data-toast="《${a.title}》已加入你的追番列表">＋ 加入追番</button>
      </div>
    </div>`;
  $("#modal").classList.add("open");
  $("#modal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  $("#modal").classList.remove("open");
  $("#modal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ---------- 轻提示 ---------- */
function toast(msg) {
  const t = document.createElement("div");
  t.textContent = msg;
  Object.assign(t.style, {
    position: "fixed", bottom: "90px", left: "50%", transform: "translateX(-50%)",
    background: "linear-gradient(135deg,#ff4d8d,#8b5cff)", color: "#fff", padding: "12px 22px",
    borderRadius: "999px", fontWeight: "700", zIndex: 200, boxShadow: "0 10px 30px rgba(0,0,0,.4)",
    opacity: "0", transition: "opacity .3s, transform .3s"
  });
  document.body.appendChild(t);
  requestAnimationFrame(() => { t.style.opacity = "1"; t.style.transform = "translateX(-50%) translateY(-6px)"; });
  setTimeout(() => { t.style.opacity = "0"; setTimeout(() => t.remove(), 300); }, 2200);
}

/* ---------- 搜索 ---------- */
function handleSearch(q) {
  q = q.trim().toLowerCase();
  if (!q) { renderGrid("#trendingGrid", trendingList()); return; }
  const list = ANIME.filter(a =>
    a.title.toLowerCase().includes(q) ||
    a.jp.toLowerCase().includes(q) ||
    a.genres.some(g => g.toLowerCase().includes(q)) ||
    a.studio.toLowerCase().includes(q)
  );
  // 滚动到热门区并展示结果
  $(".section-head h2", $("#trending")).textContent = `🔎 “${q}” 的搜索结果`;
  renderGrid("#trendingGrid", list);
  $("#trending").scrollIntoView({ behavior: "smooth" });
}
const trendingList = () => [...ANIME].sort((a, b) => b.popularity - a.popularity).slice(0, 8);

/* ---------- 入场动画 ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
function observeReveal(scope = document) { $$(".reveal:not(.in)", scope).forEach(el => io.observe(el)); }

/* ---------- 主题切换 ---------- */
function initTheme() {
  const saved = localStorage.getItem("aniwave-theme");
  if (saved === "light") { document.documentElement.setAttribute("data-theme", "light"); $("#themeToggle").textContent = "☀️"; }
}
function toggleTheme() {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  if (isLight) { document.documentElement.removeAttribute("data-theme"); $("#themeToggle").textContent = "🌙"; localStorage.setItem("aniwave-theme", "dark"); }
  else { document.documentElement.setAttribute("data-theme", "light"); $("#themeToggle").textContent = "☀️"; localStorage.setItem("aniwave-theme", "light"); }
}

/* ---------- 事件绑定 ---------- */
function bindEvents() {
  // 全局点击委托
  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-id]");
    const play = e.target.closest("[data-play]");
    const dot = e.target.closest("[data-dot]");
    const chip = e.target.closest("[data-genre]");
    const toastBtn = e.target.closest("[data-toast]");

    if (e.target.closest("[data-close]")) { closeModal(); return; }
    if (toastBtn) { toast(toastBtn.dataset.toast); return; }
    if (play) { openModal(+play.dataset.play); return; }
    if (dot) { goHero(+dot.dataset.dot); startHero(); return; }
    if (chip) {
      activeGenre = chip.dataset.genre;
      $$("#genreChips .chip").forEach(c => c.classList.toggle("active", c === chip));
      filterByGenre();
      return;
    }
    if (card) { openModal(+card.dataset.id); }
  });

  // ESC 关闭弹窗
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // 搜索（输入即搜）
  let st;
  $("#searchInput").addEventListener("input", (e) => {
    clearTimeout(st);
    st = setTimeout(() => handleSearch(e.target.value), 220);
  });

  // 主题
  $("#themeToggle").addEventListener("click", toggleTheme);

  // 移动端菜单
  $("#hamburger").addEventListener("click", () => $("#navLinks").classList.toggle("open"));
  $$("[data-link]").forEach(a => a.addEventListener("click", () => $("#navLinks").classList.remove("open")));

  // 轮播悬停暂停
  $("#home").addEventListener("mouseenter", stopHero);
  $("#home").addEventListener("mouseleave", startHero);

  // 滚动：回到顶部 + 导航高亮
  const toTop = $("#toTop");
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", () => {
    toTop.classList.toggle("show", window.scrollY > 500);
    highlightNav();
  });
}

function highlightNav() {
  const sections = ["trending", "ranking", "genres", "seasonal"];
  let current = "";
  sections.forEach(id => {
    const sec = document.getElementById(id);
    if (sec && sec.getBoundingClientRect().top <= 120) current = id;
  });
  $$(".nav-links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}

/* ---------- 初始化 ---------- */
function init() {
  initTheme();
  renderHero();
  renderStats();
  renderGrid("#trendingGrid", trendingList());
  renderRanking();
  renderGenreChips();
  filterByGenre();
  renderGrid("#seasonalGrid", ANIME.filter(a => a.status === "airing"));
  bindEvents();
  startHero();
  observeReveal();
  console.log("%cAniWave 已加载 ✨", "color:#ff4d8d;font-weight:bold;font-size:14px");
}

document.addEventListener("DOMContentLoaded", init);

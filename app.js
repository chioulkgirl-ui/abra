/* ======================================
   Hash Router & App Entry
====================================== */
'use strict';

// ── Data ──────────────────────────────
const godsData = [
  {
    id: "Abracasabra",
    name: "阿布拉卡莎布拉",
    title: "創世之神、秩序之神、萬物之主",
    desc: "五胞胎中的長兄，位階最高。宇宙的總設計師與最高仲裁者。阿布拉魔法的終極源頭。他設定了宇宙的規則，但通常不親自干預細節。威嚴、沉默寡言。極少顯靈。教義中他的發言記錄極少，但每一句都被奉為至高律法。有一種說法是，他在創世之後便一直在「沉思下一句話」，因為他的每一句話都會改變宇宙的結構，所以他不敢輕易開口。",
    artifact: "原初之聲"
  },
  {
    id: "Ashilacasashila",
    name: "阿士拉卡莎士拉",
    title: "大地與秩序之神",
    desc: "物質世界的建構者。山川、岩石、金屬、建築、法律、契約、文書制度皆歸其管轄。極度嚴謹、一絲不苟，近乎強迫症。他堅持所有事物必須精確到不可挑剔的程度。阿布拉教中繁瑣的規矩和精確的數字要求，很大程度上源自他的影響。據說代表色 #024408 的精確色值，就是由他測量了 248 種植物後取平均而定。",
    artifact: "恆量之尺"
  },
  {
    id: "Asulacasasula",
    name: "阿蘇拉卡莎蘇拉",
    title: "生命與自然之神",
    desc: "一切有機生命的創造與維繫。植物、動物、疾病、療癒、農耕、四季循環。溫和但固執。他熱愛自己創造的所有生物（包括害蟲和瘟疫，因為「那也是生命」）。這有時會讓信徒在面對蝗災時陷入神學困境。他是五兄弟中最喜歡綠色的一位。",
    artifact: "初芽之種"
  },
  {
    id: "Ayinglacasayingla",
    name: "阿瀛拉卡莎瀛拉",
    title: "海洋與天象之神",
    desc: "水源、海洋、天氣、風暴、潮汐、星象、夢境。陰晴不定、情緒化、深不可測。他是五兄弟中最難以預測的一位。信徒認為天氣的變化就是他的情緒波動。他的名字是五兄弟中公認最難發音的，無數水手在暴風雨中試圖呼喊他的名字求救，卻因為咬到舌頭而失敗。",
    artifact: "深淵之淚"
  },
  {
    id: "Adelacasadela",
    name: "阿德拉卡莎德拉",
    title: "命運與交換之神",
    desc: "運氣、命運、商業、交易、財富、契約的靈性面。精明、世故、務實。他是五兄弟中最常與凡人互動的一位，因為凡人總是在祈求好運和財富。他並不吝嗇顯靈，但總會要求某種「等價交換」。他的神殿通常是所有神殿中香火最旺的，捐獻收入佔教廷總收入的大約 48%。",
    artifact: "無面之幣"
  }
];

const doctrinesList = [
  { num: 1,   text: "汝應敬 248 為至高之數，不可以其他數字取代之。" },
  { num: 2,   text: "汝應以全名稱呼五大主神，不可簡省。" },
  { num: 4,   text: "汝之祈禱不可少於 24 個音節，亦不可多於 2480 個音節。" },
  { num: 8,   text: "汝應以 #024408 之色為聖，不可以肉眼不可辨之色差為藉口。" },
  { num: 16,  text: "汝在書寫神名時，不可使用非 #024408 之墨水。若無此色墨水，則不可書寫，應以口誦代替。" },
  { num: 24,  text: "汝在進入神殿時，應以左腳先踏入，步數應為 2、4 或 8 步。" },
  { num: 48,  text: "汝在面對異教徒時，應先完整唸出五大主神之全名，再開始對話。" },
  { num: 124, text: "汝不可在用餐時將食物分為 5 等份以外的數量，以紀念五大主神。然而每份的重量應與 248 相關。" },
  { num: 248, text: "汝應遵守以上 247 條戒律。" },
];

// ── Helpers ───────────────────────────
function el(tag, cls, ...children) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const c of children) {
    if (typeof c === 'string') e.innerHTML += c;
    else if (c instanceof Node) e.appendChild(c);
  }
  return e;
}

function createLucideIcon(name, cls = '') {
  const i = document.createElement('i');
  i.setAttribute('data-lucide', name);
  if (cls) i.className = cls;
  return i;
}

// ── Intersection Observer for scroll animations ──
function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          // Stagger delay from data-delay attribute
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => entry.target.classList.add('visible'), Number(delay));
        }
      }
    },
    { threshold: 0.1, rootMargin: '-50px' }
  );
  document.querySelectorAll('.reveal, .reveal-right, .reveal-scale').forEach(el => observer.observe(el));
}

// ── Navbar active state ───────────────
function updateNavActive(path) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.path === path);
  });
  // Re-render lucide icons after DOM changes
  if (window.lucide) lucide.createIcons();
}

// ── Page Renderers ────────────────────

function renderHome() {
  const container = document.createElement('div');
  container.id = 'page-home';

  // Hero
  const hero = el('section', 'hero');

  const heroBg = el('div', 'hero-bg');
  const overlay = el('div', 'hero-bg-overlay');
  const bgImg = document.createElement('img');
  bgImg.src = 'emblem.png';
  bgImg.alt = '背景聖徽';
  bgImg.className = 'hero-bg-img';
  heroBg.append(overlay, bgImg);

  const heroContent = el('div', 'hero-content animate-fade-in-up');

  const emblem = document.createElement('img');
  emblem.src = 'emblem.png';
  emblem.alt = '聖徽';
  emblem.className = 'hero-emblem animate-pulse';

  const h1 = el('h1', 'hero-title', '阿布拉教');
  const sub = el('p', 'hero-subtitle', '不可問之理，唯可從之。');

  const numberWrap = el('div', '');
  numberWrap.style.display = 'flex';
  numberWrap.style.flexDirection = 'column';
  numberWrap.style.alignItems = 'center';
  numberWrap.style.gap = '0.5rem';
  const num = el('span', 'hero-number', '248');
  const numDesc = el('p', 'hero-desc', '萬物的真理。沒有理由。它就是。');
  numberWrap.append(num, numDesc);

  heroContent.append(emblem, h1, sub, numberWrap);

  const arrow = el('div', 'hero-arrow animate-bounce-y');
  arrow.appendChild(createLucideIcon('chevron-down', ''));
  arrow.querySelector('i').style.width = '2.5rem';
  arrow.querySelector('i').style.height = '2.5rem';

  hero.append(heroBg, heroContent, arrow);

  // Main Content
  const content = el('section', 'home-content');
  const inner = el('div', 'home-inner');

  // Block 1: 大繞舌
  const block1 = el('div', 'home-block reveal');
  const block1Text = el('div', 'home-block-text');
  const h2a = el('h2', 'section-heading', '大繞舌<span class="section-heading-en">The Great Tongue-Twisting</span>');
  const p1a = el('p', 'section-body', '太初之時，萬物皆無。沒有光、沒有暗、沒有空間、沒有時間。然後，虛無之中響起了一個聲音。那是創世神 <strong>阿布拉卡莎布拉</strong> 在虛無中唸出了自己的名字。');
  const p1b = el('p', 'section-body', '這個名字太過強大、太過複雜，以至於虛無本身無法承受，瞬間被撕裂——空間從中炸開，時間開始流動，物質從裂縫中傾瀉而出。這就是<strong>「大繞舌」</strong>，即創世的瞬間。');
  block1Text.append(h2a, p1a, p1b);

  const block1Visual = el('div', 'home-block-visual');
  const sparklesWrap = el('div', 'sparkles-wrap');
  const glow = el('div', 'sparkle-glow animate-pulse');
  const sparkleIcon = createLucideIcon('sparkles', '');
  sparkleIcon.style.cssText = 'width:12rem;height:12rem;color:#024408;opacity:0.8;';
  sparklesWrap.append(glow, sparkleIcon);
  block1Visual.appendChild(sparklesWrap);
  block1.append(block1Text, block1Visual);

  // Block 2: 不可問之理
  const block2 = el('div', 'home-block reverse reveal');
  block2.dataset.delay = '100';
  const block2Text = el('div', 'home-block-text');
  const h2b = el('h2', 'section-heading right-border', '不可問之理<span class="section-heading-en">The Unquestionable Axiom</span>');
  const p2a = el('p', 'section-body', '宇宙並非無序的，它的根本運作法則被編碼在神聖數字 <strong>248</strong> 之中。沒有任何存在——無論是神、人還是塵埃——能夠解釋「為什麼是 248」。它不需要理由。');
  p2a.style.direction = 'rtl';
  const p2b = el('p', 'section-body', '試圖追問 248 為何是 248，本身就是一種褻瀆，因為真理不需要被理解，只需要被遵從。');
  p2b.style.direction = 'rtl';
  block2Text.append(h2b, p2a, p2b);

  const block2Visual = el('div', 'home-block-visual');
  const numBig = el('div', 'number-big', '248<span class="number-big-overlay">248</span>');
  block2Visual.appendChild(numBig);
  block2.append(block2Text, block2Visual);

  // CTA
  const cta = el('div', 'cta-box reveal-scale');
  const ctaBg = el('div', 'cta-box-bg');
  const ctaIcon = createLucideIcon('book-open', 'cta-icon');
  const ctaTitle = el('h3', 'cta-title', '繞舌之書');
  const ctaDesc = el('p', 'cta-desc', '阿布拉教的核心經典。內容涵蓋創世神話、五神事蹟、248 條戒律。經文中充滿了極度繞口的段落，大聲朗讀這些段落被視為一種修行。');
  const ctaBtn = el('a', 'btn-primary', '線上研讀聖典');
  ctaBtn.href = '#/scripture';
  cta.append(ctaBg, ctaIcon, ctaTitle, ctaDesc, ctaBtn);

  inner.append(block1, block2, cta);
  content.appendChild(inner);
  container.append(hero, content);
  return container;
}

function renderGods() {
  const container = el('div', '');

  // Header
  const header = el('div', 'gods-header reveal');
  const h1 = el('h1', 'page-title', '五大主神 <span class="page-title-en">The Pentarchy</span>');
  const sub = el('p', 'page-subtitle', '五神被統稱為「五拉」（The Five La），因為他們的名字都以「拉」結尾。在正式場合中，必須使用全名。缺一不可，簡省不可。');
  header.append(h1, sub);

  // Gods list
  const list = el('div', 'gods-list');

  godsData.forEach((god, i) => {
    const item = el('div', 'god-item reveal-right');
    item.dataset.delay = String(i * 100);

    const dot = el('div', 'god-dot');
    dot.appendChild(el('div', 'god-dot-inner'));

    const card = el('div', 'god-card');
    const name = el('h2', 'god-name', god.name);
    const meta = el('div', 'god-meta');
    const idSpan = el('span', 'god-id', god.id);
    const titleSpan = el('span', 'god-title', god.title);
    meta.append(idSpan, titleSpan);
    const desc = el('p', 'god-desc', god.desc);
    const artifact = el('div', 'god-artifact');
    const artLabel = el('span', 'god-artifact-label', '代表法器');
    const artName = el('span', 'god-artifact-name', god.artifact);
    artifact.append(artLabel, artName);
    card.append(name, meta, desc, artifact);
    item.append(dot, card);
    list.appendChild(item);
  });

  container.append(header, list);
  return container;
}

function renderDoctrines() {
  const wrap = el('div', 'doctrines-wrap');
  const inner = el('div', 'doctrines-inner');

  // Header
  const header = el('div', 'doctrine-header reveal animate-fade-in-down');
  const h1 = el('h1', 'doctrine-title', '教義與戒律');
  const en = el('p', 'doctrine-title-en', 'Doctrines &amp; Commandments');
  header.append(h1, en);

  // Themes grid
  const grid = el('div', 'themes-grid');

  // Theme 1
  const card1 = el('div', 'theme-card reveal');
  const icon1Bg = el('div', 'theme-icon-bg');
  const icon1 = createLucideIcon('circle-dot', '');
  icon1.style.cssText = 'width:12rem;height:12rem;';
  icon1Bg.appendChild(icon1);
  const h2a = el('h2', 'theme-heading', '<span class="theme-numeral">I.</span> 精確即虔誠');
  const p1 = el('p', 'theme-body', '對數字、顏色、名稱、儀式步驟的精確遵守，是衡量信仰深度的唯一標準。沒有絲毫妥協的餘地。任何模糊、近似或「差不多」的概念，都是對阿布拉魔法根基的褻瀆。神聖數字 248 不容質疑。');
  card1.append(icon1Bg, h2a, p1);

  // Theme 2
  const card2 = el('div', 'theme-card reveal');
  card2.dataset.delay = '200';
  const icon2Bg = el('div', 'theme-icon-bg');
  const icon2 = createLucideIcon('align-left', '');
  icon2.style.cssText = 'width:12rem;height:12rem;';
  icon2Bg.appendChild(icon2);
  const h2b = el('h2', 'theme-heading', '<span class="theme-numeral">II.</span> 名之力量');
  const p2 = el('p', 'theme-body', '語言具有無上的力量。正確而完整地唸出神名是信仰的基礎。簡化、錯唸或拒絕唸出全名，不僅是不敬，更會削弱魔法的防護，甚至引火上身。');
  card2.append(icon2Bg, h2b, p2);

  grid.append(card1, card2);

  // Commandments
  const cmdsSection = el('div', 'commandments-section');
  const cmdsHeader = el('div', 'commandments-header reveal');
  const cmdsTitle = el('h2', 'commandments-title', '248 條核心戒律節錄');
  const cmdsSub = el('p', 'commandments-subtitle', '精確遵守以下規定，否則你將遭受萬劫不復的懲罰。');
  cmdsHeader.append(cmdsTitle, cmdsSub);

  const cmdsList = el('div', 'commandments-list');
  doctrinesList.forEach((doc, idx) => {
    const item = el('div', `commandment-item reveal${doc.num === 248 ? ' highlight' : ''}`);
    item.dataset.delay = String(idx * 80);
    const num = el('div', 'commandment-num', `#${doc.num}`);
    const text = el('div', 'commandment-text', doc.text);
    if (doc.num === 248) text.style.textShadow = '0 0 8px rgba(197,225,202,0.4)';
    item.append(num, text);
    cmdsList.appendChild(item);
  });
  cmdsSection.append(cmdsHeader, cmdsList);

  // Color section
  const colorSection = el('div', 'color-section reveal-scale');
  const colorBg = el('div', 'color-section-bg');
  const colorInner = el('div', 'color-section-inner');

  const swatchCol = el('div', 'color-swatch-col');
  const swatch = el('div', 'color-swatch');
  const hex = el('span', 'color-hex', '#024408');
  const colorLbl = el('span', 'color-label', '深邃教典綠 Canonical Green');
  swatchCol.append(swatch, hex, colorLbl);

  const rulesCol = el('div', 'color-rules-col');
  const rulesTitle = el('h3', 'color-rules-title', '聖色規範');
  const rulesDesc = el('p', 'color-rules-desc', '所有與阿布拉教相關的正式物品——法袍、經書封面、神殿裝飾、聖徽——都必須使用精確的 <strong>#024408</strong>。');
  const rulesList = el('ul', 'color-rules-list',
    '<li><strong>輕微色差：</strong> 需進行「校色祈禱」，為物品重新祝聖。</li>' +
    '<li><strong>明顯色差：</strong> 物品必須銷毀，責任人需接受「抄名懺悔」。</li>' +
    '<li><strong>故意使用錯誤顏色：</strong> 視為異端行為，交由「色彩異端審問庭」處理。</li>'
  );
  rulesCol.append(rulesTitle, rulesDesc, rulesList);

  colorInner.append(swatchCol, rulesCol);
  colorSection.append(colorBg, colorInner);

  inner.append(header, grid, cmdsSection, colorSection);
  wrap.appendChild(inner);
  return wrap;
}

// ── Scripture / Flipbook ──────────────
function renderScripture() {
  const wrap = el('div', 'scripture-wrap');
  const bgOverlay = el('div', 'scripture-bg-overlay');

  const header = el('div', 'scripture-header');
  const h1 = el('h1', 'scripture-title', '線上研讀聖典');
  const sub = el('p', 'scripture-subtitle', '《繞舌之書》 — 大聲朗讀被視為一種修行');
  header.append(h1, sub);

  const bookWrap = el('div', 'scripture-book-wrap');
  bookWrap.id = 'flipbook-container';

  const info = el('div', 'scripture-info');
  info.id = 'scripture-info';
  info.innerHTML = '<span id="page-num">目前頁數: 0</span><span class="scripture-divider"></span><span id="page-total">總頁數: 0</span>';

  wrap.append(bgOverlay, header, bookWrap, info);
  return wrap;
}

function initFlipbook() {
  const container = document.getElementById('flipbook-container');
  if (!container || !window.St) return;

  // Build page content array
  // Each entry: { type, data }
  const pagesData = [];

  // Cover
  pagesData.push({ type: 'cover' });
  // Inside cover
  pagesData.push({ type: 'inside-cover' });

  bookContent.forEach((volume) => {
    // Volume title page
    const parts = volume.volume.split(' ');
    pagesData.push({ type: 'volume', title: parts[0], subtitle: parts.slice(1).join(' ') });

    // Group chapters 2 per page
    for (let i = 0; i < volume.chapters.length; i += 2) {
      pagesData.push({ type: 'chapters', chapters: volume.chapters.slice(i, i + 2) });
    }
  });

  // End page
  pagesData.push({ type: 'end' });

  // Blank page if odd
  if (pagesData.length % 2 !== 0) {
    pagesData.push({ type: 'blank' });
  }

  // Back cover
  pagesData.push({ type: 'back-cover' });

  // Determine size based on viewport
  const vw = window.innerWidth;
  const bookWidth = Math.min(450, Math.floor(vw * 0.42));
  const bookHeight = Math.round(bookWidth * 1.44);

  const pageFlip = new St.PageFlip(container, {
    width: 450,
    height: 600,
    size: 'fixed',
    minWidth: 300,
    maxWidth: 600,
    minHeight: 400,
    maxHeight: 800,
    maxShadowOpacity: 0.5,
    showCover: true,
    mobileScrollSupport: true,
    usePortrait: false,
  });

  const pageEls = pagesData.map((page, idx) => {
    const div = document.createElement('div');
    div.className = 'page-wrap';

    // Binding shadows
    const bindingLeft = el('div', 'page-binding-left');
    const bindingRight = el('div', 'page-binding-right');

    if (page.type === 'cover') {
      div.innerHTML = '';
      div.className = 'page-wrap';
      const cover = el('div', 'page-cover');
      const coverInner = el('div', 'page-cover-inner');
      const title = el('h1', 'cover-title', '繞舌之書');
      const subtitle = el('p', 'cover-subtitle', 'The Book of Tongue-Twisting');
      const emblem = document.createElement('img');
      emblem.src = 'emblem.png';
      emblem.alt = '聖徽';
      emblem.className = 'cover-emblem';
      coverInner.append(title, subtitle, emblem);
      cover.appendChild(coverInner);
      div.appendChild(cover);
      return div;
    }

    if (page.type === 'back-cover') {
      div.className = 'page-wrap';
      const bc = el('div', 'page-back-cover');
      const emblem = document.createElement('img');
      emblem.src = 'emblem.png';
      emblem.alt = '聖徽';
      emblem.className = 'back-cover-emblem';
      bc.appendChild(emblem);
      div.appendChild(bc);
      return div;
    }

    if (page.type === 'inside-cover') {
      const ic = el('div', 'page-inside-cover');
      const t = el('h2', 'inside-cover-title', '阿布拉教聖典');
      const note = el('p', 'inside-cover-note', '請以 #024408 之墨水抄寫，否則受抄名懺悔之刑。');
      ic.append(t, note);

      const inner = el('div', 'page-inner');
      const content = el('div', 'page-content');
      content.appendChild(ic);
      const pageNum = el('div', 'page-number', String(idx));
      inner.append(content, pageNum);
      div.append(bindingLeft, bindingRight, inner);
      return div;
    }

    if (page.type === 'volume') {
      const v = el('div', 'page-volume');
      const vTitle = el('h2', 'volume-title', page.title);
      const vSub = el('p', 'volume-subtitle', page.subtitle);
      v.append(vTitle, vSub);

      const inner = el('div', 'page-inner');
      const content = el('div', 'page-content');
      content.appendChild(v);
      const pageNum = el('div', 'page-number', String(idx));
      inner.append(content, pageNum);
      div.append(bindingLeft, bindingRight, inner);
      return div;
    }

    if (page.type === 'chapters') {
      const chWrap = el('div', 'page-chapters');
      page.chapters.forEach(ch => {
        const block = el('div', 'chapter-block');
        const num = el('h3', 'chapter-num', `第 ${ch.num} 章`);
        const text = el('p', 'chapter-text', ch.text);
        block.append(num, text);
        chWrap.appendChild(block);
      });

      const inner = el('div', 'page-inner');
      const content = el('div', 'page-content');
      content.appendChild(chWrap);
      const pageNum = el('div', 'page-number', String(idx));
      inner.append(content, pageNum);
      div.append(bindingLeft, bindingRight, inner);
      return div;
    }

    if (page.type === 'end') {
      const endDiv = el('div', 'page-end');
      const numEl = el('h2', 'page-end-num', '248');
      const textEl = el('p', 'page-end-text', '二四八就是真理本身。');
      endDiv.append(numEl, textEl);

      const inner = el('div', 'page-inner');
      const content = el('div', 'page-content');
      content.appendChild(endDiv);
      const pageNum = el('div', 'page-number', String(idx));
      inner.append(content, pageNum);
      div.append(bindingLeft, bindingRight, inner);
      return div;
    }

    // blank
    const inner = el('div', 'page-inner');
    div.append(bindingLeft, bindingRight, inner);
    return div;
  });

  pageFlip.loadFromHTML(pageEls);

  const total = document.getElementById('page-total');
  if (total) total.textContent = `總頁數: ${pagesData.length}`;

  pageFlip.on('flip', (e) => {
    const pageNumEl = document.getElementById('page-num');
    if (pageNumEl) pageNumEl.textContent = `目前頁數: ${e.data}`;
  });
}

// ── Router ────────────────────────────
const routes = {
  '/':          renderHome,
  '/gods':      renderGods,
  '/doctrines': renderDoctrines,
  '/scripture': renderScripture,
};

let currentPath = null;

function navigate(path) {
  if (!routes[path]) path = '/';
  if (path === currentPath) return;
  currentPath = path;

  window.scrollTo(0, 0);
  updateNavActive(path);

  const app = document.getElementById('app');
  app.innerHTML = '';
  const page = routes[path]();
  app.appendChild(page);

  // Re-init Lucide icons
  if (window.lucide) lucide.createIcons();

  // Scroll reveal
  requestAnimationFrame(() => {
    setupScrollReveal();
    // Immediately reveal elements already in viewport
    document.querySelectorAll('.reveal, .reveal-right, .reveal-scale').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('visible');
      }
    });
  });

  // Scripture: init flipbook after DOM is ready
  if (path === '/scripture') {
    setTimeout(() => {
      if (window.St && window.St.PageFlip) {
        initFlipbook();
      } else {
        // wait for script to load
        const check = setInterval(() => {
          if (window.St && window.St.PageFlip) {
            clearInterval(check);
            initFlipbook();
          }
        }, 100);
      }
    }, 100);
  }
}

function handleRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1) || '/';
  navigate(path);
}

// ── Boot ──────────────────────────────
window.addEventListener('hashchange', handleRoute);
window.addEventListener('DOMContentLoaded', () => {
  // Init lucide icons in navbar
  if (window.lucide) lucide.createIcons();

  handleRoute();
});

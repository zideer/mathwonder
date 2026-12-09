/**
 * Interactive pages: daily challenge, experiments, games and the 404 island.
 */
import { challenges, formatChineseDate } from '../../src/data/challenges.js';
import { layout, url, esc, icons, sectionHead, breadcrumb, ctaBand } from './common.mjs';
import { challengeArchiveCard, image } from './components.mjs';

/* --------------------------------------------------------------- challenge */

export function challengePage() {
  const main = `<section class="challenge-hero">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url() }, { label: '每日挑战' }])}
      <div class="challenge-hero__grid">
        <div class="challenge-hero__copy">
          <p class="eyebrow"><span class="eyebrow__spark">${icons.spark}</span>每天一道好题</p>
          <h1>每日挑战</h1>
          <p class="challenge-hero__lead">不用计算器，也不用背公式。先自己想一想，卡住了看提示，最后再对答案。思路比结果更重要。</p>
          <div class="challenge-hero__meta">
            <time datetime="" data-challenge-page-date>${esc(formatChineseDate(new Date()))}</time>
            <span class="streak-chip" data-streak-chip>${icons.spark}<b data-streak-count>0</b> 天连续挑战</span>
          </div>
        </div>
        <div class="challenge-hero__note">
          <span class="challenge-hero__note-label">今天的小约定</span>
          <p>想满一分钟再看提示。<br />答错也没关系，弄清楚“为什么”才算赢。</p>
          <span class="challenge-hero__note-sign">— 岛主</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container challenge-layout">
      <div class="challenge-main">
        <div class="challenge-card challenge-card--full" data-challenge-page>
          <div class="challenge-card__head">
            <span class="challenge-card__tag" data-challenge-type>今日题目</span>
            <time class="challenge-card__date" data-challenge-date>${esc(formatChineseDate(new Date()))}</time>
          </div>
          <h2 data-challenge-title>正在加载今天的题目…</h2>
          <p class="challenge-card__question" data-challenge-question>数学小精灵正在搬题目，请稍候。</p>
          <div class="challenge-card__actions">
            <button class="btn btn--ghost" type="button" data-challenge-hint aria-expanded="false">${icons.hint} 看提示</button>
            <button class="btn btn--primary" type="button" data-challenge-answer aria-expanded="false">揭晓答案与解析</button>
          </div>
          <div class="challenge-reveal challenge-reveal--hint" data-challenge-hint-box hidden>
            <strong>一点点提示</strong><p></p>
          </div>
          <div class="challenge-reveal challenge-reveal--answer" data-challenge-answer-box hidden>
            <p class="challenge-reveal__answer"><span>答案</span><b></b></p>
            <strong>解析</strong><p></p>
          </div>
          <div class="challenge-card__footer">
            <button class="btn btn--small btn--mint" type="button" data-challenge-done>${icons.check} 我做出来了</button>
            <button class="btn btn--small btn--ghost" type="button" data-challenge-shuffle>${icons.refresh} 换一题练练</button>
            <span class="challenge-card__progress" data-challenge-progress></span>
          </div>
        </div>

        <aside class="challenge-principle">
          <span class="challenge-principle__mark" aria-hidden="true">“</span>
          <p>答案只是一个结果。真正留下来的，是你为了得到它而走过的路。</p>
        </aside>

        <div class="challenge-archive-head" id="archive">
          ${sectionHead({
            eyebrow: '挑战题库',
            title: '12 道题，随时加练',
            description: '没有“今日限定”。想多练一道，就打开下面的任意一题。每道题都有提示和完整解析。',
          })}
        </div>
        <div class="challenge-archive">${challenges.map((challenge, index) => challengeArchiveCard(challenge, index)).join('')}</div>
      </div>

      <aside class="challenge-side">
        <div class="side-card side-card--streak">
          <p class="side-card__label">你的挑战记录</p>
          <div class="streak-big"><b data-streak-count>0</b><span>天连续挑战</span></div>
          <p class="side-card__hint">记录只保存在这台设备的浏览器里，不会上传。</p>
          <button class="btn btn--small btn--ghost btn--block" type="button" data-streak-reset>重置记录</button>
        </div>
        <div class="side-card">
          <p class="side-card__label">挑战小贴士</p>
          <ol class="tips-list">
            <li><span>01</span>先把题目读完，别急着算。</li>
            <li><span>02</span>画个图、列个表，常常比硬算有用。</li>
            <li><span>03</span>得到答案后，换一种方法验算一次。</li>
            <li><span>04</span>说不清理由的答案，先别急着相信。</li>
          </ol>
        </div>
        <a class="side-card side-card--link" href="${url('games/')}">
          <span class="side-card__label">想再玩一会？</span>
          <strong>去数学小游戏 ${icons.arrow}</strong>
          <p>数字规律、图形分类、分数拼图、数字记忆和逻辑推理。</p>
        </a>
        <a class="side-card side-card--link" href="${url('labs/')}">
          <span class="side-card__label">想动手实验？</span>
          <strong>去奇妙实验室 ${icons.arrow}</strong>
          <p>拖动分数条、改变图形、抛一千次硬币。</p>
        </a>
      </aside>
    </div>
  </section>`;

  return layout({
    title: '每日挑战',
    description: '每天一道经过验证的小学数学思维题：趣味数学、逻辑谜题、数字谜与生活应用题，支持提示、答案和完整解析。',
    path: 'challenge/',
    active: 'challenge',
    bodyClass: 'page-challenge',
    main,
    script: 'challenge',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Quiz',
      name: 'MathWonder 每日挑战',
      url: 'https://zideer.github.io/mathwonder/challenge/',
      inLanguage: 'zh-CN',
      educationalLevel: '小学 1-6 年级',
    },
  });
}

/* ------------------------------------------------------------------- labs */

export function labsPage() {
  const main = `<section class="page-hero page-hero--labs">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url() }, { label: '数学实验室' }])}
      <div class="page-hero__grid">
        <div>
          <p class="eyebrow"><span class="eyebrow__spark">${icons.spark}</span>把数学拖一拖</p>
          <h1>奇妙数学实验室</h1>
          <p class="page-hero__lead">公式不是凭空出现的。拖动滑块、抛一抛硬币、改变图形的边长，你会亲眼看见规律是怎样长出来的。</p>
        </div>
        <figure class="page-hero__figure">
          ${image('topic-lab', '树屋实验室里的烧瓶、分数条和几何积木', { sizes: '(max-width: 900px) 90vw, 460px' })}
        </figure>
      </div>
    </div>
  </section>

  <nav class="lab-nav" aria-label="实验目录">
    <div class="container lab-nav__inner">
      <a href="#fraction"><span>01</span>分数比大小</a>
      <a href="#area"><span>02</span>面积与周长</a>
      <a href="#probability"><span>03</span>抛硬币</a>
      <a href="#sequence"><span>04</span>数列生长机</a>
      <a class="lab-nav__topic" href="${url('topics/lab/')}">读实验室文章 ${icons.arrow}</a>
    </div>
  </nav>

  <section class="section lab-exp-section" id="fraction">
    <div class="container">
      <div class="lab-exp__head">
        <span class="lab-exp__num">01</span>
        <div>
          <p class="eyebrow">分数实验</p>
          <h2>分数比大小：谁占的地方更大？</h2>
          <p>分母不同，分数就不能直接比分子。拖动两条分数条，让图形替你做判断。</p>
        </div>
      </div>
      <div class="lab-exp__grid">
        <div class="lab-stage" data-fraction-lab>
          <div class="fraction-compare">
            <div class="fraction-unit" data-fraction="a">
              <div class="fraction-unit__head"><span>第一条分数条</span><output data-fraction-value>2/3</output></div>
              <div class="fraction-bar" data-fraction-bar role="img" aria-label="第一条分数条的可视化"></div>
              <div class="fraction-controls">
                <label class="range-row"><span>平均分成 <b data-den-label>3</b> 份</span><input type="range" min="2" max="12" step="1" value="3" data-fraction-den aria-label="第一条分数条的分母" /></label>
                <label class="range-row"><span>取其中 <b data-num-label>2</b> 份</span><input type="range" min="0" max="3" step="1" value="2" data-fraction-num aria-label="第一条分数条取几份" /></label>
              </div>
            </div>
            <div class="fraction-unit" data-fraction="b">
              <div class="fraction-unit__head"><span>第二条分数条</span><output data-fraction-value>3/5</output></div>
              <div class="fraction-bar fraction-bar--alt" data-fraction-bar role="img" aria-label="第二条分数条的可视化"></div>
              <div class="fraction-controls">
                <label class="range-row"><span>平均分成 <b data-den-label>5</b> 份</span><input type="range" min="2" max="12" step="1" value="5" data-fraction-den aria-label="第二条分数条的分母" /></label>
                <label class="range-row"><span>取其中 <b data-num-label>3</b> 份</span><input type="range" min="0" max="5" step="1" value="3" data-fraction-num aria-label="第二条分数条取几份" /></label>
              </div>
            </div>
          </div>
          <p class="lab-result" data-fraction-result aria-live="polite"></p>
          <button class="btn btn--small btn--ghost" type="button" data-fraction-swap>${icons.refresh} 交换两条分数条</button>
        </div>
        <aside class="lab-why">
          <span class="lab-why__label">为什么会这样</span>
          <h3>比大小，其实是在找“公分母”</h3>
          <p>1/2 和 2/4 看起来不一样，涂色部分却一样大。把两条分数条都平均分成相同的份数，就能直接数格子比较。数学上，这叫“通分”。</p>
          <p class="lab-why__math">2/3 = 10/15，3/5 = 9/15，所以 2/3 &gt; 3/5。</p>
          <a class="link-arrow" href="${url('articles/fraction-magic/')}">读《分数为什么能比大小》 ${icons.arrow}</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="section lab-exp-section" id="area">
    <div class="container">
      <div class="lab-exp__head">
        <span class="lab-exp__num">02</span>
        <div>
          <p class="eyebrow">几何实验</p>
          <h2>面积与周长：一起变大，还是一前一后？</h2>
          <p>拖动长和宽，数一数网格。注意看：面积和周长有时一起变，有时一个变大、另一个却不变。</p>
        </div>
      </div>
      <div class="lab-exp__grid">
        <div class="lab-stage" data-area-lab>
          <div class="area-lab">
            <div class="area-lab__controls">
              <label class="range-row"><span>长 <b data-area-w-label>6</b> 格</span><input type="range" min="1" max="12" step="1" value="6" data-area-w aria-label="长方形的长" /></label>
              <label class="range-row"><span>宽 <b data-area-h-label>4</b> 格</span><input type="range" min="1" max="12" step="1" value="4" data-area-h aria-label="长方形的宽" /></label>
            </div>
            <div class="area-canvas" data-area-canvas aria-hidden="true"></div>
            <div class="area-outputs">
              <div><span>面积</span><strong data-area-value>24</strong><small>格</small></div>
              <div><span>周长</span><strong data-area-perimeter>20</strong><small>格</small></div>
              <div><span>长宽差</span><strong data-area-diff>2</strong><small>格</small></div>
            </div>
          </div>
          <p class="lab-result" data-area-result aria-live="polite"></p>
        </div>
        <aside class="lab-why">
          <span class="lab-why__label">为什么会这样</span>
          <h3>周长相同，正方形面积最大</h3>
          <p>周长固定时，长方形越“瘦”，面积越小；越接近正方形，面积越大。比如周长都是 24 格：1×11 只有 11 格，6×6 却有 36 格。这不是巧合，可以用平方差来证明。</p>
          <p class="lab-why__math">周长 24，长 + 宽 = 12；6 × 6 = 36 最大。</p>
          <a class="link-arrow" href="${url('articles/area-perimeter/')}">读《面积与周长，别再傻傻分不清》 ${icons.arrow}</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="section lab-exp-section" id="probability">
    <div class="container">
      <div class="lab-exp__head">
        <span class="lab-exp__num">03</span>
        <div>
          <p class="eyebrow">概率实验</p>
          <h2>抛硬币：为什么越抛越接近一半？</h2>
          <p>抛 10 次，正面可能多也可能少。抛 1000 次呢？亲手试一试，看看“频率”怎样慢慢靠近“概率”。</p>
        </div>
      </div>
      <div class="lab-exp__grid">
        <div class="lab-stage" data-probability-lab>
          <div class="coin-stage">
            <div class="coin" data-coin aria-hidden="true"><span class="coin__face coin__face--front">正</span><span class="coin__face coin__face--back">反</span></div>
            <div class="coin-stats">
              <div><span>总次数</span><strong data-coin-total>0</strong></div>
              <div><span>正面</span><strong data-coin-heads>0</strong></div>
              <div><span>正面比例</span><strong data-coin-rate>—</strong></div>
            </div>
          </div>
          <div class="prob-bars">
            <div class="prob-bar"><span class="prob-bar__label">正面</span><div class="prob-bar__track"><i data-coin-heads-bar style="width:0%"></i></div><b data-coin-heads-pct>0%</b></div>
            <div class="prob-bar prob-bar--alt"><span class="prob-bar__label">反面</span><div class="prob-bar__track"><i data-coin-tails-bar style="width:0%"></i></div><b data-coin-tails-pct>0%</b></div>
            <div class="prob-line" aria-hidden="true"><span>50% 理论线</span></div>
          </div>
          <div class="prob-recent"><span>最近 20 次</span><div data-coin-history aria-label="最近 20 次抛硬币结果"></div></div>
          <div class="lab-actions">
            <button class="btn btn--small btn--primary" type="button" data-coin-flip="1">抛 1 次</button>
            <button class="btn btn--small btn--ghost" type="button" data-coin-flip="10">抛 10 次</button>
            <button class="btn btn--small btn--ghost" type="button" data-coin-flip="100">抛 100 次</button>
            <button class="btn btn--small btn--ghost" type="button" data-coin-flip="1000">抛 1000 次</button>
            <button class="btn btn--small btn--ghost" type="button" data-coin-reset>${icons.refresh} 重置</button>
          </div>
        </div>
        <aside class="lab-why">
          <span class="lab-why__label">为什么会这样</span>
          <h3>大数定律不是“补偿”，是“稀释”</h3>
          <p>硬币没有记忆。连续出现 5 次正面，不意味着下一次更可能是反面。只是当次数越来越多，开头那几次的“偏差”会被后面的结果稀释，所以总比例会慢慢靠近 1/2。</p>
          <p class="lab-why__math">正面频率 = 正面次数 ÷ 总次数 → 1/2</p>
          <a class="link-arrow" href="${url('articles/probability-lab/')}">读《抛硬币十次，真的会五次正面吗》 ${icons.arrow}</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="section lab-exp-section" id="sequence">
    <div class="container">
      <div class="lab-exp__head">
        <span class="lab-exp__num">04</span>
        <div>
          <p class="eyebrow">代数实验</p>
          <h2>数列生长机：换一条规则，长出不同的形状</h2>
          <p>选择一条规律，再拖动 n。看数字和图形一起长大——规律不是死记的，它可以被看见。</p>
        </div>
      </div>
      <div class="lab-exp__grid">
        <div class="lab-stage" data-sequence-lab>
          <div class="seq-machine">
            <div class="seq-machine__controls">
              <label class="select-wrap"><span class="sr-only">选择数列规则</span>
                <select data-seq-type>
                  <option value="arithmetic">每次加 3</option>
                  <option value="geometric">每次乘 2</option>
                  <option value="square">平方数</option>
                  <option value="fibonacci">前两项之和</option>
                </select>
              </label>
              <label class="range-row"><span>看到第 <b data-seq-n-label>8</b> 项</span><input type="range" min="4" max="12" step="1" value="8" data-seq-n aria-label="数列显示到第几项" /></label>
            </div>
            <div class="seq-chips" data-seq-chips></div>
            <div class="seq-visual" data-seq-visual aria-hidden="true"></div>
            <div class="seq-rule" data-seq-rule></div>
          </div>
        </div>
        <aside class="lab-why">
          <span class="lab-why__label">为什么会这样</span>
          <h3>数列的“规则”，就是它的基因</h3>
          <p>等差是每次加同一个数，等比是每次乘同一个数，平方数则在“摆正方形”。斐波那契数列更特别：每一项都等于前两项之和，所以它的图形会像螺旋一样长大。</p>
          <p class="lab-why__math">1, 1, 2, 3, 5, 8, 13, 21 …</p>
          <a class="link-arrow" href="${url('articles/fibonacci-story/')}">读《斐波那契数列：兔子、花瓣和螺旋》 ${icons.arrow}</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container">
      ${sectionHead({ eyebrow: '实验之后', title: '把“看见”变成“想明白”', description: '实验能帮你发现规律，但真正理解还需要读一读、算一算、说一说。' })}
      <div class="lab-cta-row">
        <a class="lab-cta" href="${url('topics/lab/')}"><span>读完实验室专题</span><strong>8 篇深读 ${icons.arrow}</strong></a>
        <a class="lab-cta" href="${url('games/')}"><span>换一种玩法</span><strong>5 个数学小游戏 ${icons.arrow}</strong></a>
        <a class="lab-cta" href="${url('challenge/')}"><span>再挑战一下</span><strong>今日挑战 ${icons.arrow}</strong></a>
      </div>
    </div>
  </section>`;

  return layout({
    title: '数学实验室工作台：4 个互动实验',
    description: '4 个可交互的小学数学实验：分数条比大小、面积与周长、抛硬币概率模拟、数列生长机。拖动、观察、发现规律。',
    path: 'labs/',
    active: 'lab',
    bodyClass: 'page-labs',
    main,
    script: 'labs',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '奇妙数学实验室',
      url: 'https://zideer.github.io/mathwonder/labs/',
      inLanguage: 'zh-CN',
    },
  });
}

/* ------------------------------------------------------------------ games */

const gameMenu = [
  { id: 'sequence', num: '01', title: '数字规律猜猜看', desc: '找出下一个数', tag: '规律' },
  { id: 'shapes', num: '02', title: '图形分类', desc: '把图形送回自己的盒子', tag: '图形' },
  { id: 'fraction', num: '03', title: '分数拼图', desc: '拼出目标分数', tag: '分数' },
  { id: 'memory', num: '04', title: '数字记忆挑战', desc: '记住越来越长的数字', tag: '记忆' },
  { id: 'logic', num: '05', title: '逻辑小侦探', desc: '根据线索找出答案', tag: '推理' },
];

export function gamesPage() {
  const main = `<section class="page-hero page-hero--games">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url() }, { label: '数学小游戏' }])}
      <div class="page-hero__grid">
        <div>
          <p class="eyebrow"><span class="eyebrow__spark">${icons.spark}</span>玩着玩着就会了</p>
          <h1>五个数学小游戏</h1>
          <p class="page-hero__lead">不用背公式，也没有排行榜。选一个游戏，看看你的观察、记忆和推理能走多远。</p>
        </div>
        <div class="page-hero__figure games-hero-figure" aria-hidden="true">
          <span class="games-hero-tile">7</span>
          <span class="games-hero-tile">?</span>
          <span class="games-hero-tile">½</span>
          <span class="games-hero-tile">3</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--tight games-section">
    <div class="container games-layout">
      <nav class="games-menu" aria-label="选择游戏" role="tablist">
        ${gameMenu
          .map(
            (game, index) => `<button class="games-menu__item${index === 0 ? ' is-active' : ''}" type="button" role="tab" aria-selected="${index === 0}" aria-controls="game-${game.id}" id="tab-${game.id}" data-game-tab="${game.id}">
              <span class="games-menu__num">${game.num}</span>
              <span class="games-menu__copy"><strong>${esc(game.title)}</strong><small>${esc(game.desc)}</small></span>
              <span class="games-menu__tag">${esc(game.tag)}</span>
            </button>`,
          )
          .join('')}
        <div class="games-menu__note">
          <span>${icons.hint}</span>
          <p>所有游戏都可以只用键盘完成。分数只记录在当前页面，刷新即重置。</p>
        </div>
      </nav>

      <div class="games-stage">
        <section class="game-panel" id="game-sequence" role="tabpanel" aria-labelledby="tab-sequence" data-game-panel="sequence">
          <header class="game-panel__head">
            <p class="game-panel__eyebrow">游戏 01 · 数字规律</p>
            <h2>下一个数，会是什么？</h2>
            <p>观察数字之间怎样变化，从四个选项里选出下一个数。答错不扣分，看完解释再继续。</p>
          </header>
          <div class="game-hud"><span>答对 <b data-seq-score>0</b> 题</span><span>连对 <b data-seq-streak>0</b> 题</span></div>
          <div class="seq-stage">
            <div class="seq-row" data-seq-row aria-label="数列题目"></div>
            <p class="game-question">接下来是哪一个？</p>
            <div class="seq-options" data-seq-options></div>
            <p class="game-feedback" data-seq-feedback aria-live="polite"></p>
            <div class="game-actions">
              <button class="btn btn--small btn--primary" type="button" data-seq-next hidden>下一题 ${icons.arrow}</button>
              <button class="btn btn--small btn--ghost" type="button" data-seq-restart>${icons.refresh} 重新开始</button>
            </div>
          </div>
        </section>

        <section class="game-panel" id="game-shapes" role="tabpanel" aria-labelledby="tab-shapes" data-game-panel="shapes" hidden>
          <header class="game-panel__head">
            <p class="game-panel__eyebrow">游戏 02 · 图形分类</p>
            <h2>这些图形，该回哪个家？</h2>
            <p>先点一个图形，再点它所属的盒子。放对了会住进去，放错了会跳回来。</p>
          </header>
          <div class="game-hud"><span>已分类 <b data-shape-done>0</b> / 6</span><span>答错 <b data-shape-miss>0</b> 次</span></div>
          <div class="shape-stage">
            <div class="shape-tray" data-shape-tray aria-label="待分类的图形"></div>
            <p class="shape-status" data-shape-status aria-live="polite">先选一个图形。</p>
            <div class="shape-buckets">
              <div class="shape-bucket" data-shape-bucket-wrap="circle">
                <div class="shape-bucket__head"><span class="shape-bucket__dot shape-bucket__dot--circle"></span>圆形<span class="shape-bucket__count" data-bucket-count>0</span></div>
                <button class="shape-bucket__drop" type="button" data-shape-bucket="circle">放这里</button>
                <div class="shape-bucket__items" data-bucket-items="circle"></div>
              </div>
              <div class="shape-bucket" data-shape-bucket-wrap="triangle">
                <div class="shape-bucket__head"><span class="shape-bucket__dot shape-bucket__dot--triangle"></span>三角形<span class="shape-bucket__count" data-bucket-count>0</span></div>
                <button class="shape-bucket__drop" type="button" data-shape-bucket="triangle">放这里</button>
                <div class="shape-bucket__items" data-bucket-items="triangle"></div>
              </div>
              <div class="shape-bucket" data-shape-bucket-wrap="quad">
                <div class="shape-bucket__head"><span class="shape-bucket__dot shape-bucket__dot--quad"></span>四边形<span class="shape-bucket__count" data-bucket-count>0</span></div>
                <button class="shape-bucket__drop" type="button" data-shape-bucket="quad">放这里</button>
                <div class="shape-bucket__items" data-bucket-items="quad"></div>
              </div>
            </div>
            <div class="game-actions"><button class="btn btn--small btn--ghost" type="button" data-shape-restart>${icons.refresh} 换一组图形</button></div>
          </div>
        </section>

        <section class="game-panel" id="game-fraction" role="tabpanel" aria-labelledby="tab-fraction" data-game-panel="fraction" hidden>
          <header class="game-panel__head">
            <p class="game-panel__eyebrow">游戏 03 · 分数拼图</p>
            <h2>把目标分数拼出来</h2>
            <p>点击分数条上的格子，把它涂满。目标是涂出指定的分数，不是所有格子都要涂哦。</p>
          </header>
          <div class="game-hud"><span>通关 <b data-fraction-score>0</b> 关</span><span>目标 <b data-fraction-target>3/4</b></span></div>
          <div class="fraction-game">
            <div class="fraction-game__target">
              <div class="target-pie" data-target-pie aria-hidden="true"></div>
              <p>请拼出 <strong data-fraction-target-text>3/4</strong></p>
            </div>
            <div class="fraction-game__bar" data-fraction-pieces aria-label="可点击的分数格子"></div>
            <p class="fraction-game__readout" data-fraction-readout>已经涂了 0 块</p>
            <p class="game-feedback" data-fraction-feedback aria-live="polite"></p>
            <div class="game-actions">
              <button class="btn btn--small btn--primary" type="button" data-fraction-check>检查一下</button>
              <button class="btn btn--small btn--ghost" type="button" data-fraction-reset>清空重来</button>
              <button class="btn btn--small btn--primary" type="button" data-fraction-next hidden>下一关 ${icons.arrow}</button>
            </div>
          </div>
        </section>

        <section class="game-panel" id="game-memory" role="tabpanel" aria-labelledby="tab-memory" data-game-panel="memory" hidden>
          <header class="game-panel__head">
            <p class="game-panel__eyebrow">游戏 04 · 数字记忆</p>
            <h2>你能记住多长的数字？</h2>
            <p>数字会出现一会儿，然后消失。把它完整地输入出来。每答对一次，数字会变长一位。</p>
          </header>
          <div class="game-hud"><span>最高位数 <b data-memory-best>0</b></span><span>答对 <b data-memory-score>0</b> 次</span></div>
          <div class="memory-game">
            <div class="memory-display" data-memory-display aria-live="polite">准备好后，点“开始”。</div>
            <div class="memory-input-wrap">
              <input class="memory-input" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="输入你记住的数字" placeholder="在这里输入数字" data-memory-input disabled />
              <button class="btn btn--small btn--primary" type="button" data-memory-start>${icons.play} 开始</button>
              <button class="btn btn--small btn--primary" type="button" data-memory-submit disabled>提交答案</button>
            </div>
            <p class="game-feedback" data-memory-feedback aria-live="polite"></p>
            <p class="memory-hint">提示：把它读成两三位一组，会更容易记住。</p>
          </div>
        </section>

        <section class="game-panel" id="game-logic" role="tabpanel" aria-labelledby="tab-logic" data-game-panel="logic" hidden>
          <header class="game-panel__head">
            <p class="game-panel__eyebrow">游戏 05 · 逻辑推理</p>
            <h2>根据线索，找出答案</h2>
            <p>把每条线索都当作真的。如果几个答案都说得通，说明你漏看了某个条件。</p>
          </header>
          <div class="game-hud"><span>解决 <b data-logic-score>0</b> 个案件</span><span>案件 <b data-logic-index>1</b> / 4</span></div>
          <div class="logic-game">
            <p class="logic-case" data-logic-case></p>
            <p class="logic-question" data-logic-question></p>
            <ul class="logic-clues" data-logic-clues></ul>
            <div class="logic-options" data-logic-options></div>
            <p class="game-feedback" data-logic-feedback aria-live="polite"></p>
            <div class="game-actions">
              <button class="btn btn--small btn--primary" type="button" data-logic-next hidden>下一个案件 ${icons.arrow}</button>
              <button class="btn btn--small btn--ghost" type="button" data-logic-restart>${icons.refresh} 重新开始</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  </section>`;

  return layout({
    title: '数学小游戏',
    description: '5 个免费的数学小游戏：数字规律猜猜看、图形分类、分数拼图、数字记忆挑战、逻辑推理。无需注册，支持键盘操作。',
    path: 'games/',
    active: 'challenge',
    bodyClass: 'page-games',
    main,
    script: 'games',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'MathWonder 数学小游戏',
      url: 'https://zideer.github.io/mathwonder/games/',
      inLanguage: 'zh-CN',
    },
  });
}

/* ------------------------------------------------------------------- 404 */

export function notFoundPage() {
  const main = `<section class="notfound">
    <div class="container notfound__grid">
      <div class="notfound__copy">
        <p class="eyebrow"><span class="eyebrow__spark">${icons.spark}</span>海图之外</p>
        <h1><span>4</span><span class="notfound__zero">0</span><span>4</span></h1>
        <h2>这座小岛还没有被画进地图</h2>
        <p>可能是地址写错了，也可能是我们还没把小岛建好。别担心，你仍然可以从下面这些地方继续探险。</p>
        <div class="notfound__actions">
          <a class="btn btn--primary" href="${url()}">回到首页 ${icons.arrow}</a>
          <a class="btn btn--ghost" href="${url('explore/')}">探索全部文章</a>
        </div>
        <div class="notfound__links">
          <a href="${url('challenge/')}">每日挑战 ${icons.arrow}</a>
          <a href="${url('labs/')}">数学实验室 ${icons.arrow}</a>
          <a href="${url('games/')}">数学小游戏 ${icons.arrow}</a>
        </div>
      </div>
      <figure class="notfound__figure">
        ${image('topic-challenge', '漂浮小岛上的奖杯、骰子和谜题门', { sizes: '(max-width: 900px) 92vw, 480px' })}
        <figcaption>也许，下一个路口就会出现新的岛。</figcaption>
      </figure>
    </div>
  </section>`;

  return layout({
    title: '页面走丢了',
    description: '你访问的页面不存在。回到数学奇想岛首页，继续探索数学故事、实验与每日挑战。',
    path: '404.html',
    active: '',
    bodyClass: 'page-404',
    main,
  });
}
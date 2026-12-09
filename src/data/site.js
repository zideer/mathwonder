/**
 * Global site copy. All page templates read from here so text stays separate
 * from structure and can be edited without touching markup.
 */
export const site = {
  name: 'MathWonder',
  nameZh: '数学奇想岛',
  tagline: '数学，原来这么好玩！',
  description:
    '数学奇想岛是专为中国 1-6 年级小学生打造的数学思维探索网站：用故事、生活场景、互动实验和逻辑谜题，让孩子真正理解数学，而不是死记公式。',
  url: 'https://zideer.github.io/mathwonder/',
  locale: 'zh-CN',
  author: 'MathWonder 数学奇想岛',
  keywords: [
    '小学数学',
    '数学思维',
    '儿童数学',
    '数学启蒙',
    '数学游戏',
    '数学故事',
    '逻辑思维',
    '小学奥数思维',
  ],
  nav: [
    { label: '数学侦探社', short: '侦探社', href: 'topics/detective/', topic: 'detective' },
    { label: '奇妙实验室', short: '实验室', href: 'topics/lab/', topic: 'lab' },
    { label: '生活中的数学', short: '生活数学', href: 'topics/life/', topic: 'life' },
    { label: '数学故事馆', short: '故事馆', href: 'topics/stories/', topic: 'stories' },
    { label: '思维训练营', short: '思维营', href: 'topics/thinking/', topic: 'thinking' },
    { label: '每日挑战', short: '挑战', href: 'challenge/', page: 'challenge' },
  ],
};

export const home = {
  hero: {
    eyebrow: '给 1-6 年级的数学探险地图',
    title: ['数学，', '原来这么好玩！'],
    subtitle:
      '从一个小小的问题出发，发现数字的秘密、图形的魔法和逻辑的力量。这里没有枯燥的题海，只有值得追到底的好问题。',
    primary: { label: '开始奇妙探索', href: 'explore/' },
    secondary: { label: '今天挑战什么？', href: 'challenge/' },
    notes: ['无需注册', '没有广告', '不收集个人信息'],
  },
  stats: [
    { value: '26', label: '篇原创深读' },
    { value: '6', label: '大探索主题' },
    { value: '5', label: '个数学小游戏' },
    { value: '4', label: '个可视化实验' },
  ],
  discovery: {
    eyebrow: '今日发现',
    title: '每天认识一个数学的小秘密',
    description:
      '数学不在课本的角落里，它藏在日历、花瓣、硬币和一首诗里。今天，从一个你从没想过的问题开始。',
  },
  topicsSection: {
    eyebrow: '探索地图',
    title: '六个方向，六种打开数学的方式',
    description:
      '不必按顺序走。喜欢破案的去侦探社，喜欢动手的进实验室，喜欢听故事的坐进故事馆。每一条路，都通向同一种能力：真正地思考。',
  },
  featured: {
    eyebrow: '编辑精选',
    title: '值得慢慢读的几篇',
    description: '不是知识点清单，而是把一个好问题讲透。读完一篇，你会多一种看世界的方式。',
  },
  challengeSection: {
    eyebrow: '每日挑战',
    title: '今天，来一道有点意思的题',
    description:
      '不用计算器，也不用背公式。先自己想一想，再看提示，最后对答案。答错也没关系，思路比结果更重要。',
  },
  labSection: {
    eyebrow: '奇妙实验室',
    title: '把数学拖一拖，它就会说话',
    description:
      '公式不是凭空出现的。拖动手柄、改变数字、观察图形，你会亲眼看见规律是怎样长出来的。',
  },
  parent: {
    eyebrow: '写给家长',
    title: '我们相信，数学不是用来“刷”的',
    paragraphs: [
      '孩子算得快，不等于想得深。真正的数学思维，是遇到一个没见过的问题时，愿意观察、猜想、验证，并且能说清楚自己的理由。',
      '数学奇想岛上的每一篇文章，都从一个真实或有趣的问题出发，把“为什么”讲清楚，再留一道值得动手动脑的思考题。我们希望孩子在这里获得的，不是更多的公式，而是面对未知时的从容。',
    ],
    points: [
      { title: '讲透一个，胜过刷完十页', text: '每篇只聚焦一个核心概念，用故事、例子和反例把它讲明白。' },
      { title: '答案重要，思路更重要', text: '所有思考题都给出提示和完整解析，鼓励孩子先猜、再验证。' },
      { title: '干净、安全、无干扰', text: '没有广告、没有排名、不收集儿童个人信息，也不需要注册账号。' },
    ],
    cta: { label: '了解这座小岛', href: 'about/' },
  },
  discoveryPool: [
    {
      article: 'zero-story',
      kicker: '数字的秘密',
      text: '在没有“0”的年代，人们怎样表示“什么都没有”？一个看似简单的小圆圈，花了人类一千多年才被真正接受。',
    },
    {
      article: 'pi-story',
      kicker: '圆形的秘密',
      text: '无论圆有多大，周长除以直径总是同一个数。古人为了算准它，把圆切成过一万六千边形。',
    },
    {
      article: 'symmetry',
      kicker: '图形的魔法',
      text: '蝴蝶的翅膀、窗上的剪纸、镜子里的你——对称让世界看起来舒服，也让数学变得优雅。',
    },
  ],
  featuredSlugs: ['weighing', 'area-perimeter', 'supermarket-math', 'golden-ratio', 'logic-grid'],
};

export const aboutPage = {
  eyebrow: '关于数学奇想岛',
  title: '让每个孩子，都拥有一次“啊，原来如此”的时刻',
  intro:
    'MathWonder 数学奇想岛是一个面向中国 1-6 年级小学生的公益性质数学思维网站。我们不做题海，也不贩卖焦虑，只想把数学里那些真正迷人的部分，认真讲给孩子听。',
  story: [
    '很多孩子对数学的第一印象，是一张写满算式的纸。可数学本来不是这样的。它诞生于分粮食、量土地、看星星，诞生于人类对“为什么”的好奇。',
    '我们想把这些好奇还给孩子：为什么井盖是圆的？为什么一个月有时 28 天、有时 31 天？为什么 0.999… 会等于 1？这些问题没有标准答案模板，却能让一个孩子真正开始思考。',
    '于是有了数学奇想岛。我们用故事搭建场景，用实验呈现规律，用谜题训练推理，再把每一道题的“为什么”讲清楚。',
  ],
  principles: [
    {
      title: '先理解，再熟练',
      text: '不理解的计算，只是手速。每篇文章都先回答“为什么”，再谈“怎么算”。',
      color: 'sky',
    },
    {
      title: '允许慢慢想',
      text: '好问题值得多想一会儿。提示和答案都放在点击之后，把思考的时间留给孩子。',
      color: 'orange',
    },
    {
      title: '准确，再有趣',
      text: '所有数学结论都经过验算，涉及数学史的内容只讲有依据的事实，不编造传奇。',
      color: 'mint',
    },
  ],
  audience: [
    { title: '小学生', text: '1-6 年级都可以找到适合自己的内容，低年级看故事和图形，高年级挑战推理与证明。' },
    { title: '家长', text: '每篇文章标注适合年级、难度与阅读时间，方便你为孩子挑选，也适合亲子共读。' },
    { title: '老师', text: '欢迎把站内的实验、谜题用于课堂导入或课后拓展，注明来源即可。' },
  ],
  safety: {
    title: '关于隐私与安全',
    list: [
      '本站不设账号系统，不收集姓名、手机号、邮箱等任何个人信息。',
      '收藏和阅读进度只保存在你自己设备的浏览器 localStorage 中，不会上传。',
      '没有广告、没有第三方统计脚本、没有外链营销。',
      '文章内容面向儿童，语言与例子均经过适龄性检查。',
    ],
  },
  faq: [
    {
      q: '需要注册或付费吗？',
      a: '不需要。数学奇想岛完全免费，也不需要注册。收藏和阅读进度保存在本机浏览器里。',
    },
    {
      q: '孩子应该从哪一篇开始？',
      a: '低年级可以从「生活中的数学」和「数学故事馆」开始；中高年级可以试试「数学侦探社」和「思维训练营」。也可以在探索页按年级筛选。',
    },
    {
      q: '站内的数学结论可靠吗？',
      a: '每篇文章的例题和思考题都经过验算，答案附有完整解析。数学史部分只采用有明确史料依据的说法，对存在争议的传说会特别注明。',
    },
    {
      q: '可以在课堂上使用吗？',
      a: '可以。欢迎老师在课堂中引用站内的题目与实验思路，请保留来源说明，不要用于商业售卖。',
    },
  ],
};
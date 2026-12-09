/**
 * Six exploration topics. `accent` maps to the design-token colour used for
 * labels, underlines and illustration palettes.
 */
export const topics = [
  {
    slug: 'detective',
    name: '数学侦探社',
    short: '侦探社',
    serial: '01',
    accent: 'orange',
    kicker: '线索 · 推理 · 破案',
    tagline: '每一个数字，都会留下脚印',
    description:
      '数列里藏着规律，证词里藏着矛盾，天平上藏着答案。学会观察、假设和验证，你就能像侦探一样，用数学破解看起来毫无头绪的谜题。',
    image: 'topic-detective',
    imageAlt: '小侦探拿着放大镜，在奶油色房间里追踪发光的数字脚印',
    grades: '2-6 年级',
    skills: ['观察', '推理', '验证'],
    prompt: '先别急着算，找出“谁在说谎”。',
  },
  {
    slug: 'lab',
    name: '奇妙数学实验室',
    short: '实验室',
    serial: '02',
    accent: 'sky',
    kicker: '实验 · 观察 · 发现',
    tagline: '把公式拆开，看看里面有什么',
    description:
      '分数为什么能比大小？同样长的篱笆，怎样围出更大的面积？抛硬币十次，真的会五次正面吗？动手做实验，让抽象的数学变得看得见、摸得着。',
    image: 'topic-lab',
    imageAlt: '树屋实验室里的烧瓶、分数条和几何积木',
    grades: '2-6 年级',
    skills: ['实验', '归纳', '建模'],
    prompt: '改变一个数字，猜猜看会发生什么。',
  },
  {
    slug: 'life',
    name: '生活中的数学',
    short: '生活数学',
    serial: '03',
    accent: 'mint',
    kicker: '超市 · 日历 · 预算',
    tagline: '数学不在课本里，它在你身边',
    description:
      '比较单价、安排时间、调整食谱、规划零花钱——大人每天都在用数学做决定。学会这些，你会发现数学不是考试科目，而是一种生活能力。',
    image: 'topic-life',
    imageAlt: '孩子提着购物篮，在温暖的市集里看水果与时钟',
    grades: '1-6 年级',
    skills: ['应用', '估算', '规划'],
    prompt: '今天去超市，试着算一次真正的账。',
  },
  {
    slug: 'stories',
    name: '数学故事馆',
    short: '故事馆',
    serial: '04',
    accent: 'lavender',
    kicker: '人物 · 历史 · 传奇',
    tagline: '每个符号背后，都有一段旅程',
    description:
      '数字 0 曾被当作“多余的记号”，圆周率曾被无数人用一生去逼近。坐进故事馆，听数学怎样从古人的手指、账簿和星空里，一步步走到今天。',
    image: 'topic-stories',
    imageAlt: '一本打开的大书里升起城堡、圆形与数字角色',
    grades: '3-6 年级',
    skills: ['理解', '溯源', '联结'],
    prompt: '一个符号，也可能有一千年的故事。',
  },
  {
    slug: 'thinking',
    name: '思维训练营',
    short: '思维营',
    serial: '05',
    accent: 'butter',
    kicker: '观察 · 归纳 · 空间',
    tagline: '换一种看法，难题就松动了',
    description:
      '同样一道题，有人只会正着算，有人会倒着想；有人看到点，有人看到整个图形。观察力、归纳、逆向思考、空间想象——这些能力，都可以被刻意练习。',
    image: 'topic-thinking',
    imageAlt: '孩子的大脑里浮现齿轮、拼图和迷宫',
    grades: '2-6 年级',
    skills: ['观察', '逆向', '空间'],
    prompt: '如果正面走不通，试试从终点往回走。',
  },
  {
    slug: 'puzzle',
    name: '数学挑战岛',
    short: '挑战岛',
    serial: '06',
    accent: 'rose',
    kicker: '谜题 · 闯关 · 灵光',
    tagline: '难一点，才好玩',
    description:
      '火柴棒、数字谜、逻辑表格和脑筋急转弯，专治“一看就会、一做就卡”。每道题都有提示和完整解析，卡住的时候，允许自己多试几次。',
    image: 'topic-challenge',
    imageAlt: '漂浮小岛上的奖杯、骰子、火柴棒和谜题门',
    grades: '3-6 年级',
    skills: ['试错', '推演', '灵光'],
    prompt: '答案藏在第二个想法里。',
  },
];

export function getTopic(slug) {
  return topics.find((topic) => topic.slug === slug);
}
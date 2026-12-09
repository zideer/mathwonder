/**
 * Content for the five maths mini-games. Keeping the puzzle copy here means
 * games.js only contains interaction logic and can be extended without
 * touching the UI layer.
 */

export const logicCases = [
  {
    title: '消失的饼干',
    scene: '桌上的饼干少了一块。小满、阿豆和米粒都摇头。',
    question: '是谁吃了饼干？',
    clues: ['只有一个人说了真话。', '小满说：“不是我。”', '阿豆说：“是小满。”', '米粒说：“不是我。”'],
    options: ['小满', '阿豆', '米粒'],
    answer: 2,
    explain:
      '假设是小满吃的：小满说假话，阿豆说真话，米粒说真话，有两句真话，不符合。假设是阿豆吃的：小满和米粒都说了真话，也不符合。假设是米粒吃的：只有小满说了真话，正好符合“只有一个人说真话”。所以是米粒。',
  },
  {
    title: '全贴错的标签',
    scene: '三个盒子分别装着苹果、橘子和混合水果，但三个标签全贴错了。',
    question: '应该从哪个盒子拿出一个水果，才能判断所有盒子？',
    clues: ['标签分别是“苹果”“橘子”“混合”。', '每个标签都和盒子里真正的东西不一样。', '只能从一个盒子里取出一个水果。'],
    options: ['标着“苹果”的盒子', '标着“橘子”的盒子', '标着“混合”的盒子'],
    answer: 2,
    explain:
      '从标着“混合”的盒子取一个。因为这个标签一定是错的，所以盒子里不可能混合，只可能是单一水果。如果取出苹果，这盒就是苹果；剩下标“橘子”的盒子不可能是橘子，也不可能是苹果（苹果已确定），只能是混合；标“苹果”的盒子就是橘子。取出橘子时同理。',
  },
  {
    title: '八个球和一个重球',
    scene: '8 个外观相同的球里，有 1 个比其他球略重。用一台没有砝码的天平找它。',
    question: '最少称几次，才能保证找出重球？',
    clues: ['天平可以比较左右两堆球。', '每一次称量都只有“左重、右重、一样重”三种结果。', '要保证找到，而不是碰运气。'],
    options: ['2 次', '3 次', '4 次'],
    answer: 0,
    explain:
      '第一次把 8 个球分成 3、3、2 三组，称 3 个对 3 个。如果一样重，重球在剩下的 2 个里，第二次称这 2 个即可。如果一边重，重球就在重的 3 个里；第二次取其中 2 个各放一边，若一样重就是第 3 个，否则就是较重的那一个。所以 2 次一定够。',
  },
  {
    title: '排队的小侦探',
    scene: '小北、小西、小南、小东四个人排队，谁也不知道自己该站哪儿。',
    question: '排在第二个的是谁？',
    clues: ['小南站在最右边。', '小北不站在两端。', '小西站在小北的左边。', '小东紧挨在小北的右边。'],
    options: ['小西', '小北', '小东'],
    answer: 1,
    explain:
      '小南在最右边，占第 4 位。小北不在两端，只能在第 2 或第 3 位。如果小北在第 3 位，小东要站在他右边，就只能站第 4 位，可第 4 位已经是小南，矛盾。所以小北在第 2 位，小西在第 1 位，小东在第 3 位，小南在第 4 位。',
  },
];

export const fractionLevels = [
  { num: 2, den: 3 },
  { num: 3, den: 4 },
  { num: 3, den: 5 },
  { num: 5, den: 6 },
  { num: 3, den: 8 },
  { num: 4, den: 5 },
];

/**
 * Shapes used by the classification game. `shape` drives the SVG element that
 * is drawn; `kind` is the bucket it belongs to. Colours are intentionally the
 * same for every shape so children classify by sides, not by colour.
 */
export const shapeDeck = [
  { kind: 'circle', name: '圆形', shape: { el: 'circle', cx: 32, cy: 32, r: 24 } },
  { kind: 'circle', name: '圆形', shape: { el: 'circle', cx: 32, cy: 32, r: 17 } },
  { kind: 'triangle', name: '三角形', shape: { el: 'path', d: 'M32 8 56 54H8Z' } },
  { kind: 'triangle', name: '三角形', shape: { el: 'path', d: 'M12 52V16l40 36Z' } },
  { kind: 'triangle', name: '三角形', shape: { el: 'path', d: 'M8 54 20 14l36 34Z' } },
  { kind: 'quad', name: '四边形', shape: { el: 'path', d: 'M10 10h44v44H10Z' } },
  { kind: 'quad', name: '四边形', shape: { el: 'path', d: 'M6 20h52v28H6Z' } },
  { kind: 'quad', name: '四边形', shape: { el: 'path', d: 'M14 22h36l-8 22H6Z' } },
  { kind: 'quad', name: '四边形', shape: { el: 'path', d: 'M12 20h40l-8 28H20Z' } },
];
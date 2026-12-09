/**
 * Daily challenge bank. Every answer has been recomputed and verified.
 * The daily pick rotates deterministically with the calendar date.
 */
export const challenges = [
  {
    id: 'cats-mice',
    title: '三只猫与九只猫',
    type: '趣味数学',
    grades: [4, 6],
    difficulty: 2,
    question: '3 只猫在 3 天里捉了 3 只老鼠。照这样的速度，9 只猫在 9 天里能捉多少只老鼠？',
    hint: '先算 1 只猫在 3 天里捉几只老鼠，再算 1 只猫在 9 天里捉几只。',
    answer: '27 只',
    explain:
      '3 只猫 3 天捉 3 只，说明 1 只猫 3 天捉 1 只。那么 1 只猫 9 天捉 3 只，9 只猫 9 天就是 9 × 3 = 27 只。注意不要直接把 3 只猫、3 天、3 只老鼠同时乘 9。',
  },
  {
    id: 'bottle-exchange',
    title: '空瓶换汽水',
    type: '生活应用',
    grades: [4, 6],
    difficulty: 2,
    question:
      '商店规定 3 个空瓶可以换 1 瓶汽水。小满买了 10 瓶，喝完后用空瓶去换，最多还能喝到多少瓶？（不能借空瓶）',
    hint: '一步一步来：第一次用 9 个空瓶换，换完喝掉后又会产生新的空瓶。',
    answer: '14 瓶',
    explain:
      '先喝 10 瓶，得到 10 个空瓶。用 9 个换 3 瓶，剩 1 个空瓶；喝完 3 瓶后共有 4 个空瓶。再用 3 个换 1 瓶，剩 1 个空瓶；喝完后又剩 2 个空瓶，不够再换。总共喝到 10 + 3 + 1 = 14 瓶。',
  },
  {
    id: 'clock-strikes',
    title: '时钟敲几下',
    type: '生活应用',
    grades: [3, 5],
    difficulty: 2,
    question: '时钟敲 6 下用了 5 秒。照这样的速度，敲 12 下要用多少秒？',
    hint: '敲 6 下，中间有几个间隔？每个间隔用多长时间？',
    answer: '11 秒',
    explain:
      '敲 6 下之间有 5 个间隔，共 5 秒，所以每个间隔 1 秒。敲 12 下之间有 11 个间隔，需要 11 秒。不要直接用 12 ÷ 6 × 5，那是把“敲击次数”和“间隔数”混淆了。',
  },
  {
    id: 'folded-rope',
    title: '对折三次剪一刀',
    type: '图形推理',
    grades: [4, 6],
    difficulty: 3,
    question: '一根绳子对折 3 次后，从折好的绳子中间剪一刀，最多能得到多少段？',
    hint: '对折 1 次是几层？2 次、3 次呢？剪一刀会同时剪断所有层。',
    answer: '9 段',
    explain:
      '对折 1 次有 2 层，剪一刀得到 3 段；对折 2 次有 4 层，得到 5 段；对折 3 次有 8 层，剪一刀相当于在原绳上剪 8 个位置，得到 9 段。规律是 2 的对折次数次方再加 1。',
  },
  {
    id: 'fathers-sons',
    title: '两个爸爸和两个儿子',
    type: '逻辑谜题',
    grades: [2, 4],
    difficulty: 1,
    question: '两个爸爸和两个儿子一起去钓鱼，每人钓一条鱼，一共却只有 3 条鱼。这是怎么回事？',
    hint: '一个人可以同时是爸爸，也是儿子。想一想祖孙三代。',
    answer: '去的是祖孙三人：爷爷、爸爸、孩子。',
    explain:
      '爷爷是爸爸的爸爸，爸爸是孩子的爸爸，所以有两个爸爸；爸爸是爷爷的儿子，孩子是爸爸的儿子，所以有两个儿子。三个人重叠了身份，每人钓一条，正好 3 条。',
  },
  {
    id: 'candy-remainder',
    title: '分不完的糖果',
    type: '数字谜',
    grades: [5, 6],
    difficulty: 3,
    question:
      '一堆糖果，平均分给 3 个小朋友多 2 颗，平均分给 4 个小朋友多 3 颗，平均分给 5 个小朋友多 4 颗。这堆糖果最少有多少颗？',
    hint: '每次“多”的颗数都比人数少 1。如果再加 1 颗，会发生什么？',
    answer: '59 颗',
    explain:
      '每种分法都差 1 颗就能正好分完，所以糖果数加 1 后，能同时被 3、4、5 整除。3、4、5 的最小公倍数是 60，所以糖果至少有 60 − 1 = 59 颗。验证：59 ÷ 3 余 2，59 ÷ 4 余 3，59 ÷ 5 余 4，符合。',
  },
  {
    id: 'stairs',
    title: '从 1 楼到 6 楼',
    type: '生活应用',
    grades: [3, 5],
    difficulty: 2,
    question: '小明从 1 楼走到 3 楼用了 6 分钟。照这样的速度，从 1 楼走到 6 楼需要多少分钟？',
    hint: '从 1 楼到 3 楼，走了几层楼梯？到 6 楼呢？',
    answer: '15 分钟',
    explain:
      '从 1 楼到 3 楼只走了 2 层楼梯，所以每层用 3 分钟。从 1 楼到 6 楼要走 5 层楼梯，共 5 × 3 = 15 分钟。不要把楼层数直接当成楼梯层数。',
  },
  {
    id: 'square-corner',
    title: '剪掉一个角',
    type: '图形推理',
    grades: [2, 4],
    difficulty: 1,
    question: '一张正方形纸，沿直线剪掉一个角（剪线不经过其他顶点），剩下的纸有几个角？',
    hint: '剪掉一个角，会多出几个新的角？画一画就知道了。',
    answer: '5 个角',
    explain:
      '原来有 4 个角，剪掉 1 个角，同时剪出 2 个新的角，所以剩下 4 − 1 + 2 = 5 个角。如果剪线经过其他顶点，答案会不同，所以题目特别说明“不经过其他顶点”。',
  },
  {
    id: 'look-and-say',
    title: '读出下一个数',
    type: '数字规律',
    grades: [4, 6],
    difficulty: 3,
    question: '观察数列：1、11、21、1211、111221、？ 下一个数是多少？',
    hint: '不要用加减乘除。试着把前一个数“读”出来：几个几？',
    answer: '312211',
    explain:
      '后一个数是在描述前一个数：1 读作“1 个 1”，写成 11；11 读作“2 个 1”，写成 21；21 读作“1 个 2、1 个 1”，写成 1211；1211 读作“1 个 1、1 个 2、2 个 1”，写成 111221；111221 读作“3 个 1、2 个 2、1 个 1”，写成 312211。',
  },
  {
    id: 'twenty-four',
    title: '算 24 点',
    type: '趣味数学',
    grades: [5, 6],
    difficulty: 3,
    question: '用 3、3、8、8 四个数，每个数恰好用一次，通过加、减、乘、除和括号，算出 24。',
    hint: '不要只想着把数凑成整数。中间结果出现分数，也可能通向 24。',
    answer: '8 ÷ (3 − 8 ÷ 3) = 24',
    explain:
      '先算 8 ÷ 3 = 8/3；再算 3 − 8/3 = 9/3 − 8/3 = 1/3；最后 8 ÷ 1/3 = 8 × 3 = 24。四个数 3、3、8、8 各用了一次。',
  },
  {
    id: 'guarantee-red',
    title: '保证摸到红球',
    type: '概率与可能',
    grades: [4, 6],
    difficulty: 2,
    question: '一个袋子里有 3 个红球和 2 个蓝球，球除颜色外完全相同。看不见袋子里，至少要摸出几个球，才能保证其中一定有红球？',
    hint: '考虑最倒霉的情况：前几次都摸到了蓝球。',
    answer: '3 个',
    explain:
      '最倒霉的情况是先摸出 2 个蓝球，此时袋子里只剩红球。所以再摸第 3 个时，一定是红球。要“保证”有红球，必须考虑最不利的情况，而不是碰运气。',
  },
  {
    id: 'age-problem',
    title: '几年后是 3 倍',
    type: '生活应用',
    grades: [4, 6],
    difficulty: 2,
    question: '爸爸今年 36 岁，儿子今年 8 岁。几年后，爸爸的年龄正好是儿子的 3 倍？',
    hint: '两人的年龄差始终不变。当爸爸是儿子的 3 倍时，年龄差是儿子年龄的几倍？',
    answer: '6 年后',
    explain:
      '两人的年龄差是 36 − 8 = 28 岁，永远不变。当爸爸是儿子的 3 倍时，年龄差等于儿子的 2 倍，所以那时儿子 28 ÷ 2 = 14 岁。儿子现在 8 岁，还需要 14 − 8 = 6 年。验证：6 年后爸爸 42 岁，儿子 14 岁，42 = 3 × 14。',
  },
];

export function dateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDailyChallenge(date = new Date()) {
  const dayNumber = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000,
  );
  return challenges[((dayNumber % challenges.length) + challenges.length) % challenges.length];
}

export function formatChineseDate(date = new Date()) {
  const week = ['日', '一', '二', '三', '四', '五', '六'];
  return `${date.getFullYear()} 年 ${date.getMonth() + 1} 月 ${date.getDate()} 日 · 星期${week[date.getDay()]}`;
}
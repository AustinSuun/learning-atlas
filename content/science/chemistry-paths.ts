import type { Goal, Timeline } from '../../src/model'

export const chemistryGoals: Goal[] = [
  {
    id: 'chemistry-goal-filter', subject: 'chemistry', title: '解释为什么滤纸滤不掉糖',
    description: '沿着糖和沙子各自的去向，判断一次分离能解决什么问题。',
    targets: ['chemistry-filter'],
    task: '在纸上画出一杯含粗沙和已溶解糖的水经过普通滤纸之后的样子。标出沙子、糖、水各在哪里，再用一句话解释为什么清澈不能保证水可以喝。',
  },
  {
    id: 'chemistry-goal-rust', subject: 'chemistry', title: '解释自行车掉漆后为什么容易生锈',
    description: '把涂层、空气和水分放进同一张对照表，用已有记录验证解释。',
    targets: ['chemistry-rust', 'chemistry-air'],
    task: '在纸上给三块铁分别标出干燥有氧、潮湿有氧、潮湿少氧。圈出更容易明显生锈的一块，标出能单独比较湿度影响的一对，再说明完整涂层阻断了哪些接触。',
  },
  {
    id: 'chemistry-goal-mineral', subject: 'chemistry', title: '检查“每份含钙量”有没有算错',
    description: '区分含钙化合物的质量和钙元素本身的质量。',
    targets: ['chemistry-formula-mass', 'chemistry-salt'],
    task: '一张虚构材料标签写着“每份含碳酸钙 500 毫克”。已知 Ca、C、O 的相对原子质量约为 40、12、16。先用 Ca²⁺ 和 CO₃²⁻ 写出 CaCO₃，算出钙占 40%，再核对一份约有 200 毫克钙。',
  },
  {
    id: 'chemistry-goal-crystal', subject: 'chemistry', title: '用溶解度表预估冷却后析出多少克晶体',
    description: '从水量和已溶解的量判断降温后是否会有剩余晶体。',
    targets: ['chemistry-crystal'],
    task: '假设 150 克水中已溶解 66 克某物质。降温后每 100 克水最多溶 36 克，水量不变，不形成含结晶水的晶体。画两栏分别分配能留在溶液中的 54 克和析出的 12 克，再验算质量总和。',
  },
  {
    id: 'chemistry-goal-dilution', subject: 'chemistry', title: '把一份糖水调到指定浓度',
    description: '先锁定没有变的糖，再反推应添多少水。只需纸笔。',
    targets: ['chemistry-dilution'],
    task: '把 240 克、15% 的糖水稀释至 9%。算出原有糖量、最后总质量和要加的水。检查原有 36 克糖，最后 400 克，应加 160 克。再用 36 ÷ 400 反算。',
  },
  {
    id: 'chemistry-goal-oil', subject: 'chemistry', title: '解释油和水为什么会分层',
    description: '从分子的连接、形状和极性出发，理解水为什么容易包围糖分子。',
    targets: ['chemistry-water'],
    task: '画出二氧化碳和水的键偏向箭头，判断谁能相互抵消。再用水、糖和油分子之间的作用解释混溶差异，区分“是否相溶”和“分层后谁在上面”。',
  },
  {
    id: 'chemistry-goal-yield', subject: 'chemistry', title: '从反应方程式判断谁先耗尽',
    description: '把原子守恒、微粒数量和比例接起来，求理论上限。',
    targets: ['chemistry-limiting'],
    task: '纸上模型 2A + 3B → C。若有 8 摩尔 A 与 9 摩尔 B，先将各自的量除以系数。核对 B 先耗尽，理论上形成 3 摩尔 C，剩 2 摩尔 A。',
  },
  {
    id: 'chemistry-goal-cell', subject: 'chemistry', title: '画出电池放电时电子走的路',
    description: '用电学和化学两种说法解释同一节电池的正负极与内部通路。',
    targets: ['chemistry-battery'],
    task: '只看电池示意图。标出发生氧化和还原的电极，给外电路画两支反向箭头，分别代表电子运动和常规电流。解释内部离子通路中断时为什么电流难以维持。',
  },
  {
    id: 'chemistry-goal-soda', subject: 'chemistry', title: '解释气泡水为什么越放越没气',
    description: '把开盖前后的一瓶水分成气相和液相，跟踪二氧化碳的分压与平衡。',
    targets: ['chemistry-gas'],
    task: '画出开盖前、刚开盖、放置一段时间三种状态。分别标出液面上二氧化碳分压和液体中溶解量的变化先后。用亨利定律解释为什么开盖后不会在一瞬间达到新平衡。',
  },
  {
    id: 'chemistry-goal-ph', subject: 'chemistry', title: '读懂 pH 倍数和缓冲作用',
    description: '理解一个数字为什么能代表十倍差距，以及什么会让它暂时保持稳定。',
    targets: ['chemistry-buffer'],
    task: '比较 pH 4 和 pH 7 的两份样品，指出前者的氢离子活度为后者的 1000 倍。画出弱酸和共轭碱互相转化的两支箭头，指出哪一边负责接收外来的质子。',
  },
  {
    id: 'chemistry-goal-balance', subject: 'chemistry', title: '判断一份水样有没有形成沉淀的趋势',
    description: '从离子式、反应商和溶度积开始，区分平衡趋势与反应速度。',
    targets: ['chemistry-ksp', 'chemistry-rate'],
    task: '按假想一比一盐的稀溶液模型，取溶度积为 6 × 10⁻⁶，两种自由离子浓度均为 0.003 摩尔/升。算出离子积 9 × 10⁻⁶，比较大小，并写一句为什么不能仅凭这些数字推断多久能看到固体。',
  },
  {
    id: 'chemistry-goal-energy', subject: 'chemistry', title: '解释为什么吸热过程也可能自发进行',
    description: '把焓和熵放到同一种能量单位，判断温度什么时候改变结论。',
    targets: ['chemistry-free-energy', 'chemistry-catalyst'],
    task: '简化模型里，焓变 25 千焦/摩尔，熵变 100 焦/(摩尔·开尔文)，在所考察温度范围视为常量。核对 200 和 300 开尔文时自由能变化分别为 +5 和 −5 千焦/摩尔。说明为何催化剂无法改变这两个数的符号。',
  },
  {
    id: 'chemistry-goal-organic', subject: 'chemistry', title: '从结构式辨认生活中的有机物',
    description: '先数每个碳的连接，再看结构中哪一部分决定它属于哪一类。',
    targets: ['chemistry-isomer', 'chemistry-group'],
    task: '画出四个碳的直链与分支两种骨架，并补足氢。再分别圈出 CH₃CH₂OH 和 CH₃COOH 中的官能团。自检两种烃的分子式相同，两种含氧化合物则分别属于醇和羧酸。',
  },
  {
    id: 'chemistry-goal-shape', subject: 'chemistry', title: '判断分子模型能否与镜像重合',
    description: '从平面的结构式找出四面体碳，再沿各条连接辨认四个基团。',
    targets: ['chemistry-chiral'],
    task: '分别圈出 CH₃—CH(OH)—CH₂—CH₃ 和 CH₃—CH(OH)—CH₃ 中连接羟基的碳。把它连接的四个基团写在图旁，比较哪一个有两个相同的甲基。说明为什么只有第一种分子的该位置是手性中心。',
  },
  {
    id: 'chemistry-goal-order', subject: 'chemistry', title: '从三行数据判断反应速率如何随浓度变化',
    description: '每次只改变一项浓度，比较初始速率的倍数。',
    targets: ['chemistry-order'],
    task: '三行假想数据按甲浓度、乙浓度、初始速率的顺序排列，依次为（1，1，3）、（2，1，12）、（1，2，6）。同一列内单位一致，温度等条件不变。按幂函数速率模型，分别核对甲、乙的反应级数为二级和一级，再预测两者浓度都变为 2 时速率为 24。',
  },
]

export const chemistryTimeline: Timeline[] = [
  {
    subject: 'chemistry', time: '18 世纪末', title: '把空气也放进质量账',
    body: '拉瓦锡等人用定量称量研究燃烧。把反应前后的气体也计入，质量变化的表象便能与守恒联系起来。',
    lesson: 'chemistry-mass',
  },
  {
    subject: 'chemistry', time: '19 世纪初', title: '从固定比例推想原子',
    body: '道尔顿用原子按简单整数比组合的想法解释许多化合物的组成。用微粒数来读方程式由此有了基础。',
    lesson: 'chemistry-balance',
  },
  {
    subject: 'chemistry', time: '1811 年', title: '分开数原子与分子',
    body: '阿伏加德罗提出同温同压下等体积气体含有相同数目的分子。分子数和组成这些分子的原子数需要分开理解。',
    lesson: 'chemistry-mole',
  },
  {
    subject: 'chemistry', time: '1869 年', title: '用元素之间的规律作预测',
    body: '门捷列夫依据当时的原子量和化学性质组织元素表，还为未知元素留出位置。现代周期表改用原子序数排序。',
    lesson: 'chemistry-periodic',
  },
  {
    subject: 'chemistry', time: '1909 年', title: '用短刻度表示很大的浓度差',
    body: '索伦森提出 pH 标度，使相差许多数量级的酸碱性可以用短小的数字比较。现代定义采用氢离子活度。',
    lesson: 'chemistry-ph',
  },
  {
    subject: 'chemistry', time: '1923 年', title: '沿着质子重新定义酸和碱',
    body: '布朗斯特和劳里分别提出以质子的给予和接收来描述酸碱反应。水在不同反应中可以扮演两种角色。',
    lesson: 'chemistry-acid',
  },
]

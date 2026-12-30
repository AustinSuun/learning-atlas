import type { Goal, Timeline } from '../../src/model'

export const biologyGoals: Goal[] = [
  {
    id: 'biology-goal-tree', subject: 'biology', title: '给一棵树画水和碳的路线',
    description: '回答树木长高所需的水、碳和能量各从哪里来，又如何互相影响。',
    targets: ['biology-transpiration', 'biology-net-carbon'],
    task: '画出根到叶的水流、气孔到叶内的二氧化碳和太阳提供的光。再给定白天 12 小时每小时净吸碳 5 单位，夜间 12 小时每小时释放 2 单位，检查全天净积累 36 单位。',
  },
  {
    id: 'biology-goal-snack', subject: 'biology', title: '公平比较两包零食的营养标签',
    description: '看清标签基准，把克数、份数和能量换成同一个口径。',
    targets: ['biology-label'],
    task: '甲每 100 克含能量 1800 千焦，每包 20 克。乙每 40 克含能量 500 千焦，每包 80 克。分别按一整包和每 100 克比较。核对整包甲 360、乙 1000 千焦，每百克则是甲更高。',
  },
  {
    id: 'biology-goal-run', subject: 'biology', title: '讲清跑步时氧怎样到达腿部',
    description: '用肺泡、血管、心脏和细胞四个环节连起一次呼吸。',
    targets: ['biology-breath', 'biology-vessel', 'biology-respiration'],
    task: '用四句话说明氧如何从肺泡进入血液、经肺静脉回左心、由动脉送到腿部，并参与细胞呼吸。检查有没有把气体交换与细胞内部的能量转化混在一起。',
  },
  {
    id: 'biology-goal-sweat', subject: 'biology', title: '解释闷热天气为什么汗多却不凉快',
    description: '把体温调节和液体蒸发放在一起看，分清出汗量和蒸发量。',
    targets: ['biology-feedback', 'physics-latent', 'earth-humidity'],
    task: '画出体温升高、出汗、蒸发带走热量、体温回落的负反馈圈。设气温与风速相同，对比相对湿度 40% 和 90% 两个情境，标出高湿度主要影响哪一步。',
  },
  {
    id: 'biology-goal-lever', subject: 'biology', title: '画出手托杯子时的前臂受力图',
    description: '从骨骼肌和肘关节出发，把短力臂与较大的肌肉拉力联系起来。',
    targets: ['biology-muscle-torque'],
    task: '在纸上画水平前臂，肘轴到杯子重力线 28 厘米，杯子重 5 牛，肌肉力臂 4 厘米。忽略手臂自重，算出肌肉拉力 35 牛。再将杯子重力线移近肘轴一半，比较肌力变化。',
  },
  {
    id: 'biology-goal-balance', subject: 'biology', title: '从一滴水画到身体的反馈调节',
    description: '用箭头区分肾脏滤过与重吸收，再解释失水时激素如何改变这两条路线。',
    targets: ['biology-water-balance'],
    task: '用蓝线从血液画到滤液，再用绿线表示水回到血液。给出汗后水分相对减少的情况，圈出抗利尿激素能影响的那支箭头，并用一句话说明这个反应为什么属于负反馈。',
  },
  {
    id: 'biology-goal-eye', subject: 'biology', title: '从相机镜头读懂眼睛成像',
    description: '把透镜、感光面和信息传递的任务对应到眼球结构。',
    targets: ['biology-eye'],
    task: '画出从物体到眼睛再到大脑的路线。标出瞳孔、角膜与晶状体、视网膜、视神经分别做什么。说出相机模型能解释哪一步，又在哪一步需要生物学。',
  },
  {
    id: 'biology-goal-trait', subject: 'biology', title: '读懂遗传题里的四分之一',
    description: '用一个理想化单基因模型分开看组合、外观和概率。',
    targets: ['biology-inherit'],
    task: '画四格表，填入两方都为 Aa 时的组合。圈出三格显性表现，数出其中两格是 Aa。用一句话说明四分之一为何不等于每四次必有一次。',
  },
  {
    id: 'biology-goal-pond', subject: 'biology', title: '读懂一张池塘食物网',
    description: '沿着食物追能量，再沿着落叶追碳，分清两种箭头。',
    targets: ['biology-efficiency', 'biology-carbon'],
    task: '画出藻类、浮游动物、小鱼和分解者之间的联系。设藻类新增储能 1000 单位，两次传递效率分别为 20% 和 10%，核对小鱼得到 20 单位。再画出一条返回空气的碳路径。',
  },
  {
    id: 'biology-goal-population', subject: 'biology', title: '读懂湿地鸟类调查的增长曲线',
    description: '核对调查投入，区分种群数量、物种数量和增长速度。',
    targets: ['biology-diversity', 'biology-growth'],
    task: '设某鸟种的模型环境容纳量为 800，标出增长最快的位置 400。解释为什么观察到更多只鸟不等于记录到更多种鸟。最后列出至少两种会影响两年记录可比性的条件。',
  },
  {
    id: 'biology-goal-evolution', subject: 'biology', title: '解释鲸和牛为什么比鲸和鲨鱼更近',
    description: '用共同特征和分支顺序区分亲缘接近与生活环境相似。',
    targets: ['biology-tree', 'biology-selection'],
    task: '画一棵只有鲸、牛和鲨鱼的简化演化树。让鲸和牛先汇合，给出一条支持证据。再说明鲸和鲨鱼相似的外形如何可能与游泳环境有关，而不直接说明它们的共同祖先更近。',
  },
  {
    id: 'biology-goal-cell', subject: 'biology', title: '解释从吃下一口饭到肌肉收缩的能量变化',
    description: '沿消化、细胞呼吸和 ATP 的周转，分清酶和供能物质各自的作用。',
    targets: ['biology-enzymes', 'biology-atp'],
    task: '在纸上画出淀粉消化后得到葡萄糖、葡萄糖被细胞利用、ATP 支持肌肉收缩的路线。解释消化酶起什么作用。设一段时间开始时有 12 份 ATP，合成 55 份，水解 58 份，核对最后还有 9 份。',
  },
  {
    id: 'biology-goal-drift', subject: 'biology', title: '判断岛上鸟群的比例变化能否证明自然选择',
    description: '先数个体和等位基因副本，再用随机抽样说明证据的局限。',
    targets: ['biology-drift'],
    task: '在二倍体模型中，岛上某种鸟的基因型记录为 AA 4 只、Aa 8 只、aa 8 只。算出 A 的频率为 40%。后来记录变成 45%，给出自然选择之外的两种解释，并写出哪些额外记录有助于区分它们。',
  },
  {
    id: 'biology-goal-forest', subject: 'biology', title: '比较两种面积相同的林地保护方案',
    description: '把林地大小、边缘带和鸟类名单放到同一张图中，检查支持结论的证据。',
    targets: ['biology-conservation'],
    task: '画一块边长 160 米的方形林地和四块相互分离、各边长 80 米的方形林地。假设边缘带宽 10 米，算出两种方案的内部面积分别为 19600 和 14400 平方米。若要比较两地的林内鸟类，列出两项需保持一致的调查条件。',
  },
]

export const biologyTimeline: Timeline[] = [
  {
    subject: 'biology', time: '1665 年', title: '薄薄一片软木里有许多小室',
    body: '胡克观察软木薄片时描述了小室状结构，并使用 cell 这个名称。他看到的主要是死亡细胞留下的细胞壁。',
    lesson: 'biology-cell',
  },
  {
    subject: 'biology', time: '1838—1839 年', title: '植物和动物有了共同的结构单位',
    body: '施莱登和施旺把植物、动物的显微观察联系起来，推动形成细胞学说。不同器官可以沿共同的结构层次研究。',
    lesson: 'biology-levels',
  },
  {
    subject: 'biology', time: '1859 年', title: '用代际变化解释适应',
    body: '达尔文出版《物种起源》，系统阐述以自然选择解释物种变化的观点。华莱士也独立提出了自然选择的思想。',
    lesson: 'biology-selection',
  },
  {
    subject: 'biology', time: '1866 年', title: '遗传现象可以用比例描述',
    body: '孟德尔发表豌豆性状遗传研究，把一代代的性状分布与可分离的遗传因子联系起来。',
    lesson: 'biology-inherit',
  },
  {
    subject: 'biology', time: '1935 年', title: '把生物和环境放进同一个系统',
    body: '坦斯利提出生态系统概念。池塘、森林等地方可以从生物与非生物环境之间的联系来研究。',
    lesson: 'biology-ecosystem',
  },
  {
    subject: 'biology', time: '1953 年', title: '遗传信息有了分子结构模型',
    body: '富兰克林、戈斯林、威尔金斯等人的衍射研究提供了重要证据。沃森与克里克提出 DNA 双螺旋结构模型。',
    lesson: 'biology-dna',
  },
]

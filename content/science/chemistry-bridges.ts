import type { Lesson } from '../../src/model'

export const chemistryBridges: Lesson[] = [
  {
    id: 'chemistry-shape', subject: 'chemistry', stage: '高中', unit: '微粒与结构',
    title: '先数电子对占据的方向，再认分子形状', aliases: ['价层电子对互斥模型', 'VSEPR', '孤电子对', '四面体', '分子空间结构'], needs: ['chemistry-bond', 'chemistry-electrons'], minutes: 6,
    hook: '二氧化碳和水都是三个原子构成的分子，为什么一个画成直线，另一个要画成弯折的形状？',
    body: '在常见的主族分子模型里，先看中心原子周围有几个电子密集的区域。指向同一邻接原子的单键、双键或三键都只算一个方向，每对孤电子也占一个区域。这些区域尽量彼此远离。\n两个区域常排成直线，三个常排成平面三角形，四个接近四面体。给分子形状命名时只看原子所在的位置，孤电子对占的区域仍会影响键角。',
    example: 'CO₂ 的中心碳与两个氧各形成一个双键。四根键线只伸向两个邻接原子，碳没有孤电子对，所以两个方向排成直线。\nH₂O 的中心氧有 6 个最外层电子。形成两根氧氢单键时，氧为每根键各提供 1 个电子，余下 4 个电子组成两对孤电子。两个成键区域加两对孤电子，共四个区域，接近四面体分布。给分子形状命名时只连 H、O、H 三个原子，就看到折线形。',
    quiz: ['某分子中心碳分别和四个氢形成单键，中心碳没有孤电子对。按电子对互斥模型，四个氢大致分布在哪里？', '四面体的四个顶点', '同一平面正方形的四个角', '三个氢与碳共面，另一个在正上方', '四根单键指向四个电子密集区域。把四个方向均匀分散到空间中，四面体的夹角约为 109.5°，比平面正方形相邻方向的 90° 更舒展。四组键等价，没有特别靠近的一对。'],
    refs: [['chemistry-high-structure', '分子结构与性质 · 分子的空间结构'], ['chemistry-open', '7.3 路易斯结构与孤电子对', 'https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures'], ['chemistry-open', '7.6 分子空间结构与极性', 'https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity'], ['chemistry-standard-2025', '选择性必修 · 分子的空间结构（第 39 页）', 'https://jnsyz.jinan-edu.cn/cms_files/complat3/3480702/attach/202512/012a6fa092e64556b9cf19eab62c57ff.pdf#page=42']],
  },
  {
    id: 'chemistry-lines', subject: 'chemistry', stage: '高中', unit: '微粒与结构',
    title: '从能级图算原子吸收或发出的光子能量', aliases: ['原子光谱', '能级跃迁', '吸收光谱', '发射光谱'], needs: ['chemistry-atom', 'physics-photon', 'math-signed'], minutes: 6,
    hook: '一道光里有许多颜色。为什么原子只吸收其中某些特定颜色的光？',
    body: '原子中束缚电子的能量不能任意连续改变。把原子的各个束缚态画成能级图，每条横线表示一个允许的能量。原子从较低能级跃迁到较高能级时，可吸收一个光子。从高能级跃迁到低能级时，则可能发出一个光子。\n在允许的单光子跃迁中，光子的能量 $hf=E_{\\text{高}}-E_{\\text{低}}$，其中 h 是普朗克常量，f 是光的频率。即使图上的能级都写成负数，光子的能量仍是正的。能量差越大，光的频率越高。能量相合是必要条件，真实原子还受其他跃迁规则限制。',
    example: '假想能级为−8、−5、−2，以下跃迁都允许。直接从−8 到−2，要吸收能量 (−2)−(−8)＝6 个单位。反向若先从−2 到−5，再到−8，两次各发出能量为 3 个单位的光子。3＋3＝6，分两次发光与一次直达的总能量相同，光子数和频率不同。',
    quiz: ['某原子有一次允许的单光子跃迁，从能量 −3 的能级变到 −10 的能级。它和光之间如何交换能量？', '发出能量为 7 个单位的光子', '吸收能量为 7 个单位的光子', '发出能量为 13 个单位的光子', '原子的能量降低，差值是 −3 − (−10) = 7。单次发光时，这部分能量由一个光子带走。'],
    refs: [['chemistry-high-structure', '原子结构与性质 · 原子结构和原子光谱'], ['chemistry-open', '6.2 玻尔模型与氢原子光谱', 'https://openstax.org/books/chemistry-2e/pages/6-2-the-bohr-model'], ['earth-astronomy', '5.5 谱线的形成', 'https://openstax.org/books/astronomy-2e/pages/5-5-formation-of-spectral-lines'], ['chemistry-standard-2025', '选择性必修 · 原子结构、能级与原子光谱（第 36 页）', 'https://jnsyz.jinan-edu.cn/cms_files/complat3/3480702/attach/202512/012a6fa092e64556b9cf19eab62c57ff.pdf#page=39']],
  },
  {
    id: 'chemistry-partial', subject: 'chemistry', stage: '高中', unit: '化学计量',
    title: '从混合气体的总压算出一种气体的分压', aliases: ['分压', '道尔顿分压定律', '摩尔分数', '理想混合气体'], needs: ['chemistry-air', 'physics-pressure', 'math-percent'], minutes: 5,
    hook: '海边和山顶的干空气中，氧气比例可以差不多。为什么两地氧气贡献的压强却不同？',
    body: '把空气近似看作理想气体的混合物。设想只留下其中一种气体，保持它的数量、温度和整个容器体积不变。此时它产生的压强叫作这种气体的分压。各种气体的分压相加，就是混合气体的绝对总压。\n用理想气体方程比较。甲气体单独占据容器时有 $p_{\\text{甲}}=n_{\\text{甲}} RT/V$，全部气体则有 $p_{\\text{总}}=n_{\\text{总}} RT/V$。两式相除，RT/V 约掉，分压占总压的比例就等于甲的物质的量占比，也等于粒子数占比。\n用同温同压下的体积分数也可以得到相同占比。质量分数通常不能直接代入，因为不同气体的单个分子质量可能不同。',
    example: '取干空气中氧气体积分数为 21%。若绝对总压为 100 千帕，氧分压约 21 千帕。若总压降到 80 千帕，氧分压约为 80 × 21% = 16.8 千帕。',
    quiz: ['一份理想混合气体只含甲、乙两种气体，绝对总压为 90 千帕，甲的粒子占总数的三分之一。乙的分压是多少？', '60 千帕', '30 千帕', '90 千帕', '乙的粒子占三分之二，分压就是 90 × 2/3 = 60 千帕。两种气体的分压相加回到 90 千帕。'],
    refs: [['chemistry-open', '9.3 混合气体与道尔顿分压定律', 'https://openstax.org/books/chemistry-2e/pages/9-3-stoichiometry-of-gaseous-substances-mixtures-and-reactions'], ['chemistry-open', '9.2 理想气体的压强、体积、物质的量和温度', 'https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law'], ['chemistry-saylor', '10.5 混合气体 · 分压与摩尔分数', 'https://saylordotorg.github.io/text_general-chemistry-principles-patterns-and-applications-v1.0/s14-05-mixtures-of-gases.html']],
  },
  {
    id: 'chemistry-weak', subject: 'chemistry', stage: '高中', unit: '速率与平衡',
    title: '分开判断酸的强弱和溶液的浓稀', aliases: ['强酸', '弱酸', '电离平衡', '共轭酸碱对', '电离程度'], needs: ['chemistry-acid', 'chemistry-equilibrium', 'math-percent'], minutes: 5,
    hook: '一张图上写着“弱酸”，另一张图上写着“稀溶液”。这两个词能互相替换吗？',
    body: '在水中，一元酸 HA 可以把质子交给水，产生水合氢离子和共轭碱 A⁻。酸的强弱描述它给出质子的倾向。常见强酸在稀水溶液中几乎完全电离，弱酸往往只有一部分电离，HA 和 A⁻ 可以同时存在。\n浓稀描述每单位体积的溶液里最初有多少酸。电离比例则用已电离的份数除以起初的总份数。同一种弱酸的电离比例也会随浓度变化。若要用这个比例比较两种一元酸的强弱，应保持溶剂、温度、起始浓度等条件相同。\n要比较两份溶液的 pH，还要看各自的起始浓度和其他成分，仅凭“弱酸”这个名称无法判断。',
    example: '两张图的体积和温度相同，两种一元酸各从 100 份开始。平衡时，甲有 95 份交出质子，乙只有 8 份。甲的电离比例为 95÷100＝95%，乙为 8÷100＝8%。若改成不同的起始份数，就要各自除以原数，不能只看有几份电离。',
    quiz: ['某弱酸的示意图里，起初有 80 份 HA。达到平衡后，其中 12 份已变为 A⁻，其余仍是 HA。此时原有 HA 的电离比例是多少？', '15%', '85%', '12%', '分母是起初的 80 份，已有 12 份电离。12 ÷ 80 = 15%。余下的 85% 仍为 HA。'],
    refs: [['chemistry-high-reactions', '水溶液中的离子反应与平衡 · 电离平衡'], ['chemistry-open', '14.3 酸碱的相对强弱', 'https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases'], ['chemistry-open', '14.1 酸碱质子理论', 'https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases'], ['chemistry-standard-2025', '选择性必修 · 水溶液中的电离平衡（第 33 页）', 'https://jnsyz.jinan-edu.cn/cms_files/complat3/3480702/attach/202512/012a6fa092e64556b9cf19eab62c57ff.pdf#page=36']],
  },
  {
    id: 'chemistry-direction', subject: 'chemistry', stage: '高中', unit: '物理化学',
    title: '用粒子分布解释自发变化和反应快慢的差别', aliases: ['熵变', '自发过程', '反应方向', '扩散'], needs: ['chemistry-reaction-heat', 'chemistry-atom'], minutes: 5,
    hook: '打开隔板后，一团气体会逐渐散开。为什么它很少自己整齐地回到原来那一半空间？',
    body: '在一个隔热、刚性、与外界无物质交换的盒子里，理想气体自由膨胀到原先真空的另一半空间时，可以不吸热也不放热。粒子能占据的位置更多，分散在两侧的微观分配方式远多于全挤在一侧的方式。\n熵可以帮助描述这种差别。判断自发方向时要看条件，孤立系统的自发变化趋向总熵增加。过程有自发趋势，并不能保证它会在很短时间内完成。',
    example: '两枚编号为甲、乙的纸片各可在左或右。按甲乙的顺序记录，共有左左、左右、右左、右右四种可能。若每枚独立且等概率地选边，两边各一枚的概率是 2/4，全在左边的概率是 1/4。\n把纸片数增加到 10 枚，一共有 2¹⁰＝1024 种左右记录，全在左边仍只有 1 种。这个计数能解释为什么粒子很多时极少全回到左边。至于要等几秒才能散开，单靠这些记录算不出来。',
    quiz: ['一个隔热刚性盒被隔板分成大小不同的两格，左格占总体积的三分之一，装有理想气体，右格是真空。移去隔板后气体自由膨胀，不与外界交换物质。怎样判断这次变化？', '气体可占据的空间增加，可能的微观分配更多', '粒子总数相同，可选的微观分配数也相同', '盒子没有吸热，气体的熵就保持不变', '原先粒子只能在左格活动，后来能进入整个盒子，可用体积变成原来的 3 倍。粒子总数没变，位置分配的可能性却增加了。隔热限制的是热量交换，盒内发生的不可逆自由膨胀仍能使熵增加。'],
    refs: [['chemistry-high-reactions', '化学反应速率与化学平衡 · 化学反应的方向'], ['chemistry-open', '16.1 自发过程', 'https://openstax.org/books/chemistry-2e/pages/16-1-spontaneity'], ['chemistry-open', '16.2 熵与微观状态', 'https://openstax.org/books/chemistry-2e/pages/16-2-entropy'], ['chemistry-standard-2025', '选择性必修 · 化学反应方向与化学平衡（第 30 页）', 'https://jnsyz.jinan-edu.cn/cms_files/complat3/3480702/attach/202512/012a6fa092e64556b9cf19eab62c57ff.pdf#page=33']],
  },
]

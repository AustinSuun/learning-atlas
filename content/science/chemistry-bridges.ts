import type { Lesson } from '../../src/model'

export const chemistryBridges: Lesson[] = [
  {
    id: 'chemistry-shape', subject: 'chemistry', stage: '高中', unit: '微粒与结构',
    title: '先数电子对占据的方向，再认分子形状', aliases: ['价层电子对互斥模型', 'VSEPR', '孤电子对', '四面体', '分子空间结构'], needs: ['chemistry-bond', 'chemistry-electrons'], minutes: 6,
    hook: '二氧化碳和水都是三个原子构成的分子，为什么一个画成直线，另一个要画成弯折的形状？',
    body: '在常见的主族分子模型里，先看中心原子周围有几个电子密集的区域。指向同一邻接原子的单键、双键或三键都只算一个方向，每对孤电子也占一个区域。这些区域尽量彼此远离。\n两个区域常排成直线，三个常排成平面三角形，四个接近四面体。给分子形状命名时只看原子所在的位置，孤电子对占的区域仍会影响键角。',
    example: '二氧化碳的中心碳有两个双键、没有孤电子对，两侧氧原子与碳排成直线。水的中心氧有两个单键、两对孤电子，四个区域接近四面体分布。只连三个原子，就看到折线形。',
    quiz: ['某分子中心碳分别和四个氢形成单键，中心碳没有孤电子对。按电子对互斥模型，四个氢大致分布在哪里？', '四面体的四个顶点', '同一平面正方形的四个角', '同一直线上', '四个键指向四个电子密集区域，在三维空间里可按四面体分布。只在纸上画十字会丢掉前后方向。'],
    refs: [['chemistry-high-structure', '分子结构与性质 · 分子的空间结构'], ['chemistry-open', '7.3 路易斯结构与孤电子对', 'https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures'], ['chemistry-open', '7.6 分子空间结构与极性', 'https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity'], ['chemistry-standard-2025', '选择性必修 · 分子的空间结构（第 39 页）', 'https://jnsyz.jinan-edu.cn/cms_files/complat3/3480702/attach/202512/012a6fa092e64556b9cf19eab62c57ff.pdf#page=42']],
  },
  {
    id: 'chemistry-lines', subject: 'chemistry', stage: '高中', unit: '微粒与结构',
    title: '从能级图算原子吸收或发出的光子能量', aliases: ['原子光谱', '能级跃迁', '吸收光谱', '发射光谱'], needs: ['chemistry-atom', 'physics-photon', 'math-signed'], minutes: 6,
    hook: '一道光里有许多颜色。为什么原子只吸收其中某些特定颜色的光？',
    body: '原子内部能量只能取某些值，画成能级图时，每条横线表示一个允许的能量。原子从较低能级跃迁到较高能级时，可吸收一个光子。从高处跃迁到低处时，则可能发出一个光子。\n在允许的单光子跃迁中，光子能量等于两能级的能量差 $hf=E_{\\text{高}}-E_{\\text{低}}$。能量差越大，光的频率越高。能量相合是必要条件，真实原子还受其他跃迁规则限制。',
    example: '假想能级图上有 −8、−5、−2 三个能量值。直接从 −8 跃迁到 −2 需吸收 6 个单位。若反向分两次发光，先从 −2 到 −5，再到 −8，每次各发出 3 个单位，总能量相同。',
    quiz: ['某原子有一次允许的单光子跃迁，从能量 −3 的能级变到 −10 的能级。它和光之间如何交换能量？', '发出能量为 7 个单位的光子', '吸收能量为 7 个单位的光子', '发出能量为 13 个单位的光子', '原子的能量降低，差值是 −3 − (−10) = 7。单次发光时，这部分能量由一个光子带走。'],
    refs: [['chemistry-high-structure', '原子结构与性质 · 原子结构和原子光谱'], ['chemistry-open', '6.2 玻尔模型与氢原子光谱', 'https://openstax.org/books/chemistry-2e/pages/6-2-the-bohr-model'], ['earth-astronomy', '5.5 谱线的形成', 'https://openstax.org/books/astronomy-2e/pages/5-5-formation-of-spectral-lines'], ['chemistry-standard-2025', '选择性必修 · 原子结构、能级与原子光谱（第 36 页）', 'https://jnsyz.jinan-edu.cn/cms_files/complat3/3480702/attach/202512/012a6fa092e64556b9cf19eab62c57ff.pdf#page=39']],
  },
  {
    id: 'chemistry-partial', subject: 'chemistry', stage: '高中', unit: '化学计量',
    title: '从混合气体的总压算出一种气体的分压', aliases: ['分压', '道尔顿分压定律', '摩尔分数', '理想混合气体'], needs: ['chemistry-air', 'physics-pressure', 'math-percent'], minutes: 5,
    hook: '海边和山顶的干空气中，氧气比例可以差不多。为什么两地氧气贡献的压强却不同？',
    body: '把空气近似看作理想气体的混合物。某种气体如果单独占有同一容器、数量和温度不变，它产生的压强叫作这种气体的分压。各种气体的分压相加，就是混合气体的总压。\n在这个模型中，分压等于绝对总压乘这种气体的粒子数占比。用同温同压下的体积分数也可以得到相同占比。算之前要确认题目给的是哪种百分比。',
    example: '取干空气中氧气体积分数为 21%。若绝对总压为 100 千帕，氧分压约 21 千帕。若总压降到 80 千帕，氧分压约为 80 × 21% = 16.8 千帕。',
    quiz: ['一份理想混合气体只含甲、乙两种气体，总压为 90 千帕，甲的粒子占总数的三分之一。乙的分压是多少？', '60 千帕', '30 千帕', '90 千帕', '乙的粒子占三分之二，分压就是 90 × 2/3 = 60 千帕。两种气体的分压相加回到 90 千帕。'],
    refs: [['chemistry-open', '9.3 混合气体与道尔顿分压定律', 'https://openstax.org/books/chemistry-2e/pages/9-3-stoichiometry-of-gaseous-substances-mixtures-and-reactions'], ['chemistry-open', '9.2 理想气体的压强、体积、物质的量和温度', 'https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law'], ['chemistry-saylor', '10.5 混合气体 · 分压与摩尔分数', 'https://saylordotorg.github.io/text_general-chemistry-principles-patterns-and-applications-v1.0/s14-05-mixtures-of-gases.html']],
  },
  {
    id: 'chemistry-weak', subject: 'chemistry', stage: '高中', unit: '速率与平衡',
    title: '分开判断酸的强弱和溶液的浓稀', aliases: ['强酸', '弱酸', '电离平衡', '共轭酸碱对', '电离程度'], needs: ['chemistry-acid', 'chemistry-equilibrium', 'math-percent'], minutes: 5,
    hook: '一张图上写着“弱酸”，另一张图上写着“稀溶液”。这两个词能互相替换吗？',
    body: '在水中，一元酸 HA 可以把质子交给水，产生水合氢离子和共轭碱 A⁻。常见强酸在稀水溶液中几乎完全电离，弱酸往往只有一部分电离，HA 和 A⁻ 可以同时存在。\n浓稀描述一定体积里一共放入了多少酸。比较酸本身的强弱时，还要控制溶剂、温度、初始浓度等条件。单凭“弱酸”这个名称，不能直接排出任意两份溶液的 pH 高低。',
    example: '两张示意图使用相同体积、相同温度和相同起始数目的两种一元酸，各为 100 份。平衡时甲有 95 份已经交出质子，乙只有 8 份。在这些可比条件下，甲的电离程度更高。',
    quiz: ['某弱酸的示意图里，起初有 80 份 HA。达到平衡后，其中 12 份已变为 A⁻，其余仍是 HA。此时原有 HA 的电离比例是多少？', '15%', '85%', '12%', '分母是起初的 80 份，已有 12 份电离。12 ÷ 80 = 15%。余下的 85% 仍为 HA。'],
    refs: [['chemistry-high-reactions', '水溶液中的离子反应与平衡 · 电离平衡'], ['chemistry-open', '14.3 酸碱的相对强弱', 'https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases'], ['chemistry-open', '14.1 酸碱质子理论', 'https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases'], ['chemistry-standard-2025', '选择性必修 · 水溶液中的电离平衡（第 33 页）', 'https://jnsyz.jinan-edu.cn/cms_files/complat3/3480702/attach/202512/012a6fa092e64556b9cf19eab62c57ff.pdf#page=36']],
  },
  {
    id: 'chemistry-direction', subject: 'chemistry', stage: '高中', unit: '物理化学',
    title: '用粒子分布解释自发变化和反应快慢的差别', aliases: ['熵变', '自发过程', '反应方向', '扩散'], needs: ['chemistry-reaction-heat', 'chemistry-atom'], minutes: 5,
    hook: '打开隔板后，一团气体会逐渐散开。为什么它很少自己整齐地回到原来那一半空间？',
    body: '在一个隔热、刚性、与外界无物质交换的盒子里，理想气体自由膨胀到原先真空的另一半空间时，可以不吸热也不放热。粒子能占据的位置更多，分散在两侧的微观分配方式远多于全挤在一侧的方式。\n熵可以帮助描述这种差别。判断自发方向时要看条件，孤立系统的自发变化趋向总熵增加。过程有自发趋势，并不能保证它会在很短时间内完成。',
    example: '两枚分别标为甲、乙的纸片，各可在左或右。把甲乙依次记下来，共有左左、左右、右左、右右四种可能。两边各一枚有两种记录，全在左边只有一种。粒子很多时，这种数量差别会更显著。',
    quiz: ['一个隔热刚性盒里，一侧是理想气体，另一侧是真空。移去隔板后气体自由膨胀，不与外界交换物质。哪句话更符合这个模型？', '气体可占据的空间增加，可能的微观分配更多', '只有先从外界吸热，气体才能分散', '有自发趋势就一定在一瞬间完成', '分散后可用的空间变大，微观分配方式增加。隔热条件下也能发生，实际完成需要多长时间仍由过程细节决定。'],
    refs: [['chemistry-high-reactions', '化学反应速率与化学平衡 · 化学反应的方向'], ['chemistry-open', '16.1 自发过程', 'https://openstax.org/books/chemistry-2e/pages/16-1-spontaneity'], ['chemistry-open', '16.2 熵与微观状态', 'https://openstax.org/books/chemistry-2e/pages/16-2-entropy'], ['chemistry-standard-2025', '选择性必修 · 化学反应方向与化学平衡（第 30 页）', 'https://jnsyz.jinan-edu.cn/cms_files/complat3/3480702/attach/202512/012a6fa092e64556b9cf19eab62c57ff.pdf#page=33']],
  },
]

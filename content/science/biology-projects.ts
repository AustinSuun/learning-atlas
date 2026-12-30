import type { Goal } from '../../src/model'

export const biologyProjects: Goal[] = [
  {
    id: 'biology-goal-season-cards', subject: 'biology', title: '给一棵落叶树排四季照片',
    description: '根据日期与同一根枝条的变化，说出芽、叶和落叶的先后。',
    targets: ['biology-seasons'],
    task: '画四张卡。北方一棵树在 11 月只剩几片黄叶，4 月刚冒芽，7 月满树绿叶，1 月光秃秃。把同一年内的卡片按日期排好，每张圈出一处变化。再说一句为什么不能要求所有树都在同一天长叶。',
  },
  {
    id: 'biology-goal-butterfly', subject: 'biology', title: '替昆虫展板找回少掉的一张图卡',
    description: '先按身体结构认出昆虫，再按发育阶段检查两种昆虫的图卡。',
    targets: ['biology-cycle'],
    task: '画一个分头、胸、腹三部分的昆虫成虫轮廓，把六条足接在正确位置。蝴蝶图卡现有卵、幼虫、成虫，蝗虫图卡有卵、若虫、成虫。只给缺少一站的那组补上蛹，说明另一组为什么不用补。',
  },
  {
    id: 'biology-goal-grass', subject: 'biology', title: '从公园照片估算草叶覆盖比例',
    description: '用相同的方格和计数办法，比较两张俯视图里的绿色覆盖范围。',
    targets: ['biology-patch'],
    task: '在两幅同样大小的草地图上各放 20 个均匀分散的点。甲有 15 点、乙有 11 点落在草叶上。用分数报告两图的覆盖比例，核对甲比乙多覆盖约五分之一的画面。另写一条理由，说明图上覆盖多不能证明草更高。',
  },
  {
    id: 'biology-goal-fruit', subject: 'biology', title: '给桃子和松球配上种子示意图',
    description: '从花到果实再到幼苗，分清种皮、果皮和种子中的营养储备。',
    targets: ['biology-plants'],
    task: '在纸上给桃花、幼果、成熟桃和幼苗排序，标出传粉发生在哪一步。画一个桃的剖面，圈出硬核里面的种子。再给松球画种子位置，标出哪一种种子有果皮包裹。说明幼苗展开绿叶以前主要依靠什么生长。',
  },
  {
    id: 'biology-goal-scale', subject: 'biology', title: '检查两张显微照片的放大倍数标注',
    description: '从目镜、物镜读数出发，区别镜下放大和后期图片缩放。',
    targets: ['biology-microscope'],
    task: '两张教材图的目镜都标 10 倍，物镜分别标 10 倍和 40 倍。给它们填写光学总放大倍数 100 倍和 400 倍。若把第一张图片在屏幕上放大两倍，判断能否据此改写物镜倍率。再写出比较实际细胞长度时为什么要看比例尺。',
  },
  {
    id: 'biology-goal-decomposer', subject: 'biology', title: '解释一片落叶怎样回到森林的碳循环',
    description: '比较绿色植物和腐生真菌取得有机物的方式，画出两条方向不同的碳路径。',
    targets: ['biology-fungi', 'biology-carbon'],
    task: '给“空气中的二氧化碳、树叶、落叶、腐生真菌”四个方框连箭头。写出树固定碳和真菌呼吸释放二氧化碳时各发生什么。指出树叶和真菌中哪一个能利用光能制造有机物，并留一支箭头表示部分碳仍存于土壤。',
  },
  {
    id: 'biology-goal-sound', subject: 'biology', title: '把听到铃声和听懂铃声的含义分两步解释',
    description: '沿耳的结构追踪声音，再从已有行为记录判断经验是否改变了反应。',
    targets: ['biology-hearing', 'biology-behavior'],
    task: '先画鼓膜、听小骨、耳蜗毛细胞、听神经和大脑之间的路线。再读两条记录。小朋友刚入学时能听见铃声，却不知道下一步做什么。一周后听到上课铃会走进教室。指出哪项证据支持学习发生，避免把行为改变直接归因于听力提高。',
  },
  {
    id: 'biology-goal-response', subject: 'biology', title: '给眨眼反射图纠正两支神经箭头',
    description: '以神经中枢为参照，区分传入信息与传出指令。',
    targets: ['biology-reflex'],
    task: '纸上反射图把传入神经画成从中枢指向感受器，把传出神经画成从眼睑肌肉指向中枢。改正两支箭头，读出感受器到中枢再到眼睑肌肉的顺序。只改示意图，不制造刺激。',
  },
  {
    id: 'biology-goal-memory', subject: 'biology', title: '把身体防御说明卡分成屏障和免疫记忆',
    description: '用是否具有针对性、是否依赖先前识别来解释两类保护作用。',
    targets: ['biology-immunity'],
    task: '把“完整皮肤阻挡许多外来物质”“记忆细胞再次识别同一抗原”“黏膜表面的黏液拦截颗粒”分成两组。给每组写一句理由，再说明针对一种抗原的记忆为什么不能自动推广到所有抗原。',
  },
  {
    id: 'biology-goal-osmosis', subject: 'biology', title: '核对两幅半透膜图里的水流箭头',
    description: '比较初始浓度与压力，判断哪些图能用简单渗透模型解释。',
    targets: ['biology-osmosis'],
    task: '画一层允许水通过、不能通过蔗糖的膜。左右两侧是 2% 和 6% 的蔗糖水，初始温度、压力相同。先画出水向右净移动的箭头。第二幅图只写“右侧压力更高”，没有标压力差大小。说明这时为什么仅凭浓度不足以判断净移动方向。',
  },
  {
    id: 'biology-goal-minute', subject: 'biology', title: '读懂一张呼吸与循环的每分钟数据表',
    description: '把两种每分钟的体积写成同一单位，分清空气和血液走的路线。',
    targets: ['biology-output', 'biology-ventilation'],
    task: '虚构模型每搏量 65 毫升，心率每分钟 80 次。每次吸入 500 毫升，其中无效腔 150 毫升，每分钟呼吸 14 次。核对心输出量 5.2 升/分钟、肺泡通气量 4.9 升/分钟。分别给两列标上血液和空气，并解释为何不能把二者相加当作氧气供应量。',
  },
  {
    id: 'biology-goal-carbon', subject: 'biology', title: '核对草地一年固定和留存的碳',
    description: '按生产者和其他生物分别记账，区分净初级生产量和生态系统净积累。',
    targets: ['biology-productivity'],
    task: '模型草地全年每平方米光合固定 1000 克碳，植物呼吸释放 380 克碳，其他生物呼吸释放 510 克碳。忽略其他碳的进出。先算植物净生产量为 620 克碳，再算系统净增加 110 克碳。说明为什么两项都不等于年末活草的碳存量。',
  },
]

import type { Goal, Timeline } from '../../src/model'

export const goals: Goal[] = [
  {
    id: 'sports-goal-playspace', subject: 'sports', title: "和大人画一场不碰面的纸偶游戏",
    targets: ["sports-path", "sports-cue"], aliases: ["空间感", "安全", "游戏规则", "运动启蒙"],
    description: "用路线和停走信号安排两只小纸偶，让别人也能照图玩。",
    task: "请大人画出两条相交的路，孩子给交叉口加一个等候点，约定哪个声音代表停、哪个代表走。大人把声音顺序换一次，核对两只纸偶不在同一时刻占用交叉口。",
  },
  {
    id: 'sports-goal-rhythm', subject: 'sports', title: "替跳绳动画做一张节拍卡",
    targets: ["sports-rope"], aliases: ["跳绳", "亲子律动", "节奏"],
    description: "把尝试次数、绳子通过次数和停顿拍分开。",
    task: "画八格表示八拍。第 4、8 拍休息，其他每拍绳子到脚下一次，其中第 2 拍被挡住。给每格标“过、挡、停”，数出 6 次尝试和 5 次通过。只做纸上记录。",
  },
  {
    id: 'sports-goal-safety', subject: 'sports', title: "给操场和泳池图标出安全缺口",
    targets: ["sports-safe", "sports-water"], aliases: ["体育安全", "防溺水", "场地检查"],
    description: "看图说明哪里有危险、谁负责确认、谁在等候。",
    task: "图甲中器材归还路线上有积水，图乙中泳池边两位大人都以为对方在看孩子。各写一句给老师的报告。甲要说清地点、隐患和暂停进入。乙要指出还不能确认谁在看护，再给图中的大人补一句明确交接的话，确保接手的人已专心看护，原来的人才离开。",
  },
  {
    id: 'sports-goal-partner', subject: 'sports', title: "设计三人轮换和同伴反馈单",
    targets: ["sports-turns", "sports-feedback", "sports-calm"], aliases: ["体育品德", "友好合作", "反馈", "轮换"],
    description: "安排每个人既参与又观察，用可核对的结果代替责怪。",
    task: "三人三轮，每轮两人合作、一人观察。排表使每人参与两次、观察一次。给“连续三球都向右偏”写一句尊重同伴的反馈，再约定下一轮具体看什么。",
  },
  {
    id: 'sports-goal-court', subject: 'sports', title: "在战术板上画两条接应路线",
    targets: ["sports-defense"], aliases: ["足球", "篮球", "传球", "配合", "无球跑动"],
    description: "把进攻方寻找空间和防守方限制空间放在同一幅图里。",
    task: "画持球人、两名接应者和一名防守者。让防守者挡住一条直线，另一条保持通畅。移动一个接应点恢复两条路线，再从防守视角指出哪个空区需要照看。",
  },
  {
    id: 'sports-goal-placement', subject: 'sports', title: "给乒乓球回合标出两个候选落点",
    targets: ["sports-placements"], aliases: ["乒乓球", "长短球", "乒乓战术"],
    description: "根据对手的位置和合法区域比较落点。",
    task: "在俯视台面图上，以同一观看方向标出对手靠后偏右的位置。画两个台内落点，一个在后场右侧，一个在近网左侧。说明为什么后者需要对方跨更大区域，并补一句站位不能保证回球结果。",
  },
  {
    id: 'sports-goal-whistle', subject: 'sports', title: "写两条球赛判罚说明",
    targets: ["sports-boundary", "sports-dribble"], aliases: ["足球整球出界", "篮球二次运球", "校园裁判"],
    description: "从连续画面里选出判定所需的关键条件。",
    task: "片段一中足球的球心越线，仍有部分球压着边线。片段二中篮球运动员正常运球后双手接稳，没人碰球又起运。无其他中断，分别写明“仍在场内”和“二次运球”，给出看整球、看运球是否结束两条理由。",
  },
  {
    id: 'sports-goal-score', subject: 'sports', title: "接着记完一段排球比分",
    targets: ["sports-set"], aliases: ["排球", "轮转", "发球权", "每球得分"],
    description: "用发球权和局末分差检查一张记分卡。",
    task: "第五局打到 14 比 14，甲发球，接下来乙胜、甲胜、甲胜、甲胜。逐回合写比分，比赛未结束时标出下一次发球方，结束时写“完场”。核对这四个回合里双方各因取得发球权轮转一次，甲以 17 比 15 赢下决胜局。",
  },
  {
    id: 'sports-goal-tennis', subject: 'sports', title: "把网球平分后的比分念给同伴",
    targets: ["sports-tennis"], aliases: ["网球计分", "占先制", "比赛观赏"],
    description: "按传统占先制追踪领先、追平和赢局。",
    task: "从平分开始，先由发球方赢一分，然后接发方连赢三分。逐步标出发球方占先、平分、接发方占先、接发方获局，说明为什么接发方追平时还没有赢局。",
  },
  {
    id: 'sports-goal-relay', subject: 'sports', title: "给接力交接标出共同时间窗",
    targets: ["sports-relay"], aliases: ["接力", "田径", "交接区"],
    description: "区分交接棒需要满足的位置条件与队员的时间配合。",
    task: "在 4×100 米接力的简图上标一段 30 米交接区。设双方可在区内交接的时间为第 4 到 7 秒与第 6 到 9 秒，圈出第 6 至第 7 秒。再注明交接从接棒者首次触棒到独自持棒结束，需核对整根棒的位置。",
  },
  {
    id: 'sports-goal-race', subject: 'sports', title: "从累计用时找出最快一段",
    targets: ["sports-pace", "sports-reaction"], aliases: ["跑步", "配速", "分段", "反应时间"],
    description: "核分段、统一距离单位，避免把总时间当成反应时。",
    task: "同一计时起点起算，三个连续 400 米的累计用时为 120、232、352 秒。算出三段 120、112、120 秒，第二段每公里配速 4 分 40 秒。指出仅凭这些读数还缺哪个动作开始时刻，才能单列起跑反应时。",
  },
  {
    id: 'sports-goal-sequence', subject: 'sports', title: "把两段动作编成八拍连贯组合",
    targets: ["sports-dance", "sports-agility"], aliases: ["体操", "节奏舞蹈", "协调性", "健美操"],
    description: "同时照看节拍、支撑脚和需要配合的动作。",
    task: "在纸上排八拍，第 5 拍要求右脚向前、左手举旗。把第 4 拍写为重心移到左脚，第 8 拍留出回到起始姿势的安排。逐拍核对总数、支撑转换和手脚配合，解释哪里用到了动态平衡。",
  },
  {
    id: 'sports-goal-lesson', subject: 'sports', title: "替一节体育课核对时间安排",
    targets: ["sports-teacher", "sports-warm", "sports-stretch"], aliases: ["体育教育", "备课", "练习密度", "热身", "整理活动"],
    description: "分出教师安排的阶段和一名学生实际参加练习的时长。",
    task: "一节模拟课 40 分钟，某学生热身活动 5 分钟、主任务实际练习 15 分钟、整理活动 4 分钟，其余时间听讲或等候。画时间表，核对个人练习时间占 60%。另把“平稳往返改变角度”和“保持伸展姿势”分别标为动态与静态。",
  },
  {
    id: 'sports-goal-schedule', subject: 'sports', title: "把一周活动记录补成可比较的表",
    targets: ["sports-recovery", "sports-nutrition"], aliases: ["FITT", "运动安排", "恢复", "运动营养"],
    description: "比较频率、强度、时间、项目和活动间隔，区分能量和体积。",
    task: "把甲周一三五各 20 分钟、乙周二三四各 20 分钟的中等强度节奏舞写成四栏记录。核对都是每周 60 分钟，但连续活动日不同。另将“白水 200 毫升”放入液体记录，说明为什么不填成 200 千焦。",
  },
  {
    id: 'sports-goal-rubric', subject: 'sports', title: "核对两名体育观察员的记分",
    targets: ["sports-rubric"], aliases: ["教学评价", "运动训练", "评分一致性", "观察表"],
    description: "设计可复核的目标和同判规则，再检查总分相同是否真的一致。",
    task: "约定相同门宽、同一距离，目标为五次中至少三次。甲记中、失、中、失、中，乙记失、中、中、失、中。逐次核对，两人都判目标达到，但只有后三次同判，一致率 60%。补一条球压线怎样判的事先约定。",
  },
  {
    id: 'sports-goal-heritage', subject: 'sports', title: "为校运会写两条可核实的解说",
    targets: ["sports-heritage", "sports-integrity"], aliases: ["体育史", "中国传统体育", "武术", "赛事规则"],
    description: "把动作观察、项目背景与有效版本分别交代清楚。",
    task: "一段无声太极拳片段只看得出圆转动作，节目单未列流派。写一句动作说明和一句待查背景。再给一份 9 月发布、次年 1 月生效的规则标出时间线，说明本年 11 月能否当成已生效规则使用。",
  },
  {
    id: 'sports-goal-access', subject: 'sports', title: "给社团设计一页参与机会记录",
    targets: ["sports-classification", "sports-participation"], aliases: ["融合体育", "残疾人体育", "社会体育指导与管理"],
    description: "保留任务目标，统计谁参加了下一场，并说明正式分级的边界。",
    task: "目标是判断滚球方向，列一种可选姿势和一种非单纯颜色的提示方式。首场到场 32 人，第二场其中 20 人再次参加，另有新人 4 人。算出再参与率 62.5%。说明课堂调整不能替代不同残奥项目的正式分级。",
  },
  {
    id: 'sports-goal-frame', subject: 'sports', title: "复核慢动作里的速度和步长",
    targets: ["sports-frames", "sports-stride"], aliases: ["运动生物力学", "视频分析", "步频", "跑步姿态"],
    description: "用两种独立记录算出同一段匀速直线运动的速度。",
    task: "原视频每秒 60 帧，第 30 帧到第 150 帧向前 6 米。另有每分钟 180 步、每步 1 米的记录。两种方法都应得 3 米每秒。画出帧间隔，说明为什么不把 121 张图当作 121 个时间间隔。",
  },
  {
    id: 'sports-goal-forces', subject: 'sports', title: "给运动场上的两个物体画受力图",
    targets: ["sports-push", "sports-buffer"], aliases: ["运动力学", "地面反作用力", "接球缓冲"],
    description: "先选研究对象，再区分作用力的方向和作用时间。",
    task: "跑者受到地面向前 140 牛、空气向后 20 牛的水平力，给人体画出合力向前 120 牛。另一张图中球的水平动量减少 6 牛秒，用时 0.3 秒，平均水平合力大小应为 20 牛。时间加倍后核对结果减半。",
  },
  {
    id: 'sports-goal-posture', subject: 'sports', title: "用两条垂线读懂静态持拍图",
    targets: ["sports-base", "sports-moment"], aliases: ["人体杠杆", "运动解剖", "重心", "力矩"],
    description: "把重心投影和器材对关节的力矩分开标注。",
    task: "正面模型支撑区从 0 到 24 厘米，人与球拍整体重心投影在 18 厘米。标出到右边界还剩 6 厘米。另画球拍重力 5 牛、对腕部力臂 0.24 米的局部图，核对力矩 1.2 牛米。",
  },
  {
    id: 'sports-goal-flight', subject: 'sports', title: "给投球最高点补两支箭头",
    targets: ["sports-arc"], aliases: ["投篮", "抛体运动", "轨迹分析"],
    description: "区分速度方向、加速度方向和水平位移。",
    task: "忽略空气阻力，球水平速度每秒 6 米，0.5 秒后到最高点。在图上标出水平前进 3 米、竖直速度为零。补上水平向前的速度箭头和竖直向下的加速度箭头。",
  },
  {
    id: 'sports-goal-work', subject: 'sports', title: "看懂一张测功车能量报告",
    targets: ["sports-efficiency", "sports-energy"], aliases: ["运动人体科学", "能量系统", "功率", "机械效率"],
    description: "把器材输出功率、人体代谢能量和 ATP 供能途径分别解释。",
    task: "模型中 120 秒机械外功为 18 千焦，人体总代谢能量为 90 千焦。核对平均机械功率为 150 瓦、总效率为 20%。用一句话说明 ATP 可以由不同途径共同补充，不能凭总功率判定只有一种途径。",
  },
  {
    id: 'sports-goal-load', subject: 'sports', title: "复算两次活动的负荷记录",
    targets: ["sports-same", "sports-met"], aliases: ["运动训练学", "训练负荷", "MET", "RPE"],
    description: "分别计算外部活动记录和整次主观负荷，保留原始量表。",
    task: "同一成人两次模拟活动分别为 3 MET、40 分钟、整次评分 3 和 6 MET、20 分钟、整次评分 5。核对活动量均为 120 MET·分钟，主观负荷分别为 120、100 任意单位。再列一项内部反应，说明为什么不能把两类量直接相加。",
  },
  {
    id: 'sports-goal-phases', subject: 'sports', title: "给三段肌肉活动配字幕",
    targets: ["sports-muscle"], aliases: ["运动解剖", "运动康复基础", "肌肉活动"],
    description: "在同一肌群持续有张力的前提下，区分长度变化的方向。",
    task: "模拟屈肘肌群在三段中都主动发力，长度依次保持不变、逐渐增加、逐渐减小。写出等长、离心、向心三条字幕，解释为什么放低物件时仍可能需要肌肉产生张力。",
  },
  {
    id: 'sports-goal-heat', subject: 'sports', title: "给运动散热模型做能量核算",
    targets: ["sports-cooling"], aliases: ["运动环境", "蒸发散热", "汗液"],
    description: "把分泌量、滴落量和蒸发量分列，再估算热量。",
    task: "模型里 80 克汗中 30 克滴落，10 克留在衣物中，其余从皮肤蒸发。若每克蒸发带走 2.4 千焦，算出 40 克与 96 千焦。另注明这只是蒸发一项，不能用来推断个人体温或补水量。",
  },
]

export const timeline: Timeline[] = [
  {
    subject: 'sports', time: '1863 年', title: "用统一条文讨论足球边界",
    body: "英格兰制定了一套统一的足球规则。后来跨地区比赛需要共同的判断依据，1886 年成立的国际足球协会理事会承担起维护规则的工作。今天看越线争议，仍要先查适用条文。",
    lesson: 'sports-boundary',
  },
  {
    subject: 'sports', time: '1895 年', title: "隔网比赛提出新的配合问题",
    body: "威廉·摩根在美国创编了排球。网把双方分开，怎样让球在本方场地组织起来再送过网，逐渐发展出接发、组织和进攻的配合。",
    lesson: 'sports-volley',
  },
  {
    subject: 'sports', time: '1948 年', title: "轮椅运动员有了专门的比赛舞台",
    body: "英国斯托克·曼德维尔举办轮椅运动员的射箭比赛。器材和组织方式如何让更多人真正参与，成为体育项目设计中的具体问题。",
    lesson: 'sports-inclusion',
  },
  {
    subject: 'sports', time: '1960 年', title: "罗马举办首届残奥会",
    body: "不同国家的运动员在罗马参赛。随着项目发展，公平分组需要考虑不同任务对运动能力的要求，今天正式分级按具体项目进行。",
    lesson: 'sports-classification',
  },
  {
    subject: 'sports', time: '1993 年', title: "用共同的活动分类比较研究",
    body: "身体活动汇编首次发表。研究者可以按活动类型和代谢当量整理记录，使时长与强度有共同的比较口径。汇编后来继续修订。",
    lesson: 'sports-met',
  },
  {
    subject: 'sports', time: '1998 年', title: "室内排球按回合计分",
    body: "国际排联引入每球得分制。接发球队也能直接得分，记录员要同时跟踪比分变化和发球权，这两个变化并不总是一起发生。",
    lesson: 'sports-set',
  },
  {
    subject: 'sports', time: '2001 年', title: "把整次活动的费力感记进训练日志",
    body: "福斯特等人发表训练监测方法研究，把整次活动的主观用力评价与时长结合。两次时长相同的活动，也能留下不同的感受记录。",
    lesson: 'sports-load',
  },
  {
    subject: 'sports', time: '2020 年', title: "太极拳列入人类非物质文化遗产代表作名录",
    body: "联合国教科文组织把太极拳列入代表作名录。理解这项传统体育实践，除了观察动作，还要了解谁在传承、如何学习和它所在的社区。",
    lesson: 'sports-heritage',
  },
  {
    subject: 'sports', time: '2022 年', title: "把运动能力、健康行为和体育品德一起观察",
    body: "义务教育体育与健康课程标准将三个方面列入核心素养。记录一节课时，除了成绩，还要观察学生实际参与、合作和运用知识解决问题的表现。",
    lesson: 'sports-teacher',
  },
]

import type { Goal, Timeline } from '../../src/model'

export const goals: Goal[] = [
  {
    id: 'medicine-goal-plate', subject: 'medicine', title: "给菜单画一张食材分类图",
    targets: ["medicine-variety", "medicine-fiber"], aliases: ["营养搭配", "膳食平衡", "小学健康"],
    description: "把菜名拆成主要食材，看出不同做法保留了哪些部分。",
    task: "画出米饭、番茄炒蛋、鲜橙和滤渣橙汁四张卡。至少标对谷物、蔬菜、蛋和水果四类来源，说明鲜橙和橙汁同源，滤渣可能带走部分纤维。另说一句为什么这些信息还不够评价全天膳食。",
  },
  {
    id: 'medicine-goal-drink', subject: 'medicine', title: "审一张果汁的包装说明",
    targets: ["medicine-sugar", "medicine-reference"], aliases: ["包装食品", "无添加糖", "营养成分表"],
    description: "分别核对配料、糖的统计口径和营养参考值。",
    task: "虚构标签写“配料为苹果汁，无额外加糖，每份含钠 40 毫克，参考值 2000 毫克”。写两句审读意见，算出钠占参考值的 2%，指出无额外加糖不能推出没有游离糖。不要把 2% 当成果汁里钠的质量占比。",
  },
  {
    id: 'medicine-goal-snack', subject: 'medicine', title: "按一袋和同等能量比较两份食品",
    targets: ["medicine-sodium", "medicine-density"], aliases: ["营养素密度", "食盐当量", "选购食品"],
    description: "同一张比较表用两种分母，分别回答整包含多少和等能量下谁更多。",
    task: "模拟甲每包 400 千焦、蛋白质 6 克、钠 200 毫克，乙每包 600 千焦、蛋白质 6 克、钠 320 毫克。列两行表，核对食盐当量为 0.5 与 0.8 克，每百千焦蛋白质为 1.5 与 1 克，写清每列的单位。",
  },
  {
    id: 'medicine-goal-cover', subject: 'medicine', title: "给人体模型贴四张功能卡",
    targets: ["medicine-bone", "medicine-skin"], aliases: ["身体构造", "皮肤", "骨骼", "保护"],
    description: "按位置解释不同的保护结构和汗液的去向。",
    task: "在纸人图的头部、胸部和皮肤局部标四张卡。颅骨对应脑，胸廓对应心肺，表皮对应外侧屏障，汗腺对应汗液来源。再从汗腺向表面画出汗液通过的方向。",
  },
  {
    id: 'medicine-goal-joint', subject: 'medicine', title: "分清关节周围两种连接带",
    targets: ["medicine-pull"], aliases: ["运动解剖", "人体结构", "骨骼肌", "肌腱", "韧带"],
    description: "沿图追到两端，解释哪条传力、哪条稳定连接。",
    task: "画一幅玩偶屈肘图。贴出两段骨、关节和一块肌肉，另画肌肉到骨与骨到骨两条线。分别写上肌腱、韧带，再说清哪一条把拉力传给骨，哪一条限制两骨过度错动。",
  },
  {
    id: 'medicine-goal-hear', subject: 'medicine', title: "从铃声追到一次举手",
    targets: ["medicine-hear"], aliases: ["听觉", "感觉神经", "大脑", "运动指令"],
    description: "把机械振动、信号转化、感觉输入和运动输出连起来。",
    task: "给“听到铃声后举手”画箭头。依次标出鼓膜、听小骨、耳蜗毛细胞、听神经、中枢和手臂骨骼肌。给振动和神经信号用不同颜色，标出转换位置及运动指令方向。",
  },
  {
    id: 'medicine-goal-digest', subject: 'medicine', title: "给一幅消化图纠错",
    targets: ["medicine-digestive"], aliases: ["肝脏", "胰腺", "胆汁", "小肠", "消化系统"],
    description: "把食物的去向与消化液的来处分两条线画清。",
    task: "有人画了“胃、肝脏、胆囊、胰腺、小肠”一条食物路线。重画成胃到小肠的食物流向、肝产生胆汁及胆囊可储存后排向小肠的路线、胰液到小肠的路线。至少画对三条方向。",
  },
  {
    id: 'medicine-goal-valve', subject: 'medicine', title: "解释一轮心跳的信号和血流",
    targets: ["medicine-valves", "medicine-beat"], aliases: ["心脏循环", "房室瓣", "心脏传导"],
    description: "用两组压力和传导次序区分电活动、肌肉收缩与血液流动。",
    task: "画两帧左心图。第一帧房压 10、室压 5、主动脉压 80，第二帧依次 10、100、85。按简化模型标出房室瓣先开后关，主动脉瓣先关后开。另用一句话解释房室结的短暂传导延迟。",
  },
  {
    id: 'medicine-goal-breathing', subject: 'medicine', title: "画出吸气和氧运输的交接处",
    targets: ["medicine-breath", "medicine-blood"], aliases: ["呼吸系统", "肺泡", "携氧", "红细胞"],
    description: "把推动空气移动、气体跨壁和血液携氧分成三个问题。",
    task: "从安静吸气开始画一条氧的路线。写明膈肌收缩下降和肺内压短暂低于外界，标出气管、支气管、肺泡和毛细血管，最后指出大部分氧随红细胞内的血红蛋白运输。",
  },
  {
    id: 'medicine-goal-renal', subject: 'medicine', title: "验算一张肾单位收支表",
    targets: ["medicine-mass"], aliases: ["基础医学类", "泌尿系统", "肾脏生理"],
    description: "用箭头和算式核对一份模拟收支记录。",
    task: "某物质每小时滤入 75 单位，分泌入管 15 单位，重吸收 83 单位，忽略存量变化。画两支入管箭头和一支出管回到血液的箭头，核对排出 7 单位，解释为什么不能用滤入量直接代替排出量。",
  },
  {
    id: 'medicine-goal-tooth', subject: 'medicine', title: "给口腔模型补一张展签",
    targets: ["medicine-layers"], aliases: ["口腔医学类", "牙釉质", "牙齿解剖"],
    description: "从牙齿的分工讲到牙冠切面的组织层次。",
    task: "模型 A 有薄切缘，B 有宽大的多尖咬合面。先判断 A 适合切断、B 适合磨碎，再给 B 的牙冠切面由外向内标出牙釉质、牙本质和牙髓，最后指出血管和神经所在的软组织。",
  },
  {
    id: 'medicine-goal-sleep', subject: 'medicine', title: "辨别作息调查里可能遗漏的条件",
    targets: ["medicine-clock", "medicine-confound"], aliases: ["睡眠", "昼夜节律", "因果关系"],
    description: "把清醒时长和时钟时间分开，再给一条调查结论找出其他解释。",
    task: "调查发现参加早自习的人上午更清醒。画图说明原有作息如何同时影响出席和清醒程度，再分别写下要补的上次醒来时间与当地测量时间。结论应保留为观察到的关联。",
  },
  {
    id: 'medicine-goal-public', subject: 'medicine', title: "检查社区健康服务能否被公平使用",
    targets: ["medicine-access", "medicine-bias"], aliases: ["公共卫生与预防医学类", "预防医学", "健康公平"],
    description: "找出地图上看不出的使用障碍和问卷漏掉的人群。",
    task: "社区免费活动室只在工作日白天开放，满意度问卷只发给进门者。指出一个可能受影响的人群和一个抽样偏差，设计能接触未到访居民的调查办法，并列一项可核对的开放时段指标。",
  },
  {
    id: 'medicine-goal-risk', subject: 'medicine', title: "拆解一条“风险减半”的标题",
    targets: ["medicine-uncertainty"], aliases: ["医学统计", "公共卫生", "绝对风险", "置信区间"],
    description: "核对基准、相对降幅、绝对差和区间，写出读者能理解的标题。",
    task: "同一时段甲组 500 人中 20 人失约，乙组 500 人中 10 人失约。以甲为基准计算 4% 和 2%、少 2 个百分点、相对少 50%。另给定乙减甲的区间为 −4.1 到 0.1 个百分点，说明它包含零，不把比较写成确定因果。",
  },
  {
    id: 'medicine-goal-screen', subject: 'medicine', title: "用四格表说明为什么亮灯不等于有标记",
    targets: ["medicine-screen"], aliases: ["灵敏度", "特异度", "预测值", "医学统计"],
    description: "亲手画一个有已知真值的模型，核对三个分母。",
    task: "400 张卡中 40 张有标记，34 张正确亮灯。无标记卡中有 36 张误亮。补齐四格为 34、6、36、324。算出灵敏度 85%、特异度 90%，亮灯中有标记者约占 48.6%，并圈出这次的分母 70。",
  },
  {
    id: 'medicine-goal-study', subject: 'medicine', title: "审一份健康教育比较研究",
    targets: ["medicine-allocation", "medicine-outcome", "medicine-review"], aliases: ["临床医学类", "循证医学", "系统综述", "PICO"],
    description: "先问研究比较了什么，再问谁参加、怎样分组和结局是否合适。",
    task: "某校招募志愿者，抽签看动画或同内容文字，记录一周后能独立读对标签的比例。写出 PICO 四项，分清自愿入样与随机分配。再拟一条不依赖结果方向的综述纳入标准，说明为什么播放次数不能替代答对比例。",
  },
  {
    id: 'medicine-goal-communicate', subject: 'medicine', title: "把一段说明和交接写得可复核",
    targets: ["medicine-teach", "medicine-handoff"], aliases: ["护理学类", "护理沟通", "护理记录"],
    description: "保留当事人原话和时间，补齐后续工作，再用复述检查说明。",
    task: "模拟访客说“找了好久”，系统记录 10 时进门、10 时 12 分取号。写出本人叙述和客观记录，另写一句请访客复述下次取号流程的话。大字版地图尚未送达，要注明下一位核对人、时限和反馈位置。",
  },
  {
    id: 'medicine-goal-imaging', subject: 'medicine', title: "给断层图和超声图各写一条说明",
    targets: ["medicine-ct", "medicine-echo"], aliases: ["医学技术类", "医学影像技术", "医学影像学", "超声物理"],
    description: "先确定切面方向，再用独立模型解释回波深度。",
    task: "画球体模型的上、中、下三个横断面，中间一层过球心且最大。另一模型的声速为每微秒 1.5 毫米，往返 32 微秒，核对反射面深度为 24 毫米。写出两种图分别利用的射线信息和回波时间。",
  },
  {
    id: 'medicine-goal-lab', subject: 'medicine', title: "核对一张仿真测量单",
    targets: ["medicine-interval", "medicine-record"], aliases: ["医学检验技术", "临床记录", "医学技术"],
    description: "核对项目、量纲和方法，区分原始记录与解释。",
    task: "虚构相同指标的两次记录为 0.35 克每升和 350 毫克每升。写出统一单位后的数值，另列要核对的方法与参考群体。把“状况肯定没变”标成证据不足的推断。",
  },
  {
    id: 'medicine-goal-trace', subject: 'medicine', title: "查找法医学材料交接单的断点",
    targets: ["medicine-custody"], aliases: ["法医学类", "证据链", "物证记录"],
    description: "在空文件袋练习里标出两种缺口，并写明判断边界。",
    task: "三行记录分别是“甲袋 8 时 A 交 B 登记”“甲袋 9 时 C 交 D 复核”“乙袋 10 时 D 交 E 存放”。标出 B 到 C 的交接缺口和袋号变化，列出应核对的两条原始记录，保留原因待查。",
  },
  {
    id: 'medicine-goal-pharmacy', subject: 'medicine', title: "区分药品标签、药理问题与研究阶段",
    targets: ["medicine-ingredient", "medicine-pkpd", "medicine-stages"], aliases: ["药学类", "药理学", "药物研发"],
    description: "把产品身份、研究变量和已经得到的证据分开记录。",
    task: "两只虚构空盒活性成分栏都写 X、辅料不同。写明可确认和不能确认的各一项。把“X 浓度随时间变化”“受体反应随 X 浓度变化”分别标成药动学和药效学。最后解释为何启动研究不能写成已证实效果。",
  },
  {
    id: 'medicine-goal-history', subject: 'medicine', title: "校订传统医学展览的两句话",
    targets: ["medicine-history"], aliases: ["中医学类", "中医文献", "中医史"],
    description: "对传统文献保持语境意识，分辨文字证据和效果问题。",
    task: "虚构手稿写“本村节日有人练甲式”。将展签“人人都练，已有确证”改写成一句只陈述记载的话，并分别列出核实普及程度、评价健康结果需要的两类资料。",
  },
  {
    id: 'medicine-goal-combine', subject: 'medicine', title: "给中西医结合研究画比较表",
    targets: ["medicine-combined"], aliases: ["中西医结合类", "中西医临床医学", "对照设计"],
    description: "识别两组共同接受了什么，哪些结论超出比较范围。",
    task: "甲组学 30 分钟健康课，乙组学同一课再参加 15 分钟传统动作文化讨论。列共同项、增设项和时间差。指出尚不能推出单独讨论的效果，再提出一个总时长相同的比较安排。",
  },
  {
    id: 'medicine-goal-herbs', subject: 'medicine', title: "给本草文献建一张来源卡",
    targets: ["medicine-herbal"], aliases: ["中药学类", "生药学", "中药资源", "植物来源"],
    description: "核对材料身份，保留未说明的部位或形式。",
    task: "三张虚构材料卡为“植物 A 的叶片”“植物 A 的叶提取物”“植物 A，部位未记”。建原植物、部位和形态三列，标出前两份形态不同和第三份部位未知，解释为什么不能据此合并三份研究的效果。",
  },
]

export const timeline: Timeline[] = [
  {
    subject: 'medicine', time: '1904 年', title: "看见消化道之外的分工",
    body: "巴甫洛夫因消化生理研究获诺贝尔生理学或医学奖。把问题从食物经过哪里扩展到哪些器官在何时分泌，才能画出消化液进入肠道的路线。",
    lesson: 'medicine-digestive',
  },
  {
    subject: 'medicine', time: '1924 年', title: "把心脏电活动变成可读的记录",
    body: "爱因托芬因心电图机制方面的发现获诺贝尔生理学或医学奖。观察电信号的先后，给研究心房和心室的配合提供了新线索。",
    lesson: 'medicine-beat',
  },
  {
    subject: 'medicine', time: '1932 年', title: "追踪感觉输入和运动输出",
    body: "谢灵顿和阿德里安因神经元功能研究共同获奖。从感受刺激到肌肉动作，可以分开研究信息往哪个方向传、在哪里被处理。",
    lesson: 'medicine-signal',
  },
  {
    subject: 'medicine', time: '1948 年', title: "用群体眼光看健康机会",
    body: "《世界卫生组织组织法》生效。序言把身体、心理和社会福祉都纳入健康的讨论。今天研究服务可及性时，交通、费用和语言也值得记录。",
    lesson: 'medicine-access',
  },
  {
    subject: 'medicine', time: '1961 年', title: "从声音追到耳蜗内部的运动",
    body: "冯·贝凯希因揭示耳蜗内刺激的物理机制获奖。把振动的传播与后续信号转换分开，能解释耳朵和神经系统如何接力。",
    lesson: 'medicine-hear',
  },
  {
    subject: 'medicine', time: '1979 年', title: "把多个方向的测量重建成切面",
    body: "科马克和亨斯菲尔德因发展计算机辅助断层成像共同获奖。研究者可以逐层查看内部结构，再把相邻的断面拼回空间关系。",
    lesson: 'medicine-ct',
  },
  {
    subject: 'medicine', time: '2017 年', title: "解释身体为什么有自己的节律",
    body: "霍尔、罗斯巴什和扬因发现控制昼夜节律的分子机制共同获奖。生物钟研究帮助我们区分外界显示的钟点和体内节律。",
    lesson: 'medicine-clock',
  },
  {
    subject: 'medicine', time: '2022 年', title: "把看懂标签写进膳食指南",
    body: "中国营养学会发布新版《中国居民膳食指南》，平衡膳食八准则中列出食品选择与标签阅读。比较食物时，要先找标示基准，再读含量与参考值。",
    lesson: 'medicine-label',
  },
]

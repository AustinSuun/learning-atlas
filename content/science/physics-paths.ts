import type { Goal, Timeline } from '../../src/model'

export const physicsGoals: Goal[] = [
  {
    id: 'physics-goal-shadow', subject: 'physics', title: '和孩子玩一次影子侦探',
    description: '从看到的现象出发，只移动一件东西，看看谁改变了影子的位置。',
    targets: ['physics-shadow', 'physics-fair-test'],
    task: '请大人陪同。固定玩偶和墙，把小灯向左移。先猜影子往哪儿走，再画出移动前后的位置。最后换人讲清哪一件东西动了、哪两件没动。',
  },
  {
    id: 'physics-goal-stopping', subject: 'physics', title: '解释为什么车速翻倍更难刹停',
    description: '分别从距离与动能看一次制动，分清反应阶段和刹车阶段。',
    targets: ['physics-stopping', 'physics-kinetic'],
    task: '只做纸上推演。反应时间 1 秒，减速度大小 4 米/秒²，比较初速 8 和 16 米/秒。画出两段距离条，检查总长分别为 16 米、48 米。再用动能说明制动段为何变成 4 倍。',
  },
  {
    id: 'physics-goal-lever', subject: 'physics', title: '算出跷跷板怎样调到平衡',
    description: '把支点、重力和力臂标在同一张图上，找出省力的条件。',
    targets: ['physics-lever'],
    task: '用纸图模拟横杆，忽略杆重。左侧 30 千克的配重离支点 1.2 米，右侧挂 45 千克。标出两个重力及垂直力臂，核对右侧距支点 0.8 米时平衡，再说明把右侧移远会往哪边转。',
  },
  {
    id: 'physics-goal-power-strip', subject: 'physics', title: '核对一份家电同时使用清单',
    description: '在纸上核算同一线路的总功率，区分电流、电功率与发热。',
    targets: ['physics-safety', 'physics-joule'],
    task: '模拟标签允许总功率 2500 瓦，同时接入 1500、800 和 500 瓦三台设备。标出超出的 300 瓦。若线路电阻和时间不变，推算电流增加 20% 后发热增加 44%。只做计算，不接真实电源。',
  },
  {
    id: 'physics-goal-track', subject: 'physics', title: '判断小车滑到谷底时有多快',
    description: '在纸上比较两种滑道，分清高度差、路程和阻力对速度的影响。',
    targets: ['physics-mechanical'],
    task: '画两条起点和终点高度相同、弯曲程度不同的轨道，落差均为 1.8 米。让 1 千克的模型小车从静止出发，忽略滚动和阻力，取 g = 10 米/秒²，核对两次末速率均为 6 米/秒。若其中一条有 2 焦机械能转成内能，算出该车末动能为 16 焦。',
  },
  {
    id: 'physics-goal-skate', subject: 'physics', title: '解释滑冰时收臂为什么能加快转动',
    description: '先读每圈需要的时间，再沿转轴核对角动量守恒的条件。',
    targets: ['physics-spin'],
    task: '在纸上画出旋转轴和伸臂、收臂两种姿势。设 2 秒内原本能转 6 圈，收臂后转动惯量降到原来的四分之三，外力矩忽略。算出每秒从 3 圈变成 4 圈，再说明转动动能增加的能量来自哪里。',
  },
  {
    id: 'physics-goal-spring', subject: 'physics', title: '用弹簧振子的周期设计一个计时模型',
    description: '先用理想弹簧理解周期，再看外界频率怎样影响振幅。',
    targets: ['physics-spring', 'physics-resonance'],
    task: '用理想机械振子做计时模型。原来 20 个周期用时 10 秒，若质量不变、劲度系数增至 4 倍，验算新周期 0.25 秒、频率 4 赫兹。指出哪种外界驱动频率最容易激起共振。实际手表可用石英振子，模型只解释周期计时。',
  },
  {
    id: 'physics-goal-orbit', subject: 'physics', title: '解释卫星为什么没有直直掉下来',
    description: '从一支速度箭头走到卫星的圆轨道公式，判断高低轨道谁跑得快。',
    targets: ['physics-orbit'],
    task: '画一颗卫星，标出瞬时速度和引力，检查两箭头垂直。若另一颗卫星的轨道半径为它的 4 倍，说明同一天体周围的圆轨道速率为何变为一半。',
  },
  {
    id: 'physics-goal-boat', subject: 'physics', title: '算出一条模型船还能装多少货',
    description: '用排水量连接船的形状、液体密度与载重。',
    targets: ['physics-buoyancy'],
    task: '纸上模型船空船质量 120 克，到指定水线时排水 500 立方厘米。取淡水密度 1 克/立方厘米，列出船与货物的质量账。检查余量应是 380 克。解释换成密度稍大的水后余量如何变。',
  },
  {
    id: 'physics-goal-battery', subject: 'physics', title: '估算充电宝能撑多久',
    aliases: ['移动电源', '续航', '充电宝容量'],
    description: '把电芯上的毫安时换成瓦时，用负载和损耗估算可用时间。',
    targets: ['physics-battery'],
    task: '电芯标注 3.7 伏、20000 毫安时，输出总效率 80%，设备平均用电 8 瓦。写出标称能量、可用能量和预计时长。核对 74 瓦时、59.2 瓦时、7.4 小时，再说出实际结果可能不同的一个原因。',
  },
  {
    id: 'physics-goal-kettle', subject: 'physics', title: '估一壶水要用多少度电',
    description: '从水的温升出发，把吸热、损失和电表读数放进同一笔账。',
    targets: ['physics-heat', 'physics-efficiency', 'physics-power'],
    task: '用 1 千瓦时 = 3600 千焦，把 1 千克水从 20 ℃加热到 80 ℃，水的比热容取 4.2 千焦/(千克·℃)，效率 80%。核对水吸收 252 千焦，耗电 0.0875 度。说出损失可能去了哪里。',
  },
  {
    id: 'physics-goal-heating', subject: 'physics', title: '比较空调和电暖器的取暖电费',
    description: '统一供热目标，分开计算耗电和从室外搬来的热量。',
    targets: ['physics-heatpump'],
    task: '房间每天要补充 9 千瓦时热量，电价每度 0.6 元。比较制热 COP 为 3 的空调和效率按 100% 算的电暖器，核对每日相差 3.6 元。再说明室外温度改变时为何要重算。',
  },
  {
    id: 'physics-goal-focus', subject: 'physics', title: '用光路图解释相机对焦',
    description: '从水中的折射走到薄透镜的物距和像距，预测移动镜头的方向。',
    targets: ['physics-focus'],
    task: '一只焦距 5 厘米的理想薄透镜，物体由 30 厘米处移到 15 厘米处。分别画出物体、镜片和屏的位置，算出像距由 6 厘米变到 7.5 厘米，并判断两次成像的正倒。',
  },
  {
    id: 'physics-goal-noise', subject: 'physics', title: '看懂主动降噪耳机的原理',
    description: '把声音看作随时间起伏的压力信号，找出抵消发生的条件。',
    targets: ['physics-interference'],
    task: '画两条周期相同、振幅相等的波，让一条的峰对准另一条的谷。标出相加结果，再把第二条错开四分之一个周期。说明为什么定时偏差会削弱降噪。',
  },
  {
    id: 'physics-goal-circuit', subject: 'physics', title: '读懂两条照明支路的电路图',
    description: '沿着接线点判断串并联，推算一条支路断开时另一条会怎样。',
    targets: ['physics-series', 'physics-electric-power'],
    task: '只画图计算。两只 12 欧电阻并联在理想 6 伏电源两端。标出支路、总电流与总功率，核对分别是每支 0.5 安、总计 1 安和 6 瓦。再断开一支，说明哪些量减半。',
  },
]

export const physicsTimeline: Timeline[] = [
  {
    subject: 'physics', time: '约公元前 3 世纪', title: '排开的水能告诉我们什么',
    body: '阿基米德讨论浮体平衡，把“能不能浮起来”变成排开液体的重量与物体重量的比较。',
    lesson: 'physics-buoyancy',
  },
  {
    subject: 'physics', time: '1638 年', title: '把落体运动变成距离与时间的关系',
    body: '伽利略在《两门新科学》中讨论匀加速运动。沿斜面研究小球，让原本太快的落体问题变得可以计时。',
    lesson: 'physics-acceleration',
  },
  {
    subject: 'physics', time: '1687 年', title: '一套力学解释地面和天空',
    body: '牛顿在《自然哲学的数学原理》中给出运动定律与万有引力理论。地面物体下落和天体绕行可以放进同一个模型。',
    lesson: 'physics-orbit',
  },
  {
    subject: 'physics', time: '1831 年', title: '变化的磁场也能产生电流',
    body: '法拉第发现电磁感应。改变穿过线圈的磁通量，就有可能把机械功转成电能。',
    lesson: 'physics-induction',
  },
  {
    subject: 'physics', time: '19 世纪中叶', title: '热和机械功共用一本账',
    body: '焦耳等人量化机械功与热之间的联系。力学可以和热现象一起用能量守恒核算。',
    lesson: 'physics-thermo',
  },
  {
    subject: 'physics', time: '1905 年', title: '光的能量按份交换',
    body: '爱因斯坦用光量子解释光电效应，频率决定每份能量。仅改变光的总强度，无法替代频率的作用。',
    lesson: 'physics-photon',
  },
]

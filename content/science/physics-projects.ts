import type { Goal } from '../../src/model'

export const physicsProjects: Goal[] = [
  {
    id: 'physics-goal-wheel', subject: 'physics', title: '给小车轮子画三格连环画',
    description: '给轮子添一个记号，让同伴看出它是向前滚动还是被拖着滑动。',
    targets: ['physics-roll'],
    task: '在纸上画三次向右移动的圆轮，轮边的红点先在最上方，再到右边，最后到下方。在下面再画三次向右平移的方盒，让盒盖始终朝上。请同伴指出哪一排发生了转动，并说出证据。',
  },
  {
    id: 'physics-goal-ruler', subject: 'physics', title: '给两种尺子声音做一张听辨卡',
    description: '用伸出长度控制振动，分别记录音调和响度。',
    targets: ['physics-pitch'],
    task: '按课中安全方法，请大人陪同，轻拨同一把完好塑料软尺，分别记录伸出 8 厘米和 14 厘米时的音调。再把顺序换过来。圈出哪种长度的声音通常更尖，另写一句为什么更响不能代替更尖。',
  },
  {
    id: 'physics-goal-step', subject: 'physics', title: '解释公交车起步时乘客为什么向后晃',
    description: '用脚和地板之间的一对力解释脚先跟着车走，再用惯性解释上身的运动。',
    targets: ['physics-inertia', 'physics-pair', 'physics-friction'],
    task: '在纸上画一辆朝右加速的公交车和一名站立乘客，假设鞋底没有打滑。分两幅图画地板对鞋的向前摩擦力、鞋对地板的向后摩擦力。说出这两个力为什么不能在同一张人体受力图中抵消，再解释上身为何相对车厢向后倾。',
  },
  {
    id: 'physics-goal-museum', subject: 'physics', title: '为展柜里的镜面反射画一张光路图',
    description: '从镜后虚像出发，找到展品反射光进入眼睛的位置。',
    targets: ['physics-mirror'],
    task: '俯视图中把镜面画成一条直线。展品和观察点都离镜面 30 厘米，两个垂足相距 60 厘米。标出展品的虚像，连接观察点与虚像。检查这条线是否在两垂足正中穿过镜面，再画法线核对入射角与反射角都是 45°。',
  },
  {
    id: 'physics-goal-eye-model', subject: 'physics', title: '给三张眼球光路图配上说明',
    description: '只依据图中的焦点和视网膜相对位置，判断光线应更会聚还是更发散。',
    targets: ['physics-vision'],
    task: '画三只放松调节的眼球模型，让远处的平行光分别在视网膜前、上、后会聚。给三图配上凹透镜、无需改变、凸透镜三张说明卡。用箭头解释镜片怎样移动焦点。这是光路模型练习，个人视力需由专业人员检查。',
  },
  {
    id: 'physics-goal-pulley', subject: 'physics', title: '给舞台幕布选一个纸上滑轮方案',
    description: '在拉力受限、可拉绳长也受限的情况下，判断两个理想方案能否完成提升。',
    targets: ['physics-pulley'],
    task: '幕布重 120 牛，需均匀提升 1 米。纸上方案甲有两段承重绳，乙有三段，均忽略摩擦和滑轮自重。若允许的最大拉力为 50 牛，可拉绳长为 3.2 米，验算甲需 60 牛和 2 米，乙需 40 牛和 3 米。只在图上比较。',
  },
  {
    id: 'physics-goal-suction', subject: 'physics', title: '估算水下吸盘受到的压紧力',
    description: '从水深算出吸盘外侧的压强，再结合内侧压强和面积比较合力。',
    targets: ['physics-water-pressure', 'physics-atmosphere'],
    task: '在水族箱示意图上标出水深 0.5 米的吸盘。取水面气压 100000 帕、水密度 1000 千克/米³、g 为 10 牛/千克。设盘内绝对压强为 95000 帕，有效面积 0.001 平方米。核对外压 105000 帕、垂直玻璃的合压力 10 牛。解释为什么这个数不能直接当作竖直承重能力。',
  },
  {
    id: 'physics-goal-flow', subject: 'physics', title: '核对水景图上两段管道的流量',
    description: '用同一秒内通过两个截面的水量，检查流速标注能否同时成立。',
    targets: ['physics-flow', 'physics-error'],
    task: '一条无分支、无漏水的管道稳定输水。宽处面积 8 平方厘米、流速 3 厘米/秒，窄处面积 4 平方厘米。窄处仪表三次均显示 7 厘米/秒，静水中却总显示 1。先按零点偏差修正，再算两处都是每秒 24 立方厘米。说明重复同一读数为何不能排除系统误差。',
  },
  {
    id: 'physics-goal-sonar', subject: 'physics', title: '给一张声呐记录补上水深刻度',
    description: '区分声波的往返路程和船底到水底的单程距离。',
    targets: ['physics-echo'],
    task: '设船底的声呐探头竖直向下，水中声速取 1500 米/秒。两处回波延迟分别为 0.04 秒和 0.06 秒。画两条往返箭头，算出探头下方深度为 30 米和 45 米。说明若忘记除以 2，图会夸大多少。',
  },
  {
    id: 'physics-goal-ball', subject: 'physics', title: '为平抛动画核对落点和速度图',
    description: '把竖直方向的速度图与水平方向的匀速运动配在一起。',
    targets: ['physics-graph', 'physics-projectile'],
    task: '纸面动画中，小球从 1.25 米高处以 4 米/秒水平飞出，忽略空气阻力，取 g = 10 米/秒²。以竖直向下为正，画出前 0.5 秒的竖直速度时间图，检查图下三角形面积为 1.25 米。再算水平落点距离为 2 米。',
  },
  {
    id: 'physics-goal-collision', subject: 'physics', title: '判读两辆模型车碰后一起运动的方向',
    description: '给动量加上方向符号，核对碰前与碰后的总动量。',
    targets: ['physics-momentum'],
    task: '动画里 3 千克小车以 2 米/秒向右，1 千克小车以 4 米/秒向左，碰后粘在一起。忽略外力冲量，取向右为正。验算共同速度为向右 0.5 米/秒。再分别计算两车的动量变化，检查它们大小相等、符号相反。',
  },
  {
    id: 'physics-goal-regen', subject: 'physics', title: '给公交车制动回充画能量流向图',
    description: '从电机的两种工作状态和磁通量变化，解释回充能量从哪里来。',
    targets: ['physics-motor', 'physics-induction', 'physics-meter'],
    task: '只在简化图上标注。加速时画出电池到车轮的能量箭头，制动回充时反向画出车轮经电机到电池的箭头，另留一支表示损失。解释线圈磁通量变化的作用。若要读电池支路电流，把电流表符号画在该支路中，不能跨接电池两端。',
  },
  {
    id: 'physics-goal-charge', subject: 'physics', title: '判断带电小球沿电场移动时能量怎样变',
    description: '从转移电子得到电荷符号，再核对受力和电势能变化的正负。',
    targets: ['physics-voltage'],
    task: '在均匀电场示意图中，左侧 9 伏、右侧 3 伏，电场方向向右。模型小球因得到电子带电 −0.01 库仑。画出小球受力向左。若外力将它从左移到右，核对电势能增加 0.06 焦，并说明电场力做功的符号。',
  },
  {
    id: 'physics-goal-spring-work', subject: 'physics', title: '用拉力曲线估计弹簧储存的能量',
    description: '把恒力做功推广到大小连续变化的拉力，再用几何面积复核。',
    targets: ['physics-work-integral', 'physics-elastic'],
    task: '理想弹簧劲度系数为 80 牛/米，纸面模型中从原长缓慢伸长到 0.15 米。画出拉力随伸长量变化的直线，写出 80x 从 0 到 0.15 的定积分。用三角形面积核对外力做功为 0.9 焦，说明为何不能用末拉力乘整个伸长量。',
  },
  {
    id: 'physics-goal-flight-clock', subject: 'physics', title: '给星际飞船故事校对两只钟的读数',
    description: '先定位同一只钟经历的两个事件，再判断不同惯性系的时间间隔。',
    targets: ['physics-clock-motion'],
    task: '故事里飞船相对地球以 0.6 倍光速做匀速直线运动。船上同一只钟的两次报时相隔 12 年。标出哪个间隔是固有时，算出地球惯性系的坐标时间差为 15 年。再解释为什么地面收到两次信号的间隔还可能受传播距离变化影响。',
  },
  {
    id: 'physics-goal-wavelength', subject: 'physics', title: '检查电子显微镜展板上的波长比较',
    description: '用物质波的波长与动量关系，识别把速率倍数写反的说明。',
    targets: ['physics-matter-wave'],
    task: '展板画了两组低速电子，乙组的速率是甲组的 4 倍，却把乙组波长画成了甲的 4 倍。用相同质量和动量比例改正图，核对乙组波长应为甲组的四分之一。补一句说明，实际分辨率还受镜头等因素限制。',
  },
]

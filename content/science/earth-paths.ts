import type { Goal, Timeline } from '../../src/model'

export const earthGoals: Goal[] = [
  {
    id: 'earth-goal-moon', subject: 'earth', title: '用球和小灯讲清半月和月食的区别',
    description: '换一个看球的方向，区分能看见的亮面与地球挡住的光。',
    targets: ['earth-eclipse'],
    task: '请大人把小灯固定照向白球，灯光避开眼睛。先从侧面看球，画下半月。再让另一个大球移到灯和白球之间，让影子落到白球上。指出哪次必须有物体遮光，哪次只需换个观察位置。',
  },
  {
    id: 'earth-goal-route', subject: 'earth', title: '看地形图挑一条更缓的上坡路',
    description: '先把图上距离换到地面，再比较两条路线的高差与水平路程。',
    targets: ['earth-direction', 'earth-contour'],
    task: '在上北下南、比例尺为 1 比 20 000 的纸图上，甲向北、乙向东，两条直路都从 100 米持续爬到 180 米。图上分别长 4 厘米和 5 厘米。标方向，算出水平路程 800 米和 1000 米，再解释为何乙平均坡度较小。',
  },
  {
    id: 'earth-goal-rain', subject: 'earth', title: '估算一场雨能给校园花园留多少水',
    description: '把预报中的下雨概率、实际雨量和能收集到的水量分开。',
    targets: ['earth-rain', 'earth-rain-chance'],
    task: '预报下雨概率为 60%，事后测得雨量 15 毫米。水平投影面积 40 平方米的屋顶若能收集八成雨水，列式算出 480 升。给同学解释为什么算实际集水量时不用再乘 60%。',
  },
  {
    id: 'earth-goal-warming', subject: 'earth', title: '核对一条“今年更热”的新闻',
    description: '查明比较的地点、月份与基准期，区分本月偏暖和长期变暖。',
    targets: ['earth-anomaly'],
    task: '一座城市今年 7 月平均 27 ℃，去年 7 月为 28 ℃，常年 7 月为 25 ℃。各写一句同比变化和距平，核对 −1 ℃ 与 +2 ℃。再说明判断数十年趋势还缺哪些数据。',
  },
  {
    id: 'earth-goal-map', subject: 'earth', title: '给同学画一张看得懂的教室图',
    description: '练习用俯视图、方向和图例传递空间位置。',
    targets: ['earth-legend'],
    task: '用三种符号标出桌子、书柜和植物，补上指北箭头和图例。请同学按图找出离门最近的一盆植物并说出相对方向。若两人理解不同，改一处图例或位置再试。',
  },
  {
    id: 'earth-goal-region', subject: 'earth', title: '从雨季和气温猜出旅行地的季节',
    description: '先从逐月记录辨认当地夏季，再用雨季与温度的搭配缩小范围。',
    targets: ['earth-climate-types'],
    task: '一处南半球海岸 1 月平均 25 ℃、降水 10 毫米，7 月平均 12 ℃、降水 85 毫米。画出两月的温度点和降水柱，解释为什么可能符合地中海气候。再说出要确认还缺的十个月和多年资料。',
  },
  {
    id: 'earth-goal-china', subject: 'earth', title: '在中国地势图上给两条大河配解说',
    description: '沿青藏高原到东部平原，解释河流落差、泥沙和航运条件。',
    targets: ['earth-rivers-china'],
    task: '从课内引用打开中国地势图，先按图例辨出三级阶梯。用手指分别追踪长江和黄河的大致流向。给长江写一句水能或航运解说，给黄河写一句泥沙解说，每句至少包含一个位置和一个原因。',
  },
  {
    id: 'earth-goal-urban', subject: 'earth', title: '复核一座城市的人口变化报道',
    description: '区分人口总数、人口密度、自然增减、迁移和城镇人口占比。',
    targets: ['earth-urban', 'earth-migration'],
    task: '假设某市年初常住人口 100 万，全年自然减少 1 万，净迁入 3 万。年末城镇常住人口 71.4 万。写出年末总数 102 万和城镇化率 70% 的计算过程，并说明为什么出生少于死亡时人口仍会增加。',
  },
  {
    id: 'earth-goal-gis', subject: 'earth', title: '用三层地图给社区公园初选位置',
    aliases: ['GIS 选址', '地理信息系统实作'],
    description: '结合距离、土地利用与积水记录，找出三项条件都合格的区域。',
    targets: ['earth-overlay', 'earth-remote'],
    task: '在同一张网格纸上标学校和三块绿地。以每格边长 100 米画出距学校 500 米内的范围，取其中绿地，再剔除曾积水的格子。交一张带图例的草图，并写出需要复核的步行路线或最新用地数据。',
  },
  {
    id: 'earth-goal-river', subject: 'earth', title: '给一座湖做月度水量表',
    description: '圈定汇水区，算出湖水的增减，并找出可能漏掉的一笔水量。',
    targets: ['earth-water-balance'],
    task: '统一用万立方米记账。本月河水流入 56、流出 44，湖面降水 8、蒸发 16。算出应增加 4。若实测只增加 1，写出一笔能解释差额的取水量，再列出一种同样可能的解释，例如地下水流出。',
  },
  {
    id: 'earth-goal-seismic', subject: 'earth', title: '用两次到时估算震源有多远',
    description: '从地震记录区分波速、传播时间和距离，再指出单站信息的局限。',
    targets: ['earth-arrival'],
    task: '纸上模型给出纵波速 6 千米/秒、横波速 3 千米/秒，纵波早到 9 秒。算出震源距 54 千米，再从两种波速反算传播时间。解释为什么知道距离仍不能在地图上确定一个震中。',
  },
  {
    id: 'earth-goal-rock', subject: 'earth', title: '给一张地质剖面写时间说明',
    description: '按沉积、切穿和覆盖关系给岩层排先后，检验资料是否足够。',
    targets: ['earth-strata'],
    task: '画两条没有倒转的水平地层甲、乙，甲在乙下。画一条岩脉切过两层，把顶端削平，再盖上一层丙。写出甲、乙、岩脉、侵蚀、丙五步的顺序，再解释这张图为何不能直接给出各步的年份。',
  },
  {
    id: 'earth-goal-breeze', subject: 'earth', title: '画出海边一天里的两种风',
    description: '把海水和陆地的温差连到空气上升、回流和近地面风向。',
    targets: ['earth-breeze'],
    task: '在纸上并排画午后和夜间的海岸剖面。给较暖一侧涂色，先标出上升箭头，再补全一圈气流。检查午后近地面风是否从海向陆，并写明大范围风较弱这一条件。',
  },
  {
    id: 'earth-goal-distance', subject: 'earth', title: '从两张星图推算恒星的距离和光度比',
    description: '把视差角换成距离，再从相同的表观亮度反推真实光度。',
    targets: ['earth-parallax', 'earth-luminosity'],
    task: '两颗星相隔半年时的最大总角位移分别为 0.4 和 0.2 角秒，试算两者距离为 5 和 10 秒差距。如果收到的总辐射通量密度相同且可忽略吸收，解释为什么远星的光度约为近星的 4 倍。',
  },
  {
    id: 'earth-goal-ridge', subject: 'earth', title: '把海底磁性条带读成一段扩张历史',
    description: '识别海岭两侧的同龄条带，核对单侧离开速率和两侧分开速率。',
    targets: ['earth-spreading'],
    task: '画一条海岭和两侧镜像排列的三条磁性带。假设两侧以相同速率扩张，两条年龄均为 300 万年的同龄界线相距 120 千米。算出两侧分开速率为每年 40 毫米，单侧为每年 20 毫米。解释为什么只知道磁场极性还不能确定年龄。',
  },
  {
    id: 'earth-goal-candle', subject: 'earth', title: '用一颗变星估算另一颗变星有多远',
    description: '先用视差校准距离，再看同类变星的平均亮度怎样随距离变化。',
    targets: ['earth-candle'],
    task: '校准星的年视差角为 0.001 角秒。远处同类造父变星周期相同，设两者平均光度相等。校正消光后，远星的接收亮度为校准星的百分之一。核对两颗星的距离分别为 1000 和 10000 秒差距。',
  },
  {
    id: 'earth-goal-star', subject: 'earth', title: '凭一张光谱判断恒星是在靠近还是远离',
    description: '把多条线的相对偏移互相核对，再在低速条件下估计视向速度。',
    targets: ['earth-redshift'],
    task: '某附近恒星两条线的静止波长为 400、600 纳米，观测值为 400.2、600.3 纳米。验算两条线的相对偏移都是 0.0005。假设偏移都来自运动，估计恒星正以约 150 千米/秒远离，并指出这张图没有给出横向速度。',
  },
]

export const earthTimeline: Timeline[] = [
  {
    subject: 'earth', time: '约公元前 3 世纪', title: '让两地的日影量出地球的大小',
    body: '埃拉托色尼比较两地同一节令正午的太阳方向，结合两地间距估算地球周长。地面上量得的距离就这样和球面上的角度联系起来。',
    lesson: 'earth-coordinate',
  },
  {
    subject: 'earth', time: '1543 年', title: '从运动着的地球看天空',
    body: '哥白尼出版《天球运行论》，用地球自转解释星空每天的视运动，并把地球放到绕太阳运行的行星之中。',
    lesson: 'earth-rotation',
  },
  {
    subject: 'earth', time: '1669 年', title: '岩层的上下次序可以保存时间',
    body: '斯坦诺总结沉积地层的叠覆等原则。未倒转的沉积层中，下层通常早于上层，岩石剖面因而可以用来恢复事件先后。',
    lesson: 'earth-strata',
  },
  {
    subject: 'earth', time: '1676 年', title: '木星卫星的报时偏差',
    body: '罗默发现木卫一进出木星阴影的观测时刻会随地球与木星的距离系统变化，用光的传播需要时间解释了差异。',
    lesson: 'earth-lookback',
  },
  {
    subject: 'earth', time: '1838 年', title: '半年两次观测把恒星的远近化成角度',
    body: '贝塞尔发表天鹅座 61 星的周年视差测量结果。地球在轨道两端提供不同的观察位置，极小的位置变化由此可以换成距离。',
    lesson: 'earth-parallax',
  },
  {
    subject: 'earth', time: '1859 至 1860 年', title: '把星光中的暗线带回实验室',
    body: '基尔霍夫和本生研究化学元素的特征谱线。实验室里记录的谱线为辨认太阳和其他恒星大气中的元素提供了依据。',
    lesson: 'earth-spectrum',
  },
  {
    subject: 'earth', time: '1912 年', title: '把分散的大陆重新拼在一起',
    body: '魏格纳提出大陆漂移学说，把跨海相似的化石和岩层作为线索。大陆怎样移动仍需解释，后来的海底测量为这个问题提供了新证据。',
    lesson: 'earth-plates',
  },
  {
    subject: 'earth', time: '1927 至 1929 年', title: '把星系的红移与距离画在同一张图上',
    body: '勒梅特从膨胀宇宙模型和已有观测估计速度与距离的关系。哈勃随后发表星系距离和视向速度的观测关系，扩张速率开始可以用数据检验。',
    lesson: 'earth-hubble',
  },
  {
    subject: 'earth', time: '1958 年', title: '从连续观测中分开季节和趋势',
    body: '基林在夏威夷冒纳罗亚观测站开始大气二氧化碳连续观测。逐年积累的曲线同时显出一年内的起伏和跨越数十年的上升趋势。',
    lesson: 'earth-carbon-budget',
  },
  {
    subject: 'earth', time: '1963 年', title: '海底磁条带记录海岭扩张',
    body: '瓦因和马修斯把洋底磁异常条带与地磁反转、海底扩张联系起来。莫利也独立提出相近解释。海岭两侧可以对照的条带让扩张速率有了测量依据。',
    lesson: 'earth-spreading',
  },
]

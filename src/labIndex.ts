import {workshops} from './labs/workshops'

/** 轻量课堂索引。图、搜索和动手课目录均可用，组件及各自样式只在打开该课后加载。 */
export const labGroups: Record<string, Record<string, string>> = {
  ...workshops,
  EarlyMath: {
    'math-classify':'按颜色和形状，帮图形找朋友',
    'math-pair':'给小汽车找车位，看看谁有剩',
    'math-pattern':'拍手和跺脚，接着做一组',
    'math-shape':'数一数图形的角，再转一转',
    'math-position':'小球在哪里？换个参照物说一说',
  },
  Primary: {
    'math-carry':'移动彩珠，凑出一个十',
    'math-count':'把草莓摆成一圈再数',
    'math-add':'给十格框补上星星',
    'math-place-value':'把小棒捆成十根一把',
  },
  Workshop: {
    'technology-blocks':'看三个方向的轮廓搭积木',
    'labor-paper-weave':'把纸条编成一上一下',
  },
  Applied: {
    'cs-next-token':'给小模型选下一个词元',
    'economics-break-even':'调一杯饮料的售价，算保本销量',
    'physics-battery':'估计充电宝能供电多久',
    'physics-stopping':'车速翻倍，要多远才能停下',
    'chemistry-concentration':'给糖水加水，观察浓度',
    'biology-efficiency':'追踪食物链里的能量',
    'engineering-moment':'移动支点两侧的力，找平衡',
    'arts-contrast':'改成灰度，看看帆还清楚吗',
    'arts-scheme':'给帆船和背景配色',
    'design-contrast':'检查前景和背景的明暗差',
  },
  Code: {
    'cs-variable':'开小船，追踪计分牌里的变量',
    'cs-feedback':'给风扇设置温度开关',
    'cs-pixels':'用红绿蓝画一幅像素画',
    'cs-py-total':'逐行运行 Python，追踪累加值',
  },
  Discovery: {
    'physics-roll':'盯住一个记号看滚动和滑动',
    'physics-loop':'接通电路，让灯泡亮起来',
    'physics-lever':'改变力和力臂，让杠杆平衡',
    'physics-reflection':'转动光线，追踪镜面反射',
  },
  Machine: {
    'engineering-gears':'让两个齿轮咬合转动',
    'engineering-divider':'更换电阻，观察串联分压',
    'engineering-overflow':'安排调蓄池的排水时间',
  },
  Numbers: {
    'math-common-unit':'用彩带拼出相同的分数单位',
    'math-mean':'把四杯水倒到一样高',
    'data-baseline':'移动柱状图的起点',
    'data-simpson':'改变订单构成，看排名反转',
  },
  Chinese: {
    'language-mark-tone':'给拼音选字母、标声调',
    'language-evidence':'为阅读结论找两条证据',
  },
  Field: {
    'earth-contour':'看等高线，比哪条路更缓',
    'agriculture-yield':'挑几块样田估算小麦产量',
  },
  Studio: {
    'arts-onepoint':'移动消失点，修正走廊透视',
    'music-time':'把小节里的拍子分组',
    'music-tempo-unit':'换个拍速，算出时长',
    'design-booklet':'折一本页码连续的小册子',
    'design-impose':'给双面纸排好页码',
  },
  Math: {
    'math-fraction':'折两条等长的分数纸带',
    'math-derivative':'让割线慢慢靠近切线',
    'math-descent':'调整学习率，往最低点走',
    'math-linear':'改变计费规则，观察直线',
    'cs-linear-fit':'让直线贴近观测点',
  },
  Languages: {
    'english-order':'把英语单词排成句子',
    'japanese-site':'用日语说清楚事物在哪儿',
    'russian-direction':'用俄语表达去向',
    'german-v-two':'让德语动词站对位置',
    'french-no':'把法语句子改成否定句',
    'spanish-like':'用西班牙语表达喜欢',
  },
  Business: {
    'economics-calendar':'调整收付款日期，补上缺口',
    'management-gantt':'移动甘特图里的工作日程',
  },
  History: {
    'history-corroborate':'辨别看似不同的史料来源',
    'history-era':'把四个年份排成时间线',
    'history-century':'找到跨世纪的先后顺序',
    'history-verdict':'用档案判断哪些结论有依据',
  },
  Health: {
    'sports-pace':'比一比两段跑步的配速',
    'sports-split':'改变距离和用时，比较分段',
    'medicine-screen':'用一万张卡片模拟筛查',
  },
  Law: {
    'law-agency':'从案例里判断代理权限',
    'law-evidence':'逐项核对案件材料的证明力',
  },
  Reason: {
    'philosophy-model':'用一组反例检验推理',
    'society-weights':'给不同群体分配一百份问卷',
  },
  Civics: {
    'politics-vote':'模拟一次班级投票',
    'politics-threshold':'票数够不够通过议案',
    'politics-deliberate':'按议事规则清点票数',
  },
  Learning: {
    'psychology-confidence':'先预测再回忆，检查把握',
    'psychology-balance':'核对自信程度与首答表现',
    'education-first':'留下第一次独立作答的记录',
    'education-sort':'给几件复习任务排优先级',
    'education-recover':'给遗忘的知识留出时间',
    'education-budget':'在有限时间里安排复习',
    'education-space':'把练习日分散到一周里',
    'psychology-interval':'调整两次复习的间隔',
  },
}
export const labIndex = new Map(Object.entries(labGroups).flatMap(([group,items])=>
  Object.entries(items).map(([id,title])=>[id,{group,title}] as const)))

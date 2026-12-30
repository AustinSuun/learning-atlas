import type { Lesson } from '../../src/model'

export const culture: Lesson[] = [
  {
    id: 'sports-heritage', subject: 'sports', stage: '高中', unit: '体育文化与公平',
    title: "给太极拳影像写一段有依据的解说", aliases: ["中华传统体育", "武术", "太极拳", "非物质文化遗产"], needs: ["physics-observe"], minutes: 6,
    hook: "镜头里动作圆转连贯，能凭这一段视频断定它属于哪个流派吗？",
    body: "把影像能直接看见的动作、解说者提供的背景和仍待查证的判断分开。太极拳常见松柔、圆转的动作特点，练习与传承还涉及呼吸协调、师承和社群。流派、年代等信息需要材料支持。",
    example: "一段无声影像展示两手沿弧线移动、身体重心缓慢转移。展签先如实描述画面。若要写表演者属于哪一支传承，还应核对访谈或节目档案，不能只凭动作慢就定名。",
    quiz: ["社区提供了十秒无声片段，没有作者、地点和时间。哪条说明可直接由画面核实？", "手臂沿弧线移动，前后动作相接", "这套动作起源于拍摄地", "表演者一定属于某一明确流派", "动作路线和衔接可逐帧观察，起源地与流派要靠另外的史料和传承信息。无声画面也不足以说明具体呼吸节律。"],
    refs: [
      ["sports-ref-taiji", "Taijiquan · 动作特点与传承"],
      ["sports-ref-senior", "第 45 页 · 武术与民族民间传统体育类运动"],
      ["sports-ref-shape", "3.12.5 · 体育活动在不同文化中的价值"],
    ],
  },
  {
    id: 'sports-integrity', subject: 'sports', stage: '高中', unit: '体育文化与公平',
    title: "给赛事规则标出适用年份", aliases: ["体育道德", "反兴奋剂", "规则版本", "生效日期"], needs: [], minutes: 5,
    hook: "年底已经发布了下一年的规则，今天的比赛要直接换用新版吗？",
    body: "文件的发布日期和生效日期可能不同。核对比赛日期、主管组织、适用项目、规则生效范围和后续正式修订。以反兴奋剂教育中的年度规则为例，官网常同时提供多个年度版本。版本识读不涉及具体物质。",
    example: "模拟规则甲覆盖 2026 年，乙在 2026 年 10 月发布，写明 2027 年 1 月 1 日生效。若没有另行修订，2026 年 12 月的赛历仍对应甲，不能只按下载顺序选择。",
    quiz: ["同一赛事旧规有效至 6 月 30 日，新规在 5 月 1 日公布、7 月 1 日生效。没有别的修订，6 月 15 日用哪份？", "仍用旧规", "改用新规", "两份各挑对本队有利的条文", "6 月 15 日在旧规的有效期内，新规已公布却尚未生效。随意拼接条款会让同场队伍面对不同标准。"],
    refs: [
      ["sports-ref-integrity", "国际规则 · 分年度《禁用清单国际标准》目录"],
      ["sports-ref-fair", "How often is the Prohibited List updated? · 发布与生效"],
      ["sports-ref-senior", "第 5—6 页 · 体育品德"],
    ],
  },
  {
    id: 'sports-inclusion', subject: 'sports', stage: '高中', unit: '体育文化与公平',
    title: "保留游戏目标，调整参与条件", aliases: ["融合体育", "适应体育", "无障碍", "体育教育"], needs: ["sports-turns", "sports-target"], minutes: 6,
    hook: "如果游戏目标是判断方向，所有人都必须用同一种方式把球送出去吗？",
    body: "先写出真正要学的技能。再找哪些器材、姿势、场地或口令要求给参与者增加了无关障碍。和参与者商量可选方式，保留核心任务，事先说明如何记录。条件变了就同时记下，避免误作同条件成绩比较。",
    example: "目标是把球送向指定区域，小组允许在舒适的坐姿或站姿下滚球，用颜色和文字同时标区。方向判断与控球仍在，改变的是起始姿势和提示形式。不同条件下的结果分开记录。",
    quiz: ["课堂目标是“识别目标区并选择方向”。哪种改法既增加参与方式，又保留了目标？", "用颜色加图形标区，并让参与者自行选择方向", "取消所有目标区，任意方向都算正确", "由旁人替每位参与者选方向", "增加提示通道仍需本人判断。去掉目标区会消除区分标准，代选则拿走了要练习的决策。"],
    refs: [
      ["sports-ref-shape", "3.8.1 · 尊重参与者差异"],
      ["sports-ref-activity", "2.5 Barriers to Physical Activity · 参与障碍", "https://open.lib.umn.edu/physicalactivity/chapter/2-5-barriers-to-physical-activity/"],
      ["sports-ref-play", "Hit the Target · 方向与控球目标", "https://www.ausport.gov.au/schools/resource-hub/playing-for-life/hit-the-target"],
    ],
  },
  {
    id: 'sports-classification', subject: 'sports', stage: '高中', unit: '体育文化与公平',
    title: "为什么不同残奥项目要分别分级", aliases: ["残奥会", "运动员分级", "残疾人体育", "竞赛公平"], needs: ["sports-inclusion"], minutes: 6,
    hook: "同一位运动员换了项目，原来的竞赛级别能原样带过去吗？",
    body: "残奥项目的分级关注符合条件的损伤对该项目关键运动任务的影响。不同项目依赖的动作不同，因此适用的资格与分级规则也不同。正式评估由授权专业人员完成，读比赛分组不能靠外貌替人归类。",
    example: "田径中的推进动作和射箭中的稳定控制，任务要求不同。给校刊的说明应先列出各自的项目和竞赛级别，再解释为什么两个项目的级别编号不能当成同一把尺。",
    quiz: ["编辑看到同一位选手在两种项目中标着不同类别。最先要核对什么？", "两个项目各自采用的官方分级规则", "哪一个类别数字更大就说明能力更强", "是否能用照片直接改掉其中一个类别", "类别依据项目要求制定，编号在不同项目间没有统一的能力次序。照片不能替代正式分级程序。"],
    refs: [
      ["sports-ref-classification", "Classification · Does an Athlete need to be classified for every Para sport they compete in?"],
      ["sports-ref-shape", "3.12.2 · 尊重参与者与竞赛礼仪"],
      ["sports-ref-active", "概述 · 不同能力水平的身体活动"],
    ],
  },
  {
    id: 'sports-participation', subject: 'sports', stage: '高中', unit: '体育文化与公平',
    title: "用报名、到场和再参加判断活动效果", aliases: ["社会体育指导与管理", "体育运营", "参与率", "留存率"], needs: ["math-percent"], minutes: 6,
    hook: "社区球会报名满了，能证明第一次来的人愿意继续参加吗？",
    body: "算报名者的到场率，用报名者中首场到场的人数除以报名人数。算首场成员的再参与率，用约定时段内又来的首场成员数除以首场实到人数。两次都先核对名单，同一人只数一次。分母为零时，对应比例无法计算。",
    example: "体验课 40 人报名，其中 30 人到场，另有 5 人没报名也来了。报名者到场率为 30 ÷ 40＝75%。首场共 35 人，其中 21 人次月又来过。首场成员的次月再参与率为 21 ÷ 35＝60%。",
    quiz: ["活动有 80 人报名，首场 60 人到场，第二场有 30 位首场成员和 15 位新人。首场成员的第二场再参与率是多少？", "50%", "75%", "37.5%", "分母是首场到场的 60 人，分子只数又来的 30 人。加入 15 位新人会算成 75%，改用报名人数则得到 37.5%。"],
    refs: [
      ["sports-ref-activity", "2.5 Barriers to Physical Activity · 参与条件", "https://open.lib.umn.edu/physicalactivity/chapter/2-5-barriers-to-physical-activity/"],
      ["sports-ref-shape", "4.12.7 · 持续参与身体活动的因素"],
      ["sports-ref-active", "身体活动水平与促进参与的环境"],
    ],
  },
]

import type { Book } from '../../src/model'

export const books: Book[] = [
  {
    id: "sports-ref-standard", title: "义务教育体育与健康课程标准", author: "中华人民共和国教育部",
    edition: "2022 年版", url: "https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582362336303.pdf",
    note: "按正文印刷页标注。PDF 阅读器页序比正文页码多 7 页。",
  },
  {
    id: "sports-ref-senior", title: "普通高中体育与健康课程标准", author: "中华人民共和国教育部",
    edition: "2017 年版 2020 年修订", url: "https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html",
    note: "教育部通知所附压缩包的第 16 号文件。页码按体育与健康课标的正文计算。",
  },
  {
    id: "sports-ref-shape", title: "National Physical Education Standards", author: "SHAPE America",
    edition: "2024 年版 · 分学段指标", url: "https://shapeamerica.org/standards/pe/new-pe-standards/",
    note: "以标准编号定位动作、策略、安全与合作等指标，不将美国年级直接换作中国年级。",
  },
  {
    id: "sports-ref-movement", title: "Developing Fundamental Movement Skills", author: "Sport New Zealand",
    edition: "基本动作分项资源", url: "https://sportnz.org.nz/resources/developing-fundamental-movement-skills//",
    note: "按移动、稳定、操控三组索引查阅跑、跳、平衡、投接等主题。",
  },
  {
    id: "sports-ref-play", title: "Playing for Life", author: "Australian Sports Commission",
    edition: "学校活动资源库", url: "https://www.ausport.gov.au/schools/resource-hub/p4l",
    note: "按活动名称查阅空间、规则和团队合作的不同组织办法。",
  },
  {
    id: "sports-ref-activity", title: "A Guide to Physical Activity", author: "Eydie Kramer",
    edition: "明尼苏达大学 · 2019", url: "https://open.lib.umn.edu/physicalactivity/",
    note: "开放教材，按节查体能维度、测量方法、训练原则及运动营养。",
  },
  {
    id: "sports-ref-motion", title: "Body Physics: Motion to Metabolism", author: "Lawrence Davis",
    edition: "Open Oregon Educational Resources · 在线版", url: "https://openoregon.pressbooks.pub/bodyphysics/",
    note: "以人体为例讲平衡、力矩、运动、功、能和效率。",
  },
  {
    id: "sports-ref-active", title: "身体活动", author: "世界卫生组织",
    edition: "2026 年 11 月 · 中文实况报道", url: "https://www.who.int/zh/news-room/fact-sheets/detail/physical-activity",
    note: "理解活动的范围、久坐概念和影响参与机会的环境因素。",
  },
  {
    id: "sports-ref-water", title: "溺水", author: "世界卫生组织",
    edition: "2026 年 5 月 · 中文实况报道", url: "https://www.who.int/zh/news-room/fact-sheets/detail/drowning",
    note: "关注水域暴露、成人看护和环境防护，课程只做纸面安全辨识。",
  },
  {
    id: "sports-ref-supervision", title: "Preventing Drowning", author: "美国疾病控制与预防中心",
    edition: "Drowning Prevention · 家庭与环境", url: "https://www.cdc.gov/drowning/prevention/index.html",
    note: "查看看护、屏障和正式水上教育的不同作用。",
  },
  {
    id: "sports-ref-talk", title: "How to Measure Physical Activity Intensity", author: "美国疾病控制与预防中心",
    edition: "Physical Activity Basics · 强度识别", url: "https://www.cdc.gov/physical-activity-basics/measuring/index.html",
    note: "比较相对强度、感受评分和说话测试，用于识读虚构记录。",
  },
  {
    id: "sports-ref-safety", title: "Exercise Safety", author: "澳大利亚维多利亚州政府",
    edition: "Better Health Channel · 运动安全", url: "https://www.betterhealth.vic.gov.au/health/healthyliving/exercise-safety",
    note: "查阅活动环境、热身、动作范围与恢复的基本原则。",
  },
  {
    id: "sports-ref-football", title: "Laws of the Game", author: "国际足球协会理事会（IFAB）",
    edition: "2026/27 · 足球竞赛规则", url: "https://www.theifab.com/laws/latest/the-ball-in-and-out-of-play/",
    note: "第 9 条和第 10 条用于判读整球过线和进球。链接跟随官网最新版本。",
  },
  {
    id: "sports-ref-volleyball", title: "Basic Rules · Volleyball", author: "国际排球联合会（FIVB）",
    edition: "室内六人排球 · 规则概览", url: "https://www.fivb.com/volleyball/the-game/basic-rules/",
    note: "说明触球次数、轮转、每球得分制和局末分差。",
  },
  {
    id: "sports-ref-tennis", title: "Scoring Points & Tennis Sets", author: "美国网球协会（USTA）",
    edition: "传统占先制网球计分指引", url: "https://www.usta.com/en/home/improve/tips-and-instruction/national/tennis-scoring-rules.html",
    note: "查阅发球方记分在前、平分、占先、盘和抢七的不同层次。",
  },
  {
    id: "sports-ref-athletics", title: "World Athletics · Disciplines", author: "世界田联",
    edition: "田径项目介绍", url: "https://www.worldathletics.org/en/disciplines/sprints/100-metres",
    note: "查阅短跑、分道和接力项目特点。项目概览不用于判定最新技术细则。",
  },
  {
    id: "sports-ref-taiji", title: "Taijiquan", author: "联合国教科文组织",
    edition: "人类非物质文化遗产代表作名录 · 2020", url: "https://ich.unesco.org/en/RL/taijiquan-00424",
    note: "可查太极拳的动作特点、文化语境与传承方式。",
  },
  {
    id: "sports-ref-classification", title: "Classification", author: "国际残奥委员会（IPC）",
    edition: "运动员分级专题", url: "https://www.paralympic.org/classification",
    note: "介绍分级目的与按具体项目界定参赛类别的原则。",
  },
  {
    id: "sports-ref-session-rpe", title: "Session-RPE Method for Training Load Monitoring", author: "Monoem Haddad 等",
    edition: "Frontiers in Neuroscience · 2017 · 11:612", url: "https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2017.00612/full",
    note: "查阅整堂课主观用力程度和持续时间的计算及影响因素。",
  },
  {
    id: "sports-ref-compendium", title: "2024 Adult Compendium of Physical Activities", author: "Stephen D. Herrmann 等",
    edition: "成人身体活动汇编 · 2024", url: "https://pacompendium.com/adult-compendium/",
    note: "以成人活动类别和代谢当量为索引。课堂用虚构数字练习单位，不套用到儿童或个人能耗。",
  },
  {
    id: "sports-ref-trajectory", title: "Vectors and Projectiles", author: "The Physics Classroom",
    edition: "Projectile Motion · 在线教程", url: "https://www.physicsclassroom.com/tutorial/vectors-and-projectiles/projectile-motion/horizontal-and-vertical-components-of-velocity",
    note: "查看忽略空气阻力时水平方向和竖直方向运动的分解。",
  },
  {
    id: "sports-ref-fair", title: "The Prohibited List", author: "Sport Integrity Canada",
    edition: "世界反兴奋剂规则公众说明", url: "https://sportintegrity.ca/prohibited-list",
    note: "仅用于核对规则的年度更新与适用情境，不介绍具体物质或使用方式。",
  },
  {
    id: "sports-ref-integrity", title: "国际规则 · 禁用清单国际标准", author: "中国反兴奋剂中心",
    edition: "国际标准分年度目录", url: "https://www.chinada.cn/channels/inte.html",
    note: "比较不同年度版本与生效日期，不涉及具体清单内容。",
  },
  {
    id: "sports-ref-basket", title: "Basketball Rules and Regulations", author: "Basketball For Coaches",
    edition: "2026 年更新 · 规则入门", url: "https://www.basketballforcoaches.com/basketball-rules/",
    note: "选读常见计分和运球概念。具体赛事应按主办方的现行规则。",
  },
  {
    id: "sports-ref-rules", title: "Competition Rules & Technical Rules", author: "世界田联",
    edition: "规则库 2026 年 12 月 3 日所列版本 · C1.1、C2.1", url: "https://www.worldathletics.org/en/organisation/documents/book-of-rules",
    note: "从 Book C 的 C1.1 与 C2.1 合订本查技术规则。交接区依据第 24 条，PDF 第 90—91 页。",
  },
  {
    id: "sports-ref-interrater", title: "Interrater reliability: the kappa statistic", author: "Mary L. McHugh",
    edition: "Biochemia Medica · 2012 · 22(3) · 276–282", url: "https://www.biochemia-medica.com/en/journal/22/3/10.11613/BM.2012.031",
    note: "选读 Percent agreement 一节，区分原始一致率和校正偶然一致的统计量。",
  },
  {
    id: "sports-ref-measurement", title: "Research Methods in Psychology", author: "Paul C. Price、Rajiv Jhangiani 等",
    edition: "2017 · Washington State University 开放版", url: "https://wsu.pressbooks.pub/carriecuttler/chapter/reliability-and-validity-of-measurement/",
    note: "第 4.2 节介绍测量信度、效度及评分者一致性。",
  },
]

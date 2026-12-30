import { Atom, Binary, BookOpenText, Dna, Earth, FlaskConical, Landmark, Cog, Palette, Languages, Building2, Sprout, HeartPulse, Bike, Lightbulb, GraduationCap, Gavel, Music, Hammer, UsersRound, Brain, Wrench, PencilRuler, ChartNoAxesCombined, Scale, Sigma, TrendingUp } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Subject } from './model'

interface CourseArea {
  name:string
  color:string
  icon:LucideIcon
  intro:string
  keywords:string
}
export const areas:Record<Subject,CourseArea> = {
  math:{name:'数学',color:'#395be7',icon:Sigma,keywords:'统计 概率 代数 微积分 几何',intro:'从一堆积木到一个模型，学会用数量、形状与变化描述身边的规律。'},
  cs:{name:'计算机科学',color:'#0d85af',icon:Binary,keywords:'信息科技 人工智能 计算机 编程 软件 机器学习 AI',intro:'把想法变成可以执行的步骤，看看算法为什么有效、机器如何从数据中学习。'},
  physics:{name:'物理学',color:'#7256d5',icon:Atom,keywords:'物理 科学 电学 力学 光学',intro:'用测量和推理发现运动、能量、光与电的共同规律。'},
  chemistry:{name:'化学',color:'#d45581',icon:FlaskConical,keywords:'物质 分子 化学',intro:'把眼前的物质变化，翻译成肉眼看不到的粒子故事。'},
  biology:{name:'生命科学',color:'#22985e',icon:Dna,keywords:'生物 生物学 生态 自然 农业',intro:'从微小细胞到整片森林，观察结构、功能与环境的联系。'},
  earth:{name:'地球科学',color:'#008585',icon:Earth,keywords:'地理 气候 地球 天文 地质',intro:'学着读一张地图、解释一场雨，把脚下的土地放进更大的系统。'},
  engineering:{name:'工程技术',color:'#bb6839',icon:Cog,keywords:'工学 工程 自动化 电路 控制 设计 机械',intro:'把需求变成可测的指标，为真实的限制找到可行的设计。'},
  economics:{name:'经济学',color:'#d38508',icon:TrendingUp,keywords:'金融 会计 经济学 管理学 商业 理财',intro:'面对有限的时间和资源，算清一次选择、一次定价或一笔生意。'},
  language:{name:'语言与文学',color:'#386cce',icon:BookOpenText,keywords:'语文 文学 写作 阅读 英语 语言',intro:'在词句之间找证据，读懂文字背后的意思，把自己的想法说清楚。'},
  history:{name:'历史学',color:'#ae6a38',icon:Landmark,keywords:'历史 中国史 世界史 历史学',intro:'沿着时间线追问留下记录的是谁，试着用不同证据重建过去。'},
  arts:{name:'美术与艺术',color:'#a450c4',icon:Palette,keywords:'艺术 美术 色彩 视觉 设计',intro:'让色彩、明暗和构图服务于表达，练习用眼睛拆解一件作品。'},
  society:{name:'社会学',color:'#8860b8',icon:Scale,keywords:'社会学 社会调查 田野 访谈 文化 人口 社会研究 社会网络 问卷',intro:'从排队、分工和同伴关系出发，学习用观察、访谈和调查检验社会解释。'},
  english:{name:'英语',color:'#257ebc',icon:Languages,keywords:'英语 英文 外语 English',intro:'从生活中的一句话出发，学会理解、表达和阅读专业材料。'},
  management:{name:'管理学',color:'#986029',icon:Building2,keywords:'管理 会计 工商 物流 财务',intro:'用数据和流程判断一个组织怎样分配资源、解决问题。'},
  agriculture:{name:'农学',color:'#38855a',icon:Sprout,keywords:'农业 林学 植物 农田',intro:'从一片叶子、一块土壤理解农业与自然环境的关系。'},
  medicine:{name:'医学与健康',color:'#138f88',icon:HeartPulse,keywords:'医学 健康 人体 公共卫生',intro:'从身体怎样工作出发，理解健康信息和公共卫生证据。'},
  sports:{name:'体育与健康',color:'#128564',icon:Bike,keywords:'运动 体育 体能',intro:'了解动作、身体反应和运动安全，学会观察自己的运动表现。'},
  philosophy:{name:'哲学',color:'#7164c6',icon:Lightbulb,keywords:'逻辑 辩论 哲学 伦理',intro:'弄清概念、前提和论证，看看一个结论究竟能走多远。'},
  education:{name:'教育学',color:'#3454b9',icon:GraduationCap,keywords:'教育 教学 学习方法',intro:'从一个人如何学会新事物出发，设计有效的反馈和练习。'},
  law:{name:'法学',color:'#5f54b7',icon:Gavel,keywords:'法律 道德与法治 权利',intro:'从日常情境辨认权利、义务、证据和规则的适用条件。'},
  music:{name:'音乐',color:'#b65395',icon:Music,keywords:'音乐 节拍 乐理',intro:'用听觉、节奏和音高建立分析声音的基本方法。'},
  labor:{name:'劳动',color:'#b4622d',icon:Hammer,keywords:'劳动 家政 生活',intro:'把身边的生活任务拆成能执行、能检查的步骤。'},
  politics:{name:'思想政治',color:'#ac5950',icon:UsersRound,keywords:'思想 政治 公共事务 公民',intro:'理解公共生活中的制度、协商和行动。'},
  japanese:{name:'日语',color:'#c06582',icon:Languages,keywords:'日文 日语',intro:'从声音和文字的对应关系开始，读懂日常句子。'},
  russian:{name:'俄语',color:'#527ab3',icon:Languages,keywords:'俄文 俄语',intro:'辨认字母、词形和基本句子结构。'},
  psychology:{name:'心理学',color:'#ab66a6',icon:Brain,keywords:'心理学 认知 记忆 行为',intro:'把生活中的直觉变成可以验证的行为问题。'},
  technology:{name:'通用技术',color:'#936423',icon:Wrench,keywords:'技术 结构 工艺',intro:'从需要出发，画出图样，检验一个设计是否可靠。'},
  design:{name:'设计',color:'#a75071',icon:PencilRuler,keywords:'设计 用户体验 信息设计',intro:'把信息组织得更好理解，解决人的实际使用问题。'},
  data:{name:'数据科学',color:'#287999',icon:ChartNoAxesCombined,keywords:'数据 数据分析',intro:'从原始记录和可视化里读出可检验的结论。'},
  german:{name:'德语',color:'#9a6555',icon:Languages,keywords:'德语 Deutsch',intro:'练习有用的日常表达，从语序和词形线索还原句意。'},
  french:{name:'法语',color:'#476bc4',icon:Languages,keywords:'法语 français',intro:'从问候、数字和日常对话中了解法语的发音与表达。'},
  spanish:{name:'西班牙语',color:'#bd6c30',icon:Languages,keywords:'西班牙语 西语 español',intro:'从熟悉场景学起，用人称和动词变化理解短句。'},
}
export const subjects = Object.keys(areas) as Subject[]
export const github = 'https://github.com/AustinSuun/learning-atlas'

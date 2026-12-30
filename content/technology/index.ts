import type { Pack } from '../../src/model'
import { books } from './sources.ts'
import { early } from './early.ts'
import { middle } from './middle.ts'
import { design } from './design.ts'
import { drawing } from './drawing.ts'
import { structure } from './structure.ts'
import { systems } from './systems.ts'
import { application } from './application.ts'

export default {
  books,
  lessons: [...early, ...middle, ...design, ...drawing, ...structure, ...systems, ...application],
  goals: [
    {
      id: 'technology-goal-toy', title: '给玩具车搭一座纸车库', subject: 'technology',
      targets: ['technology-fit', 'technology-share', 'technology-prop'],
      description: '在家人陪伴下，用大纸盒和软积木试试怎样留出合适的门。',
      task: '请大人准备开口纸盒或大软积木。在桌上搭个车库，用玩具车轻轻试过入口。说出车顶会不会碰到门、车身两边有没有空，再请大人照你的话摆一次。不用剪刀。',
    },
    {
      id: 'technology-goal-table', title: '做一张站得住、读得清的桌牌', subject: 'technology',
      targets: ['technology-material', 'technology-sequence', 'technology-improve'],
      description: '从草图到试用，看看一张纸能否同时满足两个要求。',
      task: '选一张轻纸，画出折痕和名字朝向，折出桌牌。检验松手后能否站 10 秒、坐在对面的人能否读清名字。只改一处，再记录两项结果。只写虚构昵称即可。',
      aliases: ['纸牌', '纸模型'],
    },
    {
      id: 'technology-goal-bridge', title: '为纸桥写一份能重做的比较记录', subject: 'technology',
      targets: ['technology-fold-test', 'technology-criteria'],
      description: '比较折法对桥面下垂的影响，保证纸材、跨度和测试位置一致。',
      task: '用同样的两张纸、两本薄本和一张轻纸卡，在低桌上比较平纸和折边纸。标跨度，写清折线方向与纸卡位置，各试两次。记录中部下垂情况并说明结论适用的条件。只用轻纸卡。',
    },
    {
      id: 'technology-goal-access', title: '让黑白导览图也能指路', subject: 'technology',
      targets: ['technology-access', 'technology-alternatives'],
      description: '为同一个找路问题想两种办法，让路线在失去颜色后仍可分辨。',
      task: '在纸上画一处入口、两条路线和两个目的地。用文字、形状或线型设计两种区分方法。请伙伴看黑白版本，记录是否能独立找对两处目的地，再针对一个卡住的位置改图。',
    },
    {
      id: 'technology-goal-view', title: '画出一件带圆形标记的底座三视图', subject: 'technology',
      targets: ['technology-dimensions', 'technology-blocks', 'technology-scale'],
      description: '在三个方向核对尺寸，在一个面上把特征大小和位置标完整。',
      task: '按 1∶2 在纸上画长 80、宽 40、高 20 毫米的长方体底座，标注实长。上表面印一个直径 12 毫米的圆，圆心距左边 20、距前边 15 毫米。按第一角画法排三视图，核对三组尺寸。圆是表面图案，不穿透底座。',
    },
    {
      id: 'technology-goal-choice', title: '为社团选一款能换名字的桌牌', subject: 'technology',
      targets: ['technology-values', 'technology-matrix', 'technology-score'],
      description: '从两类使用者的需要出发，给选择写出能复核的依据。',
      task: '列出两种支撑和两种显示方式，画出组合。甲、乙、丙底宽分别为 9、10、12 厘米，底宽上限 10 厘米。清晰度与换卡便利度的分数分别为（5，2）、（4，5）、（5，5）。先筛选，再以 6∶4 计分，说明谁受益、谁还需要试用。',
    },
    {
      id: 'technology-goal-sheet', title: '为一张空心筒展板标明图意和来源', subject: 'technology',
      targets: ['technology-cut', 'technology-rights'],
      description: '在同一张纸上区分断面材料、内部空腔和图稿的使用条件。',
      task: '画一个垂直于圆筒轴线的断面，给有材料处画剖面线，标注哪一块留白、为什么。假设还要改绘一张明确采用 CC BY 4.0 的配图，列出应保留或补充的署名、来源、协议和改动说明，再说出图稿许可未解决的一项权利问题。',
    },
    {
      id: 'technology-goal-rack', title: '判断纸架歪斜的原因，画改进图', subject: 'technology',
      targets: ['technology-bracket', 'technology-trial'],
      description: '分清底座倾倒、杆件弯曲和框架歪斜，选一项有针对性的改动。',
      task: '一个纸架底脚位置不变，横档没有明显弯曲，四角可转，上边向左移动。在纸上画变形前后和一项约束形状的改动，标出载荷传递路线，写两条复查要求。无需制作真实承重架。',
    },
    {
      id: 'technology-goal-route', title: '给两人共用的打印工位排流程', subject: 'technology',
      targets: ['technology-flowchart', 'technology-resource'],
      description: '把先后依赖、设备冲突和不合格品的去向都画出来。',
      task: '甲乙各有一份独立材料，都要独占同一台打印机 3 分钟，再由各自负责人校对 2 分钟。画出无返工时的最短排程，给出最后结束时刻。另画一条错页时的返工路径，标明重印后如何复查。',
    },
    {
      id: 'technology-goal-system', title: '给借阅点找出真正限制交付的环节', subject: 'technology',
      targets: ['technology-interface', 'technology-whole'],
      description: '在同一系统边界里追踪交接信息和持续处理能力。',
      task: '模拟录入、核对、交付三个独立岗位，每小时各处理 75、50、65 份。画出输入和输出，约定记录编号格式。需求充足且无返工时，算原来的持续产量上限，再算核对提到每小时 80 份后的新上限。',
    },
    {
      id: 'technology-goal-light', title: '在纸面上模拟一盏自动调光灯', subject: 'technology',
      targets: ['technology-band', 'technology-disturbance'],
      description: '设计反馈路线，逐次检查阈值和状态是否一致。',
      task: '画出亮度传感器、控制器、模拟灯和照明区域的信号方向。初始关，读数不高于 40 时开，不低于 60 时关，其余保持。按 40、52、61、57、39 列五次状态。再举出外界扰动与读数偏差各一例。全程用纸卡。',
      aliases: ['闭环控制', '控制系统框图'],
    },
    {
      id: 'technology-goal-redesign', title: '为可换芯展架做一次版本评审', subject: 'technology',
      targets: ['technology-version', 'technology-lifetime', 'technology-fit-limit'],
      description: '把维护需求、最紧装配尺寸、使用次数和复测范围交到同一份记录里。',
      task: '槽宽 92±0.4、卡宽 91±0.3 毫米，要求最小总间隙 0.5 毫米。判断现有公差能否保证要求，给出一项改动并列受影响的试验。旧方案每次 9 元，新方案初始 35 元、每次 2 元，均能用 10 次。求累计费用首次严格更低的场次。',
    },
    {
      id: 'technology-goal-maintain', title: '为能换纸芯的展架备齐零件', subject: 'technology',
      targets: ['technology-maintain'],
      description: '把需要经常更新的内容做成独立部件，让维护人员能照图核对、取出和放回。',
      task: '一套展架由 1 块面板、2 个支脚和 1 张日期卡组成。做 6 套，另备 3 张日期卡。列出总物料清单，画卡片放入与抽出的方向，标明配合的内外宽度。模拟换卡一次，检查能否保留面板和支脚。',
    },
    {
      id: 'technology-goal-users', title: '判断通过验收的导览牌是否真能帮人', subject: 'technology',
      targets: ['technology-verify', 'technology-study'],
      description: '用两类证据说明图面符合要求和用户独立完成任务之间的差别。',
      task: '导览牌字体和安装位置均符合原图。模拟 8 人试用，5 人独立到达、2 人提示后到达、1 人未到达。写一道不暗示路线的任务，分别报告合规性和独立到达率，列一项需要核实的新需求及其复测办法。',
    },
    {
      id: 'technology-goal-control', title: '比较两组反馈记录的超调和稳定表现', subject: 'technology',
      targets: ['technology-response'],
      description: '同一目标下，区分第一次达到目标与后续一直处于允许范围的时间。',
      task: '目标 20，允许 19 至 21。第 0 至 5 秒，甲的读数为 12、20、24、22、21、20，乙为 12、17、19、20、20、21。分别求首次达到目标的时刻、最大超出量和此后全在范围内的最早采样时刻。写清这段记录不能说明什么。',
    },
  ],
  timeline: [
    { subject: 'technology', time: '1799 年', title: '蒙日的《画法几何》出版', lesson: 'technology-views-three', body: '蒙日的讲课内容整理成书。利用互相垂直的投影面描述空间物体，有助于不同的人在平面图上核对同一件实物。' },
    { subject: 'technology', time: '1868 年', title: '麦克斯韦研究调速器', lesson: 'technology-sign', body: '麦克斯韦在《论调速器》中研究机器转速受到扰动时的调节。反馈方向和调节过程都会影响系统能否恢复到合适状态。' },
    { subject: 'technology', time: '1995 年', title: '系统工程过程写进工程手册', lesson: 'technology-boundary', body: 'NASA 编写首版系统工程手册 NASA/SP-6105，后来多次修订。今天查阅这套手册，可以追踪一个系统从需求、设计到验证的联系。' },
    { subject: 'technology', time: '2003 年', title: '把设计过程讲给不同团队听', lesson: 'technology-brief', body: '英国设计委员会开始研究怎样共同描述设计过程，后来形成“双钻”模型。先探索问题、再聚焦需求，接着展开方案并筛选交付。' },
    { subject: 'technology', time: '2020 年', title: '通用技术必修课的两个模块', lesson: 'technology-spec', body: '教育部发布普通高中课程标准修订文本。「技术与设计 1」围绕一般设计过程，「技术与设计 2」用结构、流程、系统和控制分析实际问题。' },
    { subject: 'technology', time: '2022 年', title: '义务教育科学课中的工程设计', lesson: 'technology-prototype', body: '义务教育科学课标列出「技术、工程与社会」「工程设计与物化」。从画草图、做模型到根据试用反馈改进，学生可以逐步积累设计经验。' },
  ],
} satisfies Pack

import type { Pack } from '../../src/model'
import { books } from './sources.ts'
import { begin } from './begin.ts'
import { primary } from './primary.ts'
import { middleSchool } from './middle.ts'
import { highSchool } from './senior.ts'
import { university } from './college.ts'

export default {
  books,
  lessons: [...begin, ...primary, ...middleSchool, ...highSchool, ...university],
  goals: [
    {
      id: 'labor-goal-home', subject: 'labor', title: '给自己的物品安排固定位置',
      targets: ['labor-places', 'labor-fold', 'labor-stop'],
      description: '和家人玩一次找东西的游戏，试试自己能不能取出、整理并放回。',
      task: '选一条干净干透的小毛巾和一个大布偶。叠好毛巾，给两样东西各找一处够得到的位置。请家人照你的提示取回。再说说如果柜边出现碎片，应该停在哪儿、告诉谁。',
      aliases: ['幼儿自理', '亲子劳动'],
    },
    {
      id: 'labor-goal-meal', subject: 'labor', title: '和家人分好一桌点心',
      targets: ['labor-set', 'labor-portions'],
      description: '用干净餐巾和纸片扮演餐桌小帮手，照顾每个人的需要。',
      task: '给三个玩偶各放一张餐巾。用大纸卡代表点心，第一位要一份，第二位要两份，第三位先要一份，后来又添一份。核对餐巾是否人人都有，再数一共取了几份。说说下次怎样避免准备过量。',
    },
    {
      id: 'labor-goal-fair', subject: 'labor', title: '给校园收获展核对箱数和标签',
      targets: ['labor-harvest', 'labor-preview'],
      description: '用模拟交接单和标签样稿，把一批农产品的去向交代清楚。',
      task: '清单列出 26 箱，展台收到 18 箱、留仓 6 箱、待复核 1 箱。找出未注明去向的箱数。按全部 26 箱各一张标签、每页 12 张算页数。卡槽宽 8 厘米，画一张宽度小于卡槽、包含编号和去向的标签样稿。',
    },
    {
      id: 'labor-goal-duty', subject: 'labor', title: '两人完成一次桌面值日',
      targets: ['labor-duties', 'labor-sort', 'labor-clean-hands'],
      description: '把安全检查、分工、清洁和收尾串起来，留下下一组能接手的桌面。',
      task: '请老师指定可用清水擦的空桌。两人说清各自区域和公共边界，检查桌面与桌沿，按本地规则处理普通废纸，归还工具并洗手。两人互查一处，发现异常立即停下报告。',
    },
    {
      id: 'labor-goal-closet', subject: 'labor', title: '为两件衣物做护理卡',
      targets: ['labor-laundry', 'labor-dry', 'labor-shelf'],
      description: '从完整衣标判断怎样分洗、晾干和归位，学会说明哪些条件还要确认。',
      task: '用两张衣标照片记录水温上限、洗涤限制、干燥方式和入柜前要检查的厚边。若两件水盆分别标 30 和 40，说明只看温度时共同上限是多少，再举一个仍须分洗的理由。无需操作机器。',
    },
    {
      id: 'labor-goal-table', subject: 'labor', title: '给家人安排一餐并列采购单',
      targets: ['labor-menu', 'labor-kitchen', 'labor-compare'],
      description: '把人数、忌口、库存和花费排到一张纸上，提前发现浪费或交叉污染风险。',
      task: '模拟三人午餐。以三类食物搭配餐单，写明两项要向家人确认的限制。某种食品需 3 份，已有 1 份可用，商店 2 份装 8 元、5 份装 15 元，多余无法保存。说明选择，再用图卡画出互不交叉的生熟路线。',
    },
    {
      id: 'labor-goal-outing', subject: 'labor', title: '做一份能在雨天用的研学行李单',
      targets: ['labor-travel', 'labor-label'],
      description: '按活动和天气准备随身物品，检查取放和保存条件。',
      task: '给两天一夜、第一天可能下雨的行程写一份清单。画出随身袋、主袋和待洗袋。试着不翻主袋就找到入营卡和雨衣，再说明没有冷藏条件时要排除哪类食品。',
    },
    {
      id: 'labor-goal-craft', subject: 'labor', title: '验收一批纸编书签',
      targets: ['labor-quality'],
      description: '为传统手工制作设定能复查的要求，比较两批的返工情况。',
      task: '画一个四行四列的平纹样片，标出相邻行起头的不同。写两条验收标准。首批 12 件有 3 件需返工，第二批 20 件有 2 件需返工。算两批的一次合格率，提出下一批只改变一项的复查办法。',
    },
    {
      id: 'labor-goal-dorm', subject: 'labor', title: '拟一份宿舍轮值与公费记录',
      targets: ['labor-dorm', 'labor-shared-budget', 'labor-faults'],
      description: '协调共同空间、时间和费用，约好出现异常时谁来接手。',
      task: '三人模拟合住一周。列出三项共用区任务、轮值人、验收时点和换班方式。甲垫付 54 元、乙垫付 18 元、丙未付款，全部均摊。列清结算并验证应收应付相抵。再写一条需请负责人处理的维护提醒。',
    },
    {
      id: 'labor-goal-service', subject: 'labor', title: '为校园服务点设计交接和评估表',
      targets: ['labor-outcome', 'labor-evidence'],
      description: '用一份不含个人隐私的记录证明完成了哪些工作，哪些结果仍要检验。',
      task: '模拟阅读室导览服务。写清值班范围、转交条件、两件待办与期限。旧指引下 15 人中 9 人独立找到目的地，新指引下 20 人中 15 人独立找到。比较两组比例，指出一个影响解释的因素，另列自己的贡献和同伴的贡献。',
    },
    {
      id: 'labor-goal-work', subject: 'labor', title: '判断校园岗位能否按时、安全完成',
      targets: ['labor-hours', 'labor-risk'],
      description: '将真实占用时间、培训和现场条件放到同一张岗位核对单。',
      task: '模拟每周两班，每班值岗 100 分钟，另外准备 10 分钟、交接 10 分钟。算周总时长。列出两项向学校管理部门核实的计酬或培训问题，再写一条场地变化时暂停、报告和恢复工作的条件。',
    },
  ],
  timeline: [
    { subject: 'labor', time: '2001 年', title: '从幼儿园的一日生活开始', lesson: 'labor-places', body: '《幼儿园教育指导纲要（试行）》把生活自理、爱护物品和尊重他人劳动写入日常教育。收玩具也能练习独立做事。' },
    { subject: 'labor', time: '2012 年', title: '从结果看到孩子怎样动手', lesson: 'labor-fold', body: '《3–6 岁儿童学习与发展指南》把手部动作和生活自理分别列出。家长可以留意孩子如何对齐、抚平和自己修正。' },
    { subject: 'labor', time: '2017 年', title: '志愿服务有了明确的岗位要求', lesson: 'labor-service-plan', body: '《志愿服务条例》自 12 月起施行。活动的风险说明、能力匹配和必要培训，都是接下服务任务前值得核对的条件。' },
    { subject: 'labor', time: '2020 年 3 月', title: '家庭、学校和社会共同参与', lesson: 'labor-rotate', body: '《关于全面加强新时代大中小学劳动教育的意见》明确家庭的基础作用。家务分工可以让准备、执行和收尾的劳动都被看见。' },
    { subject: 'labor', time: '2020 年 7 月', title: '实践之后还要反思与交流', lesson: 'labor-evidence', body: '教育部《大中小学劳动教育指导纲要（试行）》列出项目实践与反思交流。做完一项服务，可以用记录说明改过什么、接下来还要查什么。' },
    { subject: 'labor', time: '2022 年', title: '义务教育劳动课按任务群组织', lesson: 'labor-batch', body: '《义务教育劳动课程标准》按日常生活、生产和服务性劳动组织十个任务群。制作一批书签，能把传统工艺与质量检查联系起来。' },
  ],
} satisfies Pack

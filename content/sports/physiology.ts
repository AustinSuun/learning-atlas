import type { Lesson } from '../../src/model'

export const physiology: Lesson[] = [
  {
    id: 'sports-met', subject: 'sports', stage: '大学', unit: '运动生理与运动测量',
    title: "把活动强度与持续时间合成代谢当量分钟", aliases: ["代谢当量", "MET", "MET分钟", "活动量"], needs: ["sports-fitt", "math-multiply"], minutes: 6,
    hook: "一项活动更费力，另一项持续更久，研究表怎样同时保留这两个因素？",
    body: "代谢当量 MET 表示活动代谢率是约定静息水平的多少倍。把时间画在横轴，每一段画成一块长方形，宽是持续分钟数，高是这一段的 MET 值。面积就是这段的 MET·分钟。强度改变就另画一块，最后把面积相加。这里只汇总虚构成人记录，不能当成某个人的热量消耗或儿童活动目标。",
    example: "甲用 3 MET 持续 20 分钟，面积为 3×20＝60 MET·分钟。乙用 6 MET 持续 10 分钟，面积为 6×10＝60 MET·分钟。乙的长方形高度加倍，宽度减半，面积没有变。若两段先后发生，合起来是 120 MET·分钟。",
    quiz: ["虚构成人活动记录中，先有一段 4 MET 的活动持续 15 分钟，另有 2 MET 的活动 10 分钟。分段用强度乘分钟数再合计，得到多少？", "80 MET·分钟", "150 MET·分钟", "6 MET·分钟", "前段为 4×15＝60 MET·分钟，后段为 2×10＝20 MET·分钟，合计 80 MET·分钟。把强度之和 6 乘以总时长 25，会把两种强度都算满 25 分钟。只写 6 又没有计入时长。"],
    refs: [
      ["sports-ref-activity", "1.3 Metabolic Equivalents · 代谢当量", "https://open.lib.umn.edu/physicalactivity/chapter/1-3-measures-of-physical-activity/"],
      ["sports-ref-compendium", "Compendium of Physical Activities · Metabolic Equivalent", "https://pacompendium.com/"],
      ["sports-ref-compendium", "成人活动分类与 MET 索引"],
    ],
  },
  {
    id: 'sports-load', subject: 'sports', stage: '大学', unit: '运动生理与运动测量',
    title: "给两次课算整堂课的主观负荷", aliases: ["运动训练", "训练负荷", "session-RPE", "内部负荷"], needs: ["sports-effort", "sports-fitt", "math-multiply"], minutes: 6,
    hook: "一堂课最累的五分钟，能直接代表这堂课的用力程度吗？",
    body: "一种整堂课的记录方法，是在约定时点请本人用同一套 0 到 10 的量表，回顾整次活动有多费力。把这次的评分乘以活动分钟数，得到一个用于比较记录的负荷值，单位写作“任意单位”。最累一刻的评分只指一个片段，不能替代整堂评分。仅凭这项负荷值也不能决定个人训练量。",
    example: "模拟课甲持续 35 分钟，整堂评分 4，负荷为 35×4＝140 任意单位。乙持续 20 分钟，整堂评分 5，负荷为 20×5＝100 任意单位。乙的整堂评分高一分，但时间短了 15 分钟，所以按乘积比较，乙的负荷反而更小。",
    quiz: ["虚构记录中活动持续 40 分钟，整堂评分 3，最累时评分 7。按整堂主观用力评分乘以活动分钟数的口径，负荷记多少？", "120 任意单位", "280 任意单位", "43 任意单位", "整堂评分 3 乘以 40 分钟得 120。280 用了峰值代替整次感受，43 则把不同量简单相加了。"],
    refs: [
      ["sports-ref-session-rpe", "Session-RPE method: rationale · 整次评分、时长和任意单位"],
      ["sports-ref-activity", "1.3 Rating of Perceived Exertion · 主观用力感受", "https://open.lib.umn.edu/physicalactivity/chapter/1-3-measures-of-physical-activity/"],
    ],
  },
  {
    id: 'sports-same', subject: 'sports', stage: '大学', unit: '运动生理与运动测量',
    title: "完成量和内部反应为什么要分列", aliases: ["内部负荷", "外部负荷", "运动监控", "运动训练学"], needs: ["sports-load", "sports-heart", "sports-sensor"], minutes: 6,
    hook: "两个人用同样的时间完成同样的路线，就可以把第二个人的心率和评分也照抄过去吗？",
    body: "外部负荷描述完成了什么，例如距离、速度、器材输出功率。内部负荷描述个体对活动的反应，可以用心率或主观用力等信息观察。比较时先核对任务和记录条件，不能由外部完成量直接替人填上感受。",
    example: "两位同学都用 10 分钟完成 2 千米，平均每千米 5 分钟。甲的记录另有整堂用力评分 4，乙这一格空白。如果给乙也填 4，相当于假设配速决定个人感受。没有乙的实际评分，应保留空白并注明未记录。",
    quiz: ["同一段活动只保留了 2 千米和 12 分钟。若要补一项内部反应记录，应加入什么？", "同一次活动的整堂主观用力评分", "用现有数据算出的每公里配速", "按原路线画出的距离图", "评分来自个体对任务的感受。配速和路线仍在描述外部任务，无法代替内部反应。感受必须来源于本人记录。"],
    refs: [
      ["sports-ref-session-rpe", "Session-RPE method · 内部负荷指标与客观记录的比较"],
      ["sports-ref-activity", "1.3 Measures of Physical Activity · 心率、评分、设备", "https://open.lib.umn.edu/physicalactivity/chapter/1-3-measures-of-physical-activity/"],
    ],
  },
  {
    id: 'sports-muscle', subject: 'sports', stage: '大学', unit: '运动生理与运动测量',
    title: "读懂等长、向心和离心三种肌肉活动", aliases: ["运动解剖", "肌肉收缩", "离心收缩", "向心收缩", "等长收缩"], needs: ["medicine-pull"], minutes: 6,
    hook: "在动画里慢慢放下杯子，原先提起它的屈肘肌群就完全不用力了吗？",
    body: "要判断一段动作，先确认在跟踪哪一块肌肉，以及这段时间里它是否主动产生张力。再按时间顺序看它的整体长度。在发力的前提下，长度近似不变称等长活动，缩短称向心活动，被拉长称离心活动。若只看到关节在动，却不知道目标肌肉是否发力，不能单凭方向替它分类。",
    example: "动画标明屈肘肌群一直在发力。提杯时肌群缩短，属于向心。把杯停住时长度近似不变，属于等长。放杯时，若完全松开，杯子会在重力作用下加快下落。图中它却缓缓下降，屈肘肌群在控制下降时仍有张力，长度逐渐增加，属于离心。",
    quiz: ["动画标明目标肌群正在主动发力，同时其整体长度由短变长。这段属于什么？", "离心活动", "向心活动", "等长活动", "先确认有张力，再看长度是否增加。向心时长度缩短，等长时近似不变。仅看手往哪边移动还不能确定所有肌肉的活动方式。"],
    refs: [
      ["biology-anatomy", "10.4 神经系统控制肌肉张力 · 等长和等张收缩", "https://openstax.org/books/anatomy-and-physiology-2e/pages/10-4-nervous-system-control-of-muscle-tension"],
      ["sports-ref-motion", "第 49 章 · Body Levers · 肌肉、关节和运动范围", "https://openoregon.pressbooks.pub/bodyphysics/chapter/body-levers/"],
      ["biology-anatomy", "11.1 骨骼肌的配合与杠杆", "https://openstax.org/books/anatomy-and-physiology-2e/pages/11-1-interactions-of-skeletal-muscles-their-fascicle-arrangement-and-their-lever-systems"],
    ],
  },
  {
    id: 'sports-energy', subject: 'sports', stage: '大学', unit: '运动生理与运动测量',
    title: "短跑和长跑的供能会突然换挡吗", aliases: ["运动生理", "ATP", "有氧", "无氧", "能量系统"], needs: ["biology-respiration", "sports-endurance"], minutes: 6,
    hook: "短跑也在呼吸，为什么还有“无氧供能”这个说法？",
    body: "肌肉收缩直接使用三磷酸腺苷，简称 ATP。已经储存的 ATP 有限，需要不断补充。磷酸肌酸、糖酵解和有氧代谢等供能途径，补充的速度和能持续的时间不同，也可以同时参与。活动强度或时长变了，各自贡献的份额也会变。“无氧”描述某些供能步骤不直接用氧，不表示人停止呼吸。",
    example: "一张虚构分色图把起跑和持续跑分别画成三色条。起跑段快速补充 ATP 的路径占比较大，持续跑段有氧代谢的份额上升，两段仍能看见多种颜色。",
    quiz: ["有人画一张短跑图，写“只要无氧途径贡献大，全程就没有有氧供能”。怎样改更准确？", "多条途径共同供能，贡献比例随任务改变", "三条途径共同供能意味着每条各占三分之一", "先由无氧途径单独供能，结束后再轮到有氧", "“占比较大”没有排除其他途径，多条途径同时贡献也不要求均分。把它们画成依次开关会抹去同时供能的部分。"],
    refs: [
      ["biology-anatomy", "10.3 肌纤维收缩 · ATP 与能量来源", "https://openstax.org/books/anatomy-and-physiology-2e/pages/10-3-muscle-fiber-contraction-and-relaxation"],
      ["sports-ref-activity", "3.5 Carbohydrates · 有氧和无氧活动中的供能", "https://open.lib.umn.edu/physicalactivity/chapter/3-5-nutrition-for-physical-activity/"],
    ],
  },
  {
    id: 'sports-cooling', subject: 'sports', stage: '大学', unit: '运动生理与运动测量',
    title: "用蒸发量解释运动中的散热", aliases: ["运动环境", "汗液", "蒸发散热", "热平衡"], needs: ["biology-feedback", "physics-latent"], minutes: 6,
    hook: "两张运动记录都写出汗 100 克，为什么散掉的热量不一定相同？",
    body: "汗液蒸发会带走热量，滴落和留在衣物上的部分不能按已从皮肤蒸发计算。简化模型中，从皮肤蒸发的质量乘每克汽化需要的热量，可估算这条途径的散热。其他散热途径另计。",
    example: "教学模型设每克汗从皮肤蒸发带走 2.4 千焦。两次各分泌 100 克，甲有 65 克从皮肤蒸发，散热 65×2.4＝156 千焦。乙蒸发 40 克，散热 40×2.4＝96 千焦。两者相差 60 千焦，恰好等于多蒸发的 25 克乘以 2.4 千焦每克。这里只估算皮肤蒸发散热。",
    quiz: ["模型中共分泌 60 克汗，其中 15 克滴落，其余都从皮肤蒸发。按每克蒸发带走 2.4 千焦计算，蒸发带走多少热？", "108 千焦", "144 千焦", "36 千焦", "参与蒸发的有 60－15＝45 克，45 × 2.4＝108 千焦。144 把全部汗都算作蒸发，36 反而用了滴落的部分。"],
    refs: [
      ["biology-anatomy", "24.6 能量与热量平衡 · 蒸发散热", "https://openstax.org/books/anatomy-and-physiology-2e/pages/24-6-energy-and-heat-balance"],
      ["sports-ref-motion", "第 97 章 · Sweating、Latent Heats", "https://openoregon.pressbooks.pub/bodyphysics/chapter/1083/"],
    ],
  },
  {
    id: 'sports-rubric', subject: 'sports', stage: '大学', unit: '运动生理与运动测量',
    title: "让两位观察者按同一条规则计分", aliases: ["体育教育", "评分一致性", "信度", "动作观察"], needs: ["sports-goal"], minutes: 6,
    hook: "同一段传球录像，两位观察者都记“成功八次”，就代表他们判断完全一致吗？",
    body: "先约定每次尝试的起止、成功条件与边界情况。再把两人独立记录按尝试编号配对，逐次比较。简单一致率等于同判次数除以总次数。它还没校正偶然一致，也不能保证标准本身选得对。",
    example: "把四次尝试按编号对齐。甲记“中、中、失、失”，乙记“中、失、中、失”。逐列比对，得到“同、异、异、同”。第 1 次两人都判中，第 4 次两人都判失，均应计入分子，所以一致率为 2÷4＝50%。只比较两人各有两次命中，就会漏掉中间两次分歧。",
    quiz: ["五次传球按相同顺序记录，甲判“中、失、中、中、失”，乙判“中、失、失、中、中”。按同判次数占全部尝试的比例计算，简单一致率是多少？", "60%", "100%", "40%", "第 1、2、4 次同判，共 3 ÷ 5＝60%。总命中数相同不代表逐次一致，40% 对应的是不同判的比例。"],
    refs: [
      ["sports-ref-interrater", "Percent agreement · 逐项计算一致率"],
      ["sports-ref-measurement", "4.2 Interrater Reliability · 评分者之间的一致性"],
      ["sports-ref-shape", "2.8.18 · 围绕动作关键要素观察"],
    ],
  },
]

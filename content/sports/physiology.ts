import type { Lesson } from '../../src/model'

export const physiology: Lesson[] = [
  {
    id: 'sports-met', subject: 'sports', stage: '大学', unit: '运动生理与运动测量',
    title: "把活动强度与持续时间合成代谢当量分钟", aliases: ["代谢当量", "MET", "MET分钟", "活动量"], needs: ["sports-fitt", "math-multiply"], minutes: 6,
    hook: "一项活动更费力，另一项持续更久，研究表怎样同时保留这两个因素？",
    body: "代谢当量 MET 表示活动代谢率相对约定静息水平的倍数。以 MET 乘持续分钟数得到 MET·分钟，常用于汇总活动量。这里用虚构的成人活动记录，数值不代表个人实际热量，也不能直接套给儿童。",
    example: "模拟数据用 3 MET 表示活动甲，持续 20 分钟，合 60 MET·分钟。活动乙为 6 MET，持续 10 分钟，也合 60 MET·分钟。总量相同，强度和时长仍各不相同。",
    quiz: ["教学记录把 4 MET 的活动记了 15 分钟，另有 2 MET 的活动 10 分钟。合计多少？", "80 MET·分钟", "150 MET·分钟", "6 MET·分钟", "先分段算 4 × 15 与 2 × 10，再相加。把两个强度先相加再乘总时间，会把每个强度都错配给整段时间。6 只相加了强度。"],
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
    body: "一种简便记录方法把同一套 0 到 10 的整堂课主观用力评分乘以活动分钟数，结果写作任意单位。评分针对整次活动，不能偷偷换成最高瞬间评分。这个数适合看记录变化，无法单独决定个人训练量。",
    example: "模拟记录 A 为 30 分钟、整堂评分 4，负荷 120 任意单位。B 为 20 分钟、整堂评分 5，负荷 100。尽管 B 的主观强度高一些，A 的时长让乘积更大。",
    quiz: ["活动持续 40 分钟，整堂评分 3，最累时评分 7。按整堂课方法，负荷记多少？", "120 任意单位", "280 任意单位", "43 任意单位", "整堂评分 3 乘以 40 分钟得 120。280 用了峰值代替整次感受，43 则把不同量简单相加了。"],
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
    example: "同一人两次完成同一段模拟骑行，外部记录都是 15 分钟、平均 90 瓦，整次评分分别为 3 和 5。可以写成“相同记录功率和时长下，第二次自评更费力”，原因仍需核查。",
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
    body: "讨论同一块正在产生张力的肌肉。整体长度近似不变叫等长活动，发力时缩短称向心活动，发力同时被拉长称离心活动。判断要写清肌肉对象和动作阶段，发力并不总伴随缩短。",
    example: "简化动画只看屈肘肌群。屈肘提杯时它发力缩短，停住杯子时长度近似不变，控制杯子缓慢下降时它仍发力但逐渐拉长。三段按顺序记向心、等长、离心。",
    quiz: ["同一模型明确标着“目标肌群仍有张力，长度由短变长”。这段属于什么？", "离心活动", "向心活动", "等长活动", "先确认有张力，再看长度是否增加。向心时长度缩短，等长时近似不变。仅看手往哪边移动还不能确定所有肌肉的活动方式。"],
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
    body: "肌肉收缩直接使用 ATP。储存的 ATP 有限，磷酸肌酸、糖酵解和有氧代谢等途径帮助补充。它们可以同时贡献，速度和可持续时间不同。强度和时长改变时，变的是各途径贡献比例。有些供能步骤不直接使用氧，并不表示人停止呼吸。",
    example: "一张虚构分色图把起跑和持续跑分别画成三色条。起跑段快速补充 ATP 的路径占比较大，持续跑段有氧代谢的份额上升，两段仍能看见多种颜色。",
    quiz: ["有人画一张短跑图，写“只要无氧途径贡献大，全程就没有有氧供能”。怎样改更准确？", "多条途径共同供能，贡献比例随任务改变", "所有途径始终平均分配", "无氧供能意味着运动员没有呼吸", "“占比较大”没有排除其他途径，也没有理由把份额均分。无氧描述的是代谢反应对氧的直接需求，不能代替呼吸状态。"],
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
    example: "模型假设每克汗从皮肤蒸发带走约 2.4 千焦。两次各分泌 100 克，甲有 70 克从皮肤蒸发，乙只有 40 克。相应为 168 与 96 千焦，仅表示模型中的蒸发散热。",
    quiz: ["另一段模型共分泌 60 克汗，其中 15 克滴落，其余都从皮肤蒸发。按每克 2.4 千焦，估算蒸发带走多少热？", "108 千焦", "144 千焦", "36 千焦", "参与蒸发的有 60－15＝45 克，45 × 2.4＝108 千焦。144 把全部汗都算作蒸发，36 反而用了滴落的部分。"],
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
    example: "四次结果，甲记“中、中、失、失”，乙记“中、失、中、失”。两人总命中都是两次，却只有第 1、4 次判得相同，一致率为 2 ÷ 4＝50%。",
    quiz: ["五次结果，甲记“中、失、中、中、失”，乙记“中、失、失、中、中”。简单一致率是多少？", "60%", "100%", "40%", "第 1、2、4 次同判，共 3 ÷ 5＝60%。总命中数相同不代表逐次一致，40% 对应的是不同判的比例。"],
    refs: [
      ["sports-ref-interrater", "Percent agreement · 逐项计算一致率"],
      ["sports-ref-measurement", "4.2 Interrater Reliability · 评分者之间的一致性"],
      ["sports-ref-shape", "2.8.18 · 围绕动作关键要素观察"],
    ],
  },
]

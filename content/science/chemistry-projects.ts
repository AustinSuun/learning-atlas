import type { Goal } from '../../src/model'

export const chemistryProjects: Goal[] = [
  {
    id: 'chemistry-goal-stir', subject: 'chemistry', title: '用两杯糖水分清溶得快和溶得多',
    description: '在大人陪伴下记录两次观察，从看得见的变化判断哪些结论站得住。',
    targets: ['chemistry-wash'],
    task: '按课中方法准备两杯等量常温水，白糖用量相同，只有甲杯轻轻搅动。各画两个时刻的杯底，写出哪杯先看不见糖粒。若两杯最后都看不见糖粒，说明为什么还不能判断哪杯最多能溶多少糖。观察用水不喝。',
  },
  {
    id: 'chemistry-goal-water-label', subject: 'chemistry', title: '核对一张“过滤等于纯水”的宣传图',
    description: '先辨认图里含几种物质，再判断哪些成分能被普通过滤除去。',
    targets: ['chemistry-haze', 'chemistry-class'],
    task: '画一杯含泥沙和溶解食盐的水，再画普通过滤后的滤液。给第二幅图加上肉眼看不见的溶解盐标记，判断它依旧属于混合物。把“过滤后就是纯水”改写成只描述能确认的变化，不能用清澈程度判断饮用安全。',
  },
  {
    id: 'chemistry-goal-sign', subject: 'chemistry', title: '为纸面教室图标注两处防火提醒',
    description: '把可燃物堆积和设备散热受阻分开解释，练习明确告示所针对的条件。',
    targets: ['chemistry-combustion'],
    task: '在纸上画两处假想情景。一处是热源旁堆着废纸，另一处是设备散热口被遮挡。给每处写一条提醒，分别圈出“减少可燃物”和“防止温度过高”。只读图，不接触设备或火源。发现现实隐患时应远离并告知老师。',
  },
  {
    id: 'chemistry-goal-metal', subject: 'chemistry', title: '从金属置换记录还原活动性顺序',
    description: '把每一条已知的比较关系画成箭头，再检查证据够不够排出所有名次。',
    targets: ['chemistry-metal'],
    task: '只读题给记录。设在适用金属活动性顺序的条件下，甲能置换出乙，乙能置换出丙，丁也能置换出丙。画出从较活泼到较不活泼的箭头。写两种都符合记录的顺序，例如甲乙丁丙和丁甲乙丙，再指出乙和丁之间缺少哪项证据。',
  },
  {
    id: 'chemistry-goal-cup', subject: 'chemistry', title: '算一次性杯和耐用杯用到第几次才有差别',
    description: '把一次性制造排放分摊到实际使用次数，写清模型省略了哪些环节。',
    targets: ['chemistry-reuse'],
    task: '假设一次性杯每只排放 5 个单位。耐用杯制作排放 60 个单位，每次清洗排放 2 个单位。列出 10、20、30 次使用的总排放，核对第 20 次两者相同，超过 20 次时耐用杯较低。再补充真实比较还需了解的两项数据。',
  },
  {
    id: 'chemistry-goal-column', subject: 'chemistry', title: '为周期表上缺失的离子卡片补符号',
    description: '用同一主族的常见离子电荷作预测，再用电中性检验化学式。',
    targets: ['chemistry-periodic', 'chemistry-salt'],
    task: '已知锂和钠都在第 1 族，氯和溴都在第 17 族，常见离子有 Na⁺ 和 Cl⁻。先预测锂、溴常形成的简单离子，再按电中性写溴化锂和溴化镁的化学式，已知镁离子为 Mg²⁺。核对 LiBr、MgBr₂，并注明预测仅适用于题给常见离子。',
  },
  {
    id: 'chemistry-goal-mass-report', subject: 'chemistry', title: '检查一份产率报告有没有把杂质算进去',
    description: '先从反应质量比找出理论上限，再按样品纯度核对实际产量。',
    targets: ['chemistry-react-mass', 'chemistry-yield'],
    task: '纸上模型 CaCO₃ → CaO + CO₂ 的质量比为 100 比 56 比 44，原料含 50 克纯 CaCO₃。报告说收集了 27 克样品，其中 CaO 占 14/15。先核对理论上限 28 克，再算实际目标物 25.2 克，产率为 90%。指出直接用 27 ÷ 28 会高估的原因。',
  },
  {
    id: 'chemistry-goal-gas-count', subject: 'chemistry', title: '为两张气体体积图补齐温度和压强条件',
    description: '判断什么时候能将气体体积比换成粒子数比，什么时候还要考虑压强。',
    targets: ['chemistry-volume-gas'],
    task: '两张模型图里，理想气体甲为 3 升、乙为 6 升。先设两者同温同压，标出粒子数之比为 1 比 2。再保持温度和两边各自的体积，改设甲的绝对压强为乙的两倍。用 PV 之比核对这次粒子数相同。',
  },
  {
    id: 'chemistry-goal-plastic', subject: 'chemistry', title: '用组成数据检查聚乙烯链的图注',
    description: '比较最简式与指定的重复单元，说明两者为什么会有不同下标。',
    targets: ['chemistry-empirical', 'chemistry-polymer'],
    task: '忽略端基。给定一份聚乙烯模型仅含碳 24 克、氢 4 克，取相对原子质量 12 和 1。先算最简原子数比 1 比 2，写出 CH₂。再圈出图中指定的 —CH₂—CH₂— 单元，验算连续 5 个单元含 10 个碳和 20 个氢。说明为什么最简式不能告诉你整条链有多长。',
  },
]

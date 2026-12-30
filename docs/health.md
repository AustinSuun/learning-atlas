# 医学与健康、体育与运动科学编课说明

课程入口在 [医学与健康](../content/medicine/index.ts) 和 [体育与运动科学](../content/sports/index.ts)。每个包由独立短课、目标挑战、学科发展脉络和编研书目组成。每节课从一个生活问题出发，示范一个判断过程，再换材料让学习者独立作答。题目解析指向具体事实或数值，页面可以重排选项。

## 范围与年龄

| 课程包 | 学前 | 小学 | 初中 | 高中 | 大学 | 短课 | 目标 | 脉络 | 新增资料条目 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 医学与健康 | 1 | 8 | 13 | 10 | 23 | 55 | 24 | 8 | 46 |
| 体育与运动科学 | 3 | 21 | 16 | 10 | 16 | 66 | 25 | 9 | 27 |

按六三学制和先修知识估计起始年级。年级范围是建议入口，一节课可以同时出现在相邻年级的筛选中。下表按筛选口径计，不能跨列相加。学前由成人陪伴，沿用全站约 3–6 岁的年龄提示。学段和年级不构成学习门槛。

| 课程包 | 一 | 二 | 三 | 四 | 五 | 六 | 七 | 八 | 九 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 医学与健康 | 2 | 2 | 5 | 5 | 1 | 1 | 10 | 2 | 1 |
| 体育与运动科学 | 3 | 3 | 11 | 11 | 7 | 7 | 9 | 5 | 2 |

短课时间用于阅读、理解例子与自测。绘图、合作观察和目标作品需另留时间。医学题使用模型、匿名虚构表格和纸卡，不提供诊断、治疗、选药、剂量、个体营养处方或实验流程。体育题以读图、规则判断和模拟数据为主，水域、接力、受力等内容仅作课堂分析。运动技能掌握和安全实作需要有资质的人员在合适场地观察。

## 医学门类的入口

按 [本科专业目录](../content/catalog/majors.json) 的 11 个医学专业类选取概念入门任务。下表对应 [医学目标](../content/medicine/paths.ts)，范围到能读懂资料、核对条件和解释结论，不代表专业培养方案覆盖率。

| 专业类 | 目标 ID | 验收要点 |
| --- | --- | --- |
| 1001 基础医学类 | `medicine-goal-renal` | 画出滤过、分泌与重吸收方向，核对物质收支 |
| 1002 临床医学类 | `medicine-goal-study` | 写清研究人群、做法、对照与结局，分清抽样和分配 |
| 1003 口腔医学类 | `medicine-goal-tooth` | 从形态说明分工，按层次标牙冠切面 |
| 1004 公共卫生与预防医学类 | `medicine-goal-public` | 找到服务障碍和抽样遗漏，给出可核查的改进办法 |
| 1005 中医学类 | `medicine-goal-history` | 区分文献记载、普及程度与效果证据 |
| 1006 中西医结合类 | `medicine-goal-combine` | 列出共同项目、增设项目和时间差，限定比较结论 |
| 1007 药学类 | `medicine-goal-pharmacy` | 区分标签身份、药动学与药效学问题、研究阶段 |
| 1008 中药学类 | `medicine-goal-herbs` | 分栏记录来源、部位、材料形式和未知项 |
| 1009 法医学类 | `medicine-goal-trace` | 用空文件袋模拟材料核对，标出编号和交接缺口 |
| 1010 医学技术类 | `medicine-goal-imaging` | 用球体和均匀介质模型解释断面、回波深度 |
| 1011 护理学类 | `medicine-goal-communicate` | 区分原话与事实，设计复述问题和交接确认 |

## 体育学类的入口

[体育目标](../content/sports/paths.ts)覆盖个人空间、基本动作、体能、田径、球类、节奏组合、传统体育、安全与合作。学习者可从以下几条路径进入 0402 体育学类。

- 体育教育可从 `sports-goal-lesson` 与 `sports-goal-rubric` 入手。先区分全班课时与个人练习时长，再检查观察者逐次记录的一致率。
- 运动训练可从 `sports-goal-race` 与 `sports-goal-load` 入手。先恢复分段时间，再比较同一份活动记录的时长、强度和主观负荷。
- 运动人体科学可从 `sports-goal-frame`、`sports-goal-posture` 与 `sports-goal-work` 入手。先核对帧间隔、支撑面和力臂，再算器材外功与人体能量转换。
- 社会体育、融合体育与传统体育分别用社团再参与率、保留目标的规则调整和太极拳影像解说练习。文化背景与动作观察分开取证。

## 核对依据

- [3–6 岁儿童学习与发展指南](https://www.moe.gov.cn/srcsite/A06/s3327/201210/t20121009_143254.html)中的健康、艺术领域用于设计陪伴活动。[义务教育体育与健康课程标准](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582362336303.pdf#page=18)正文第 11、13、19、26 页起分别为基本运动技能、体能、健康教育、专项运动技能。PDF 页序为印刷页加 7。
- [高中体育与健康课标](https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html)采用 2017 年版 2020 年修订的第 16 号文件。正文第 14–17 页定位体能和健康教育，第 19、27、33、45、51 页涉及专项内容，第 76、79 页涉及个人练习密度。
- [中国营养学会平衡膳食八准则](http://dg.cnsoc.org/article/04/J4-AsD_DR3OLQMnHG0-jZA.html)当前仅提供 HTTP，另有[联合国粮农组织的中国指南条目](https://www.fao.org/nutrition/education/food-dietary-guidelines/regions/countries/china/en/)。参考值百分比、质量百分比、食盐当量和实际加盐量按不同分母或概念分别处理。
- 解剖与生理沿用 [OpenStax Anatomy and Physiology 2e](https://openstax.org/books/anatomy-and-physiology-2e/pages/preface)。研究设计对读 [Foundations of Epidemiology](https://open.oregonstate.education/epidemiology/) 和 [Cochrane Handbook 6.5](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current)。法医学示例只取材料身份与保管记录概念，所列境外资料不能推出中国个案的法律结论。
- 接力规则按[世界田联规则库](https://www.worldathletics.org/en/organisation/documents/book-of-rules)于 2026 年 12 月 3 日列出的[合订本](https://images.worldathletics.org/image/private/fl_attachment/prd/jt5i23rf3xtdgeoijksh.pdf#page=90)核对。C2.1 第 24.3、24.7 条明确 4×100 米接力交接区长 30 米，判断交接位置看整根接力棒。学校自定的时间窗题只练习区间重叠。
- 活动记录对读 [A Guide to Physical Activity](https://open.lib.umn.edu/physicalactivity/) 第 1.3、1.7、1.8 节与 [Haddad 等的综述](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2017.00612/full)。成人代谢当量与整次主观负荷有不同单位，不互换为个人训练建议。

## 发展脉络与复核

医学事件可核对诺贝尔奖官网的 [1904 年消化生理](https://www.nobelprize.org/prizes/medicine/1904/summary/)、[1924 年心电图](https://www.nobelprize.org/prizes/medicine/1924/summary/)、[1932 年神经元](https://www.nobelprize.org/prizes/medicine/1932/summary/)、[1961 年听觉机制](https://www.nobelprize.org/prizes/medicine/1961/summary/)、[1979 年断层成像](https://www.nobelprize.org/prizes/medicine/1979/summary/)、[2017 年昼夜节律](https://www.nobelprize.org/prizes/medicine/2017/summary/)与[世卫组织的历史](https://www.who.int/zh/about/history)。获奖年份只标识相关成果获奖的时间。

体育事件可核对 [IFAB 规则沿革](https://www.theifab.com/background/)、[国际排联历史](https://www.fivb.com/volleyball/the-game/history/)与[计分说明](https://www.fivb.com/volleyball/the-game/basic-rules/)、[国际残奥委员会历史](https://www.paralympic.org/ipc/history)、[活动汇编沿革](https://pacompendium.com/)和[联合国教科文组织太极拳名录](https://ich.unesco.org/en/RL/taijiquan-00424)。规则链接可能随赛季更新，改版时应回查相应条款、例题和目标答案。

全站先修图中每节短课都能由至少一个本学科目标抵达。两包合计 299 处引用，单课至少两项不同资料，每处都标有节、条款或主题。共用已有的儿童发展指南、大学物理与解剖生理资料，未将它们重复计入新增书目。建议年级、预计时长和自测难度还需结合真实课堂试用校正。

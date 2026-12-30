# 本科专业与入门课程

[专业目录](../content/catalog/majors.json)沿用[教育部《普通高等学校本科专业目录（2026 年）》](https://www.moe.gov.cn/srcsite/A08/moe_1034/s3882/202604/t20260427_1434931.html)的名称、代码及分类。目录收录 13 个门类、92 个专业类、883 种专业。出处和版本校验见[目录说明](./catalog.md)。

[专业类索引](../content/majors/index.ts)中的介绍、问题和推荐由本站编写，供学生尝试一个专业问题或补充起步基础。教育部目录只提供分类信息。各校的培养目标、必修课程、实验实习要求和职业资格条件要另外查证。

## 怎样选课

输入专业名或原始代码后，可以先体验该专业的独立任务。例如，选择人工智能（080717T）后，要选出一条分类规则，再用新样本复核。它用到训练、独立验证和精确率等知识。电子信息类的共同问题是另一条入口，帮助比较同类专业使用的基础方法。

全部 883 个专业各有一项任务，记录在 [tracks.ts](../content/majors/tracks.ts) 汇总的 14 个分科文件中。每项用 1 至 4 个现有知识点作终点。[school.ts](../content/school.ts) 按目录原始代码匹配任务，保留名称和代码，并生成可分享的路径。每条路径都复用同一套先修和本地进度规则。没有开设完整专业课的方向，只展示任务实际涉及的技能。专业任务与下表专业类的推荐分开统计。

先读问题，尝试写下自己的答案或缺少的条件。推荐条目可以单独打开。需要补习时，由[学习路径](../src/graph.ts)沿知识点的先修关系回溯。推荐顺序只体现阅读建议，不会在课程间增加先修要求。

| 专业类 | 入门问题 | 可以怎样学 |
| --- | --- | --- |
| 历史学类 `0601` | 两篇文章写了同一个通车日期，能直接采信吗？ | 先追查来源，再对照计划公告和缺页日志，写清能确认到哪一天。 |
| 交通运输类 `0818` | 两条线每小时班次相同，等车时间也相同吗？ | 先算发车间隔，再按时长加权，比较两张时刻表。 |
| 临床医学类 `1002` | 动画播放次数能代表学会的人数吗？ | 借健康教育案例学习评价研究，区分过程指标和真正关心的结果。 |
| 交叉学科 `14` | 林地储碳能抵消校园今年的排放吗？ | 用地球科学和林学检查碳存量、年度变化及核算范围。 |

医学、公安和高风险工程方向优先选取虚构记录、基础科学、职业伦理与公共责任问题。相关练习只用于学习判断证据和表达结论，实际诊疗、鉴定与工程审查由具有相应资格的专业人员负责。

## 目录和课程怎样对应

- 从 `bridges[item.groupCode || item.categoryCode]` 读取建议。保留代码的字符串形式和前导零，按目录中的实际字段查找。交叉学科的 15 个专业没有单列专业类，共用门类键 `14`。碳中和案例只代表其中一个方向。
- 每个入口有 `focus`、`question` 与 `picks`。后者含 2 至 4 对 `[目标或知识点 ID, 选择理由]`，当前每组 3 对。标题、学科与先修关系从课程图中读取，避免课程更名后出现两套文本。
- 更新目录时逐项核对新旧专业类。出现其他无专业类的门类时，单独审查并编写新入口。换课时先读目标任务、课内例子和假设，再同步调整问题与理由。同一专业类下的不同专业共享一个切入点，不能用专业总数推算完整课程数量。

## 本地复核

2026 年 12 月 30 日，从[课程总入口](../content/index.ts)核对 93 个入口的 279 条推荐。其中 88 条指向学习目标，191 条指向知识点。去重后共有 275 个目标或知识点，涉及 27 个学科。全部引用都能生成包含相应终点的学习路径，路径中的每项先修都排在使用它的知识点之前。

在项目根目录安装依赖后，可在 PowerShell 运行以下检查。它直接核对目录与当前课程图，无需启动网页。

```powershell
@'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { content } from './content/index.ts'
import { bridges } from './content/majors/index.ts'
import { createGraph, endpoints } from './src/graph.ts'

const { items } = JSON.parse(readFileSync('content/catalog/majors.json', 'utf8'))
const codes = new Set(items.map(x => x.groupCode || x.categoryCode))
assert.deepEqual(Object.keys(bridges).sort(), [...codes].sort())
const graph = createGraph(content)
let picks = 0, goals = 0
const ids = new Set(), subjects = new Set()
for (const [code, entry] of Object.entries(bridges)) {
  assert.match(code, /^(?:\d{4}|14)$/)
  assert.ok(entry.focus.trim() && entry.question.endsWith('\uFF1F'))
  assert.ok(entry.picks.length >= 2 && entry.picks.length <= 4)
  assert.equal(new Set(entry.picks.map(([id]) => id)).size, entry.picks.length)
  for (const [id, reason] of entry.picks) {
    const target = graph.ends.get(id)
    assert.ok(target && reason.trim(), code + ' ' + id)
    const done = new Set()
    for (const lesson of graph.plan(target).pending) {
      assert.ok(lesson.needs.every(k => done.has(k)), lesson.id)
      done.add(lesson.id)
    }
    assert.ok(endpoints(target).every(k => done.has(k)), id)
    ids.add(id)
    subjects.add(target.subject)
    if ('targets' in target) goals++
    picks++
  }
}
console.log({ groups: codes.size, picks, goals, lessons: picks - goals,
              distinct: ids.size, subjects: subjects.size })
'@ | node --import tsx --input-type=module
```

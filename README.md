# 超省学习通

[打开在线学校](https://austinsuun.github.io/learning-atlas/) · [小学数学科技树](https://austinsuun.github.io/learning-atlas/#/map/math?tab=graph&stage=小学) · [本科专业目录](https://austinsuun.github.io/learning-atlas/#/campus/university) · [设计方案](docs/design.md)

从「我想做成什么」倒推「我还需要学什么」。在科技树里选中知识点，沿着必要的前置关系补基础。已经会的部分可以跳过。每一步都有原创讲解、例子、换情境的自测和解析。

![一年级数学的多列依赖、分叉和汇合](docs/images/math-tree.png)

## 先试一条路径

| 我想学会 | 可以先试什么 |
| --- | --- |
| [用凑十法做进位加法](https://austinsuun.github.io/learning-atlas/#/learn/math-carry) | 移动两颗珠子，把 8 凑到 10，看看总数为什么不变。 |
| [算清开店卖多少杯才回本](https://austinsuun.github.io/learning-atlas/#/plan/economics-breakeven) | 调整售价和单位成本，比较不同情形下的保本销量。 |
| [弄懂大模型怎样生成文字](https://austinsuun.github.io/learning-atlas/#/plan/cs-generate) | 观察词元的抽样过程，换一个前文，再看下一步的候选。 |
| [判断一段史料是否可信](https://austinsuun.github.io/learning-atlas/#/plan/history-check) | 判断两条记录是否互相独立，写清证据能支持的结论。 |
| [体验人工智能专业](https://austinsuun.github.io/learning-atlas/#/campus/university?major=080717T) | 从数据中选出分类规则，再用未参与选择的样本检查效果。 |

按 **Ctrl / ⌘ + K** 搜索问题、知识点或专业。地图可按学段和年级查看，也可以切到列表按主题和单元学习，或从学科脉络中找到一个方法的来历。箭头从基础指向进阶。年级决定展示位置，先修关系由课程内容决定。

在学习路径里点「设定起点」，可以只在这一条路径跳过基础。「测测基础」最多出三道题，优先检查影响后续最多的步骤。自评、答题与完成挑战分别记录。点「整理问题，去问 AI」可以把目标、例子和具体疑问复制到常用工具。

![课堂里的凑十法可操作练习](docs/images/carry.png)

## 目前能学什么

| 范围 | 内容 |
| --- | --- |
| 知识地图 | 32 门学科，2,876 节短课，4,184 条直接先修关系，274 个学科发展节点 |
| 学段 | 幼儿园 97 节、小学 492 节、初中 695 节、高中 732 节、大学 860 节 |
| 学科目标 | 910 个，所有在架短课均至少接入一个学科目标 |
| 本科入门 | 依据教育部 2026 年目录，覆盖 13 个门类、92 个专业类和 883 个专业。每个专业有独立任务，另有 93 组共同入门问题 |
| 示例 | 小学数学 104 个知识点，157 条小学内部先修，37 处分叉、49 处汇合 |

建议年级按六三学制和六周岁入学估算，九年级及以下显示大致年龄。可以从任何阶段试学。学前活动由成人陪伴。专业任务带你试做一项基本工作，真实学位课程、实习与资格要求请查各校培养方案。没有开设完整语言课的专业也可从给定材料尝试比对、编校等基础工作。

本站在浏览器里计算路径，无需账号。进度、错题和收藏保存在当前浏览器的本地存储。更换设备或清除数据前，可以在「我的学习」里导出 JSON。导入前会提示确认替换。分享路径不会附带个人进度。站内没有自动发送 AI 提问的接口。

## 资料和校验

- [课程标准与公开目录](docs/catalog.md)、[高教社选书索引](content/higher-ed/README.md)用于定位版本、单元和章节。部分资料只能核对公开目录，单册阅读可能需要登录或验证。本站不分发整本教材。
- 每节短课附至少两条不同的书目或资料记录。可在课堂底部展开「核对依据与延伸阅读」。出处能帮助复核。不同来源可能引用同一研究，链接可用性和学科事实仍需持续复审。
- [本科入门的组织方式](docs/major-bridges.md)区分专业任务和专业类的共同问题。课程只覆盖所列知识点，尚未覆盖各版本教材的全部章节。
- [数学](docs/math.md)、[语文](docs/language.md)、[科学](docs/science.md)、[外语](docs/foreign.md)、[历史](docs/history.md)、[艺术](docs/arts.md)、[计算机](docs/computing.md)、[工学](docs/engineering.md)、[数据](docs/data.md)等编课记录保留了定位或验算方法。欢迎在 [Issues](https://github.com/AustinSuun/learning-atlas/issues) 留下知识点链接、疑问和可复核的依据。

## 本地开发

使用 Node.js 22.18 以上版本及 npm。目录检查另需 Python 3.11 以上版本。开发时直接加载课程源文件，生产构建将正文、自测和引用按学科分包，搜索正文延迟到打开搜索框时加载。

```sh
npm ci
npm run dev
```

```sh
npm run build
python tools/catalog/check.py
npx playwright install chromium
npm run test:e2e
```

构建包含类型检查、课程内容校验、路径剪枝测试、公式解析、图布局检查和题目乱序筛查。端到端测试使用已构建的 dist，覆盖桌面和手机、学习记录的导出与恢复等流程。安装系统 Edge 的 Windows 机器可直接使用 Edge。设置环境变量 `ATLAS_URL` 可以测试已部署的网站，网址保留末尾斜杠。

## 扩充课程

1. 阅读[产品方案](docs/design.md)和[数据类型](src/model.ts)。先写学习者最后能独立完成的动作，再挑出缺一不可的前置。跨学科引用同一 ID。
2. 在 `content/<学科>/` 里写课程、出处、目标和脉络。自测数组依次为题干、正确项、两个干扰项与解析。前台会打乱选项，题干和解析都要能独立读懂。
3. 在[学科入口](content/index.ts)合并课程包。专业任务用[原目录代码](content/majors/types.ts)关联，终点只填知识点 ID。发布前用 [graph.ts](src/graph.ts) 和测试检查路径，避免多余前置和重名 ID。
4. 互动模型放在 `src/labs/`，保持本地运行。触摸、键盘、窄屏、数值边界和重置都需要实测。

## 发布

源码保存在 `main`，GitHub Pages 从 `gh-pages` 的根目录发布。维护者推送已验证的源码后运行 `npm run publish:pages`。脚本重新构建、用独立 Git 索引创建静态站点提交，再正常推送到 `origin/gh-pages`。它保留已有分支历史，不切换当前工作区。仓库首次发布时在 Pages 设置里选择该分支和根目录。

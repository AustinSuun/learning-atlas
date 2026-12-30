# 编课用的目录与来源核验

收录于 2026-12-30。资料位于 `content/catalog/`，供编课、选用书、排查版本差异时离线检索。前台只加载编好的课程。书目数量不能用来计算可学课程数量。

## 先试一次

用 Python 3.11 或更高版本，在仓库根目录运行。检索和自检都使用标准库。

```sh
python tools/catalog/find.py --in standards 数学 概率
python tools/catalog/find.py --in smartedu 小学 四年级 数学 北师大版
python tools/catalog/find.py --in books 数学 四年级
python tools/catalog/find.py --in majors 工学 电子信息 --limit 3
python tools/catalog/find.py --in university-books 机器学习 周志华
python tools/catalog/check.py
```

编写一节「为什么抛硬币不能保证每两次出现一次正面」，可以先查义务教育数学课标。印刷页第 36 页和第 73 页分别是小学、初中统计与概率的入口。按学段到平台对照两版书，确认具体年级、单元、例题的假设，记录能直接找到的章节。再用自己的例子解释短期结果和长期频率，另写一道迁移题。目录只帮助定位，课标和教材的顺序都不能直接用作先修关系。

## 逐项核验的范围

| 文件 | 拿到了什么 | 数量怎样解读 |
| --- | --- | --- |
| [majors.json](../content/catalog/majors.json) | [教育部 2026 年普通高等学校本科专业目录](https://www.moe.gov.cn/srcsite/A08/moe_1034/s3882/202604/t20260427_1434931.html) | 13 个门类、92 个专业类、883 种专业。数量与[教育部解读](https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202604/t20260428_1435016.html)一致。只涵盖这份普通本科目录。 |
| [university-books.json](../content/catalog/university-books.json) | 教育部高等教育司 2026 年 1 月[“十四五”普通高等教育本科国家级规划教材拟入选名单](https://jyj.guiyang.gov.cn/newsite/xwzx/jyyw/202601/t20260120_89313709.html) | 按 3404 个公示序号展开成 3854 行书目，含分册。保留拟入选状态，不能视为正式认定。原表未列适用专业、课程和章节，不自动推断。 |
| [smartedu.json](../content/catalog/smartedu.json) | [国家中小学智慧教育平台电子教材](https://basic.smartedu.cn/tchMaterial)的 1003 个公开筛选入口 | 2478 条记录，涵盖小学 1073、初中 889、高中 516，含五四学制。在官网分组下有 28 个学科标签。含教师用书、地图册、读本和教学指南，同一题名可能列在多个筛选页。 |
| [books.json](../content/catalog/books.json) | [人民教育出版社电子教材](https://jc.pep.com.cn/)公开目录 | 780 条链接，六三学制 214、五四学制 53、高中 107、盲校 237、聋校 109、培智学校 60。含 15 条体育与健康教师用书。和上一来源重合的单册仍保留独立索引。 |
| [standards.json](../content/catalog/standards.json) | 发展指南、课程方案、学科课标及修订版 | 91 条文件记录，含同一学科不同版本。人工核对了其中 27 份文件的 164 处目录页码。 |

### 课程依据

- [3-6 岁儿童学习与发展指南](https://www.moe.gov.cn/srcsite/A06/s3327/201210/t20121009_143254.html)按五个领域和 11 个方面索引。同一份指南只计一次。它用于设计适龄的陪伴活动，不用来给儿童排名或作为入学门槛。
- [义务教育课程方案和课程标准（2022 年版）](https://www.moe.gov.cn/srcsite/A26/s8001/202204/t20220420_619921.html)对应 1 份课程方案和 16 份课标。小学、初中共用的文件只有一个 ID。学段映射参考方案第 6–8 页，初中科学与物理、化学、生物学有综合和分科两种安排。各地外语开设和五四学制安排需另核对。
- [普通高中课程方案和课程标准（2017 年版 2020 年修订）](https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html)保留方案与 20 科的压缩包内文件名。新版另从[山东省济南第十一中学国家课程栏目](https://jnsyz.jinan-edu.cn/col/col422/index.html)校对 10 科 2025 年日常修订版的 PDF 封面与目录。可参照[课程教材研究所 2025 年 12 月解读专刊目录](https://www.ictr.edu.cn/Uploads/File/2025/12/01/2025%E5%B9%B412%E6%9C%88%E7%9B%AE%E5%BD%95.20251201190727.pdf)。不能据此断言其他学科没有修订。新旧文件中的「信息科技」「信息技术」等名称按各自版本保留。
- [三类特殊教育学校义务教育课程标准（2016 年版）](https://www.moe.gov.cn/srcsite/A06/s3331/201612/t20161213_291722.html)按三个官方压缩包内的 PDF 列出 42 份文件，盲校 18、聋校 14、培智学校 10。

### 使用这些字段

每个文件以 `items` 保存逐行记录。外层 `year` 是目录出版年或快照年，`checkedAt` 是本次核验日。具体课标以条目上的 `year` 为准。

- 专业使用字符串 `code`，保留前导零、七位数字的外语类编码和 T、K 后缀。T 表示特设，K 表示国家控制布点。交叉学科门类下的 15 个专业未另列专业类，`group` 和 `groupCode` 留空，11 个专业保存 `previousCode`。学位门类 `degree` 先查单独标注，再按说明取所属门类。2026 年版未单列各专业修业年限，`years` 留空。专业目录的 `pdfPage` 从 PDF 封面计 1。
- 大学书目的 `sheetRow` 可回到公示附件原行，`serial` 指公示序号。只填充原表真实合并单元格。第 2485、2486 行同属序号 2056，题名和相关字段相同，仍保留两行。采用原始数据的行数，不把 3854 行解释成独立书名数。
- 智慧教育平台的 `sourceUrl` 对应页面实际筛选状态，`url` 留空。出版社或来源单位按平台所示录入，`edition` 是平台的版本标签，`system` 标记五四学制。人教社 `url` 是单册阅读入口，站外直达可能受限，此时从 `sourceUrl` 选择封面。人教社 `edition` 按页面学制、特殊教育类别或高中数学 A/B 版记录；书名里无年级时不猜。两来源的 ID 命名空间相互独立。
- 课标的 `documentUrl` 指向外部附件，`url` 提供来源页。`printedPages` 使用正文印刷页码，PDF 查看器的页序可能不同。[人工定位表](../tools/catalog/anchors.json)只标注部分目录主题，便于核验和分工。

## 重建及复核

在隔离环境中运行以下命令。浏览器脚本读取公开页面的筛选状态、书名和来源单位，不进入教材阅读器，不要求登录。平台有权调整入口、更新题名或限制访问。若某文件无法下载，可从公开通知手动取得同一附件并按脚本中的缓存名存到 `tmp/catalog/`，无法正常访问时保留最近核验快照。

```sh
python -m pip install -r tools/catalog/requirements.txt
python -m playwright install chromium
python tools/catalog/majors.py
python tools/catalog/university_books.py
python tools/catalog/standards.py
python tools/catalog/pep.py
python tools/catalog/smartedu.py
python tools/catalog/books.py
python tools/catalog/check.py
```

1. 教育部和[中国政府网](https://www.gov.cn/zhengce/zhengceku/202604/content_7067247.htm)的本科目录附件逐字节一致。固定版次的 PDF、XLSX、ZIP 在提取前检查 SHA-256。主要目录同时按 PDF 页序、专业代码和专业类前缀做验证。
2. `smartedu.py` 按学段、学科、版本、年级和可能的册次逐层读取，逐科缓存到 `tmp/catalog/smart-*.json`。同批中断可接续。重新采集新版本前，单独归档旧缓存，避免混用快照。人教社按每个学制的总数与分科合计复核。
3. 对比旧版与新版。检查新增与撤销、改名与重复、页码和附件版本，核验差异后再更新 `common.py` 的核验日、计数测试与文档。来源内容或授权范围发生变更时，应同步复核引用到这些材料的课程。

仓库只提供事实索引、外部定位和处理脚本。课文、教材 PDF、封面、教材配套音视频等均留在来源网站。访问与使用以[平台声明](https://basic.smartedu.cn/copyright)和各出版方条款为准。

import type { Book, Reference } from '../../src/model'

const hep = 'https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId='

export const books: Book[] = [
  {
    id: 'technology-child', title: '3–6 岁儿童学习与发展指南', author: '教育部', edition: '2012 年',
    url: 'https://www.moe.gov.cn/srcsite/A06/s3327/201210/t20121009_143254.html',
    note: '查看通知末尾附件的「科学探究」和「数学认知」。亲子活动看重尝试和表达过程。',
  },
  {
    id: 'technology-kind', title: '幼儿园教育指导纲要（试行）', author: '教育部', edition: '2001 年',
    url: 'https://www.moe.gov.cn/srcsite/A06/s3327/200107/t20010702_81984.html',
    note: '在网页第二部分查科学领域的内容与要求，帮助孩子从熟悉的物品开始提问。',
  },
  {
    id: 'technology-science', title: '义务教育科学课程标准', author: '教育部', edition: '2022 年版',
    url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/t20220420_619921.html',
    note: '通知附件 10。第 90 页起为「技术、工程与社会」，第 102 页起为「工程设计与物化」。页码按正文印刷页。',
  },
  {
    id: 'technology-labor', title: '义务教育劳动课程标准', author: '教育部', edition: '2022 年版',
    url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582367012450.pdf',
    note: '在第四部分按学段查传统工艺制作、工业生产劳动和新技术体验与应用等任务群。',
  },
  {
    id: 'technology-std', title: '普通高中通用技术课程标准', author: '教育部', edition: '2017 年版 2020 年修订',
    url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
    note: '下载教育部通知末尾的压缩包并选文件 12。第 11 页起为「技术与设计 1」，第 15 页起为「技术与设计 2」。',
  },
  {
    id: 'technology-read', title: '普通高中通用技术课程标准（2017 年版 2020 年修订）解读', author: '教育部基础教育课程教材专家工作委员会组织编写，顾建军、吴铁军主编',
    edition: '高等教育出版社 · 2020 年', url: hep + '5fa6d77d5710f1bcc39a1ae4',
    note: '出版社目录第五章分别解读两个必修模块，第六章可查选择性必修内容。ISBN 9787040552522。',
  },
  {
    id: 'technology-product', title: '工程设计', author: '于随然', edition: '高等教育出版社 · 2024 年',
    url: hep + '64cd2f07938b7cc2960f0b44',
    note: '点开图书目录，可按小节找需求识别、方案评价、选材和生命周期设计。ISBN 9787040610000。',
  },
  {
    id: 'technology-views', title: '工程制图基础', author: '孙根正、王永平、叶军、王晓明 主编', edition: '高等教育出版社 · 第 5 版 · 2026 年',
    url: hep + '6a32d34de119ac9729a9c6c7',
    note: '第 2 章介绍投影，第 9 章介绍组合体，第 11 章介绍视图、剖视图和断面图。ISBN 9787040677805。',
  },
  {
    id: 'technology-flow', title: '运营管理', author: '陈志祥', edition: '高等教育出版社 · 2024 年',
    url: hep + '66d9e3c6e4efbc722ba4831c',
    note: '查看第四章流程设计与分析、第十一章项目网络计划方法的书内目录。ISBN 9787040630596。',
  },
  {
    id: 'technology-control', title: '自动控制原理', author: '曹政才 主编', edition: '高等教育出版社 · 第 2 版 · 2026 年',
    url: hep + '6ab405ade119ac972903485c',
    note: '在出版社目录定位第 1 章的基本方式与性能评估，第 2 章的方块图。基础课只讨论示意图与模拟读数。ISBN 9787040684780。',
  },
  {
    id: 'technology-draw', title: 'Engineering Drawing and Sketching', author: 'MIT OpenCourseWare', edition: 'Design and Manufacturing I · 2009 年春',
    url: 'https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/pages/related-resources/drawing_and_sketching/',
    note: '公开英文图例，适合练习从不同方向观察、理解尺寸和剖切。课程视图排布按国内教材常用的第一角画法。',
  },
  {
    id: 'technology-physics', title: 'College Physics', author: 'Paul Peter Urone、Roger Hinrichs 等', edition: 'OpenStax · 第 2 版',
    url: 'https://openstax.org/books/college-physics-2e/pages/9-3-stability',
    note: '在线图示可查看支撑范围与平衡。结构课另链接到应力和形变的章节。',
  },
  {
    id: 'technology-feedback', title: 'Feedback Systems: An Introduction for Scientists and Engineers', author: 'Karl J. Åström、Richard M. Murray',
    edition: '第 2 版 · 配套网站', url: 'https://fbswiki.org/wiki/index.php/Feedback_Principles',
    note: '作者配套网站列出参考信号、扰动与反馈的主题，附有图例与补充材料。',
  },
  {
    id: 'technology-systems', title: 'Systems Engineering Handbook', author: 'NASA', edition: '在线手册',
    url: 'https://www.nasa.gov/reference/systems-engineering-handbook/',
    note: '英文网页按过程编排，第 4 章设计，第 5 章实现与检验，第 6 章项目技术管理。可直接查找小节编号。',
  },
  {
    id: 'technology-usability', title: 'Using Moderated Usability Testing', author: 'GOV.UK Service Manual', edition: '英国政府服务手册 · 在线版',
    url: 'https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing',
    note: '公开的用户研究指南，讲如何安排试用、设计任务和记录卡住的地方。',
  },
  {
    id: 'technology-color', title: 'Understanding SC 1.4.1: Use of Color', author: 'W3C Web Accessibility Initiative',
    edition: 'WCAG 2.2 · 理解文档', url: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
    note: '原文针对网页的信息表达。纸卡配合形状和文字的案例借鉴这条原则。',
  },
  {
    id: 'technology-patent', title: '中华人民共和国专利法', author: '全国人大常委会', edition: '2020 年修正',
    url: 'https://www.cnipa.gov.cn/art/2020/11/23/art_97_155167.html',
    note: '国家知识产权局发布的法律文本。核对第一章中不同类型的发明创造及专利的实施条件。',
  },
  {
    id: 'technology-cc', title: '署名 4.0 协议国际版', author: 'Creative Commons', edition: 'CC BY 4.0 · 简体中文摘要',
    url: 'https://creativecommons.org/licenses/by/4.0/deed.zh-hans',
    note: '摘要列出署名、链接和修改说明等条件。处理具体作品时应核对完整的法律文本及其他有关权利。',
  },
]

export function science(page: number, topic: string): Reference {
  return ['technology-science', '四、课程内容 · ' + topic + '（第 ' + page + ' 页）',
    'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582355009892.pdf#page=' + (page + 7)]
}

export function labor(page: number, topic: string): Reference {
  return ['technology-labor', '四、课程内容 · ' + topic + '（第 ' + page + ' 页）',
    'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582367012450.pdf#page=' + (page + 8)]
}

export function moduleOne(n: number, topic: string): Reference {
  return ['technology-std', '技术与设计 1 · 内容要求（' + n + '）' + topic + '（第 11–12 页）']
}

export function moduleTwo(n: number, topic: string): Reference {
  return ['technology-std', '技术与设计 2 · 内容要求（' + n + '）' + topic + '（第 15–16 页）']
}

export const readOne: Reference = ['technology-read', '第五章第三节 · 必修模块「技术与设计 1」解读']
export const readTwo: Reference = ['technology-read', '第五章第四节 · 必修模块「技术与设计 2」解读']
export const engineering: Reference = ['technology-std', '四（二）4 工程设计基础 · 内容要求（3）（4）（第 27–28 页）']

export function manual(chapter: 4 | 5 | 6, section: string): Reference {
  const sections = {4: '4-0-system-design-processes', 5: '5-0-product-realization', 6: '6-0-crosscutting-technical-management'}
  return ['technology-systems', section, 'https://www.nasa.gov/reference/' + sections[chapter] + '/']
}

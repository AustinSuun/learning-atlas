import type { Book } from '../../src/model'

export const books: Book[] = [
  {
    id: "russian-compulsory",
    title: "义务教育俄语课程标准（2022年版）",
    author: "教育部",
    edition: "2022 年版",
    url: "https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582353002089.pdf",
    note: "按印刷页码核对语言知识、技能与交际任务。",
  },
  {
    id: "russian-secondary",
    title: "普通高中俄语课程标准（2017年版2020年修订）",
    author: "教育部",
    edition: "2017 年版，2020 年修订",
    url: "https://www.moe.gov.cn/srcsite/A26/s8001/202006/W020200603315372317586.zip",
    note: "教育部课标压缩包中的第 18 份文件，按印刷页码定位。",
  },
  {
    id: "russian-rme",
    title: "Между нами · 俄语入门",
    author: "Lynne deBenedette、William J. Comer 等",
    edition: "在线版 · Grammar Index",
    url: "https://mezhdunami.org/guide.shtml",
    note: "按单元、主题和小节查找语法、语音与交际说明。",
  },
  {
    id: "russian-rfo",
    title: "Russian for Everyone",
    author: "Julia Rochtchina",
    edition: "初学者自学课程 · 在线版",
    url: "https://www.russianforeveryone.com/",
    note: "按语音导学、语法课和会话主题定位。",
  },
  {
    id: "russian-ru5",
    title: "The Unicode Standard · European Alphabetic Scripts",
    author: "Unicode Consortium",
    edition: "16.0 版",
    url: "https://www.unicode.org/versions/Unicode16.0.0/core-spec/chapter-7/",
    note: "核对西里尔字母的来源、字符与大小写。",
  },
]

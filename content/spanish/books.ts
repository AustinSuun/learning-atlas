import type { Book } from '../../src/model'

export const books: Book[] = [
  {
    id: "spanish-secondary",
    title: "普通高中西班牙语课程标准（2017年版2020年修订）",
    author: "教育部",
    edition: "2017 年版，2020 年修订",
    url: "https://www.moe.gov.cn/srcsite/A26/s8001/202006/W020200603315372317586.zip",
    note: "教育部课程标准压缩包第 21 份。按印刷页码和必修级别核对词汇、语法及表达。",
  },
  {
    id: "spanish-es-o",
    title: "Manual de gramática básica y avanzada del español",
    author: "D. Thomas、I. McAlister，马萨诸塞大学",
    edition: "Pressbooks 在线版",
    url: "https://openbooks.library.umass.edu/gramatica-espanol/",
    note: "按章节和小节对照语法分析、拼写与篇章表达。",
  },
  {
    id: "spanish-es-m",
    title: "Spanish Language Practice",
    author: "Enrique Yepes，鲍登学院",
    edition: "在线练习集",
    url: "https://learn.bowdoin.edu/spanish-grammar/newgr/",
    note: "核对动词、名词和各类代词的分项练习。",
  },
  {
    id: "spanish-es-r",
    title: "Spanish Grammar Manual",
    author: "Enrique Yepes",
    edition: "LibreTexts 在线版",
    url: "https://human.libretexts.org/Bookshelves/Languages/Spanish/Spanish_Grammar_and_Linguistics_Bookshelf/Spanish_Grammar_Manual_(Yepes)",
    note: "按章对照拼写、代词、动词时态和从句。",
  },
]

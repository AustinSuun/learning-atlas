import type { Book } from '../../src/model'

export const books: Book[] = [
  {
    id: "french-secondary",
    title: "普通高中法语课程标准（2017年版2020年修订）",
    author: "教育部",
    edition: "2017 年版，2020 年修订",
    url: "https://www.moe.gov.cn/srcsite/A26/s8001/202006/W020200603315372317586.zip",
    note: "教育部压缩包第 20 份。预备级与法语Ⅰ、Ⅱ作为起步衔接，后续用法语Ⅲ、Ⅳ等定位。",
  },
  {
    id: "french-fr-ti",
    title: "Tex’s French Grammar",
    author: "Carl Blyth、Karen Kelton 等，得克萨斯大学奥斯汀分校",
    edition: "LAITS 在线版",
    url: "https://www.laits.utexas.edu/tex/gr/index.html",
    note: "语法与动词变位按索引中的独立小节核对。",
  },
  {
    id: "french-fr-c",
    title: "Français interactif",
    author: "得克萨斯大学奥斯汀分校法语与意大利语系",
    edition: "LAITS 分章在线版",
    url: "https://www.laits.utexas.edu/fi/",
    note: "按课次和词汇主题查对会话、时间和餐饮。",
  },
  {
    id: "french-fr-f",
    title: "Liberté",
    author: "Gretchen Angelo、Emmanuelle Remy，洛杉矶加州州立大学",
    edition: "LibreTexts 在线版",
    url: "https://human.libretexts.org/Bookshelves/Languages/French/Liberte_(Angelo)",
    note: "参考入门语音及初级交际主题。",
  },
]

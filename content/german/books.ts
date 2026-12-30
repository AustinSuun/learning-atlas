import type { Book } from '../../src/model'

export const books: Book[] = [
  {
    id: "german-secondary",
    title: "普通高中德语课程标准（2017年版2020年修订）",
    author: "教育部",
    edition: "2017 年版，2020 年修订",
    url: "https://www.moe.gov.cn/srcsite/A26/s8001/202006/W020200603315372317586.zip",
    note: "教育部课程标准压缩包第 19 份。表 2、3 用于起步衔接，表 4、5 用于高中应用。",
  },
  {
    id: "german-de-di",
    title: "Deutsch im Blick",
    author: "得克萨斯大学奥斯汀分校 COERLL",
    edition: "在线版 · Kapitel 1–3",
    url: "https://coerll.utexas.edu/dib/toc.php",
    note: "基础会话、字母和语音练习。",
  },
  {
    id: "german-de-gi",
    title: "Grimm Grammar",
    author: "Zsuzsanna Abrams，得克萨斯大学奥斯汀分校",
    edition: "在线语法参考",
    url: "https://coerll.utexas.edu/gg/gr/index.html",
    note: "按语法主题、动词及句型对照。",
  },
  {
    id: "german-de-d",
    title: "A Foundation Course in Reading German",
    author: "Howard Martin、Alan Ng，威斯康星大学麦迪逊分校",
    edition: "在线版",
    url: "https://wisc.pb.unizin.org/readinggerman/",
    note: "根据各单元小节核对正式文本中的构词、句法与翻译。",
  },
  {
    id: "german-de-r",
    title: "Amtliches Regelwerk der deutschen Rechtschreibung",
    author: "德语正字法委员会",
    edition: "2024 年版",
    url: "https://www.rechtschreibrat.com/regeln-und-woerterverzeichnis/",
    note: "对照字母与读音对应表及不同地区的拼写规则。",
  },
]

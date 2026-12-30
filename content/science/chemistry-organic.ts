import type { Lesson } from '../../src/model'

export const organic: Lesson[] = [
  {
    id: 'chemistry-carbon', subject: 'chemistry', stage: '高中', unit: '有机物的结构',
    title: '从碳的四个连接位置读结构式', aliases: ['有机化学', '烷烃', '碳链'], needs: ['chemistry-bond'], minutes: 5,
    hook: '只有碳和氢两种原子，为什么也能组成许多不同物质？',
    body: '在常见中性有机分子的简单结构式里，一个碳原子通常有四个成键位置。单键占一个，双键占两个，三键占三个。碳既能和氢相连，也能彼此相连，排成链、分支或环。\n看一个碳周围已经画了几条键线，再用四减去这个数，就能检查它还可以接几个只有一个连接位置的氢。',
    example: '丙烷骨架是 C—C—C。两端的碳各用一个位置接相邻碳，各剩三个位置接氢。中间碳接了两个碳，还能接两个氢。合起来是 C₃H₈。',
    quiz: ['在 CH₂=CH₂ 中，每个碳为什么只接了两个氢？', '碳碳双键已占两个成键位置', '双键只用一个成键位置', '每个碳通常只有两个成键位置', '双键按两条键线计算，再加两根碳氢单键，碳合计有四条键线。'],
    refs: [['chemistry-high-second', '有机化合物 · 认识有机化合物'], ['chemistry-open', '20.1 烃的结构和命名', 'https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons']],
  },
  {
    id: 'chemistry-isomer', subject: 'chemistry', stage: '高中', unit: '有机物的结构',
    title: '同一分子式能画出几种连接', aliases: ['同分异构', '构造异构'], needs: ['chemistry-carbon'], minutes: 5,
    hook: '两张分子的配料表完全一样，怎么判断它们是不是同一种结构？',
    body: '分子式告诉你每种原子有几个，结构式还告诉你谁和谁相连。分子式相同，原子连接方式不同，叫构造异构。只把纸转个角度、把链左右翻过来，连接关系不变，就不多算一种。\n比较简单碳架时，试着数每个碳直接连着几个碳。若这组数字不同，碳架就一定不同。',
    example: 'C₄H₁₀ 有一条四碳直链，两个中间碳各接两个碳。还可把一个碳放在中心，让其余三个都接它。后者出现了一个直接接三个碳的中心。',
    quiz: ['把一条四碳直链在纸上画成锯齿形，但没有改变任何相邻关系，得到了什么？', '原有的连接结构', '新的构造异构体', '分子式不同的物质', '构造异构要改变原子之间的连接。绘图角度变了，邻居名单没变。'],
    refs: [['chemistry-high-second', '有机化合物 · 认识有机化合物'], ['chemistry-open', '20.1 烃与异构现象', 'https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons'], ['chemistry-standard-2025', '必修 · 有机化合物中的同分异构现象与官能团（第 21 页）', 'https://jnsyz.jinan-edu.cn/cms_files/complat3/3480702/attach/202512/012a6fa092e64556b9cf19eab62c57ff.pdf#page=24']],
  },
  {
    id: 'chemistry-group', subject: 'chemistry', stage: '高中', unit: '有机物的结构',
    title: '用官能团辨认醇和羧酸', aliases: ['羟基', '羧基', '乙醇', '乙酸'], needs: ['chemistry-carbon'], minutes: 5,
    hook: '食醋里的乙酸和酒精里的乙醇都有两个碳，结构上哪里最不一样？',
    body: '先把重复的碳骨架放在一边，寻找常带来特定性质的那组原子，叫官能团。乙醇末端是接在饱和碳上的羟基 —OH。乙酸末端含有整体的羧基 —COOH。\n读结构式时要看完整邻居。羧基里的 —OH 和前面的碳氧双键连成一组，不能只截取最后两个字母就判断是醇。',
    example: 'CH₃CH₂OH 末端的碳与氧是单键，属于醇。CH₃COOH 的末端碳同时连着双键氧和 —OH，属于羧酸。',
    quiz: ['要判断 CH₃CH₂COOH 属于醇还是羧酸，应该找哪一组原子？', '完整的 —COOH', '只取最末的 —OH', '只数前面的碳有几个', '羧基要整体识别。这种结构属于羧酸，不能把羧基里的羟基单独当作醇的标记。'],
    refs: [['chemistry-high-second', '有机化合物 · 乙醇与乙酸'], ['chemistry-open', '20.2 醇与醚', 'https://openstax.org/books/chemistry-2e/pages/20-2-alcohols-and-ethers'], ['chemistry-open', '20.3 羧酸和酯等含氧有机物', 'https://openstax.org/books/chemistry-2e/pages/20-3-aldehydes-ketones-carboxylic-acids-and-esters'], ['chemistry-standard-2025', '必修 · 有机化合物中的同分异构现象与官能团（第 21 页）', 'https://jnsyz.jinan-edu.cn/cms_files/complat3/3480702/attach/202512/012a6fa092e64556b9cf19eab62c57ff.pdf#page=24']],
  },
]

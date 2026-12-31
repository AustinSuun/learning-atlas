import type { Lesson } from '../../src/model'

export const organic: Lesson[] = [
  {
    id: 'chemistry-carbon', subject: 'chemistry', stage: '高中', unit: '有机物的结构',
    title: '从碳的四个连接位置读结构式', aliases: ['有机化学', '烷烃', '碳链'], needs: ['chemistry-bond'], minutes: 5,
    hook: '只有碳和氢两种原子，为什么也能组成许多不同物质？',
    body: '在常见中性有机分子的简单结构式里，一个碳原子通常有四个成键位置。单键占一个，双键占两个，三键占三个。碳既能和氢相连，也能彼此相连，排成链、分支或环。\n看一个碳周围已经画了几条键线，再用四减去这个数，就能检查它还可以接几个只有一个连接位置的氢。',
    example: '丙烷骨架是 C—C—C。两端的碳各用一个位置接相邻碳，各剩三个位置接氢。中间碳接了两个碳，还能接两个氢。合起来是 C₃H₈。',
    quiz: ['在 CH₂=CH₂ 中，每个碳为什么只接了两个氢？', '碳碳双键已占两个成键位置', '两个碳平分双键，各用一个位置', '两条碳氢单键共有四个电子，已占满四个位置', '双键按两条键线计算，再加两根碳氢单键，碳合计有四条键线。'],
    refs: [['chemistry-high-second', '有机化合物 · 认识有机化合物'], ['chemistry-open', '20.1 烃的结构和命名', 'https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons']],
  },
  {
    id: 'chemistry-isomer', subject: 'chemistry', stage: '高中', unit: '有机物的结构',
    title: '同一分子式能画出几种连接', aliases: ['同分异构', '构造异构'], needs: ['chemistry-carbon'], minutes: 5,
    hook: '两张分子的配料表完全一样，怎么判断它们是不是同一种结构？',
    body: '分子式告诉你每种原子有几个，结构式还告诉你谁和谁相连。分子式相同、原子连接方式不同，叫构造异构。只把纸转个角度、把链左右翻过来，连接关系不变，就不多算一种。\n比较简单碳架时，数出每个碳直接连着几个碳，再把这些数从小到大排列，消除编号顺序的影响。若排序后的结果不同，碳架就一定不同。若结果相同，还要逐一核对邻居关系，仅凭这些数不能判定所有复杂结构。',
    example: '给 C₄H₁₀ 的直链从左到右编号 1、2、3、4。各碳直接连着的碳原子数是 1、2、2、1，排序后为 1、1、2、2。若把另外三个碳都接在一个中心碳上，排序后得到 1、1、1、3。前一种没有直接连接三个碳的中心，两种碳架无法靠转动纸面重合。',
    quiz: ['纸上把四碳直链 1—2—3—4 改画成锯齿形。从另一端读，新图依次为 4—3—2—1，编号只作标记。这次改画得到了什么？', '原有的连接结构', '新的构造异构体', '分子式不同的物质', '两图的相邻碳对都是 1 和 2、2 和 3、3 和 4。各碳所连的氢数也相同。改变绘图角度和阅读方向，保留了原有的连接结构。'],
    refs: [['chemistry-high-second', '有机化合物 · 认识有机化合物'], ['chemistry-open', '20.1 烃与异构现象', 'https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons'], ['chemistry-standard-2025', '必修 · 有机化合物中的同分异构现象与官能团（第 21 页）', 'https://jnsyz.jinan-edu.cn/cms_files/complat3/3480702/attach/202512/012a6fa092e64556b9cf19eab62c57ff.pdf#page=24']],
  },
  {
    id: 'chemistry-group', subject: 'chemistry', stage: '高中', unit: '有机物的结构',
    title: '用官能团辨认醇和羧酸', aliases: ['羟基', '羧基', '乙醇', '乙酸'], needs: ['chemistry-carbon'], minutes: 5,
    hook: '食醋里的乙酸和酒精里的乙醇都有两个碳，结构上哪里最不一样？',
    body: '在有机分子的结构式中，常把能带来某些特征性质的原子或原子团叫作官能团。辨认时，先找到氧，再检查它的邻居和键线。\n乙醇有一个羟基 —OH，它直接连在只参与单键的饱和碳上。乙酸中，连着 —OH 的那个碳还通过双键连着另一个氧，构成完整的羧基 —COOH。读到末尾的 OH 时，要往前多看一个碳才能区分这两种结构。',
    example: '把 CH₃CH₂OH 展开为 CH₃—CH₂—OH，与羟基相连的是饱和碳，归入醇。把 CH₃COOH 展开为 CH₃—C(＝O)—OH，末端同一个碳既双键连氧又单键连羟基，圈住整个 —COOH，归入羧酸。',
    quiz: ['要判断 CH₃CH₂COOH 属于醇还是羧酸，应该找哪一组原子？', '完整的 —COOH', '只取最末的 —OH', '只取其中的碳氧双键', '羧基要整体识别。这种结构属于羧酸，不能把羧基里的羟基单独当作醇的标记。'],
    refs: [['chemistry-high-second', '有机化合物 · 乙醇与乙酸'], ['chemistry-open', '20.2 醇与醚', 'https://openstax.org/books/chemistry-2e/pages/20-2-alcohols-and-ethers'], ['chemistry-open', '20.3 羧酸和酯等含氧有机物', 'https://openstax.org/books/chemistry-2e/pages/20-3-aldehydes-ketones-carboxylic-acids-and-esters'], ['chemistry-standard-2025', '必修 · 有机化合物中的同分异构现象与官能团（第 21 页）', 'https://jnsyz.jinan-edu.cn/cms_files/complat3/3480702/attach/202512/012a6fa092e64556b9cf19eab62c57ff.pdf#page=24']],
  },
]

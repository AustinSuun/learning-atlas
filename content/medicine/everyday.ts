import type { Lesson } from '../../src/model'

export const everyday: Lesson[] = [
  {
    id: 'medicine-foods', subject: 'medicine', stage: '幼儿园', unit: '餐桌上的发现',
    title: "把盘子里的食物分分家", aliases: ["食物分类", "餐盘", "水果", "蔬菜"], needs: ["math-classify"], minutes: 3,
    hook: "苹果和红萝卜都是红的，餐盘图上要放在一起吗？",
    body: "请大人画三只篮子，分别放主食、水果和蔬菜图片。先说出图片里的食物叫什么，再看平时把它归在哪一类。颜色相同的食物也可能住在不同篮子里。",
    example: "大人指着黄香蕉和黄玉米。香蕉放进水果篮，整根煮玉米在这次游戏里算主食。再添一张绿苹果，它能和香蕉做邻居。",
    quiz: ["水果篮里有一只橙子，哪张图片能和它放在一起？", "一只梨", "一碗米饭", "一根胡萝卜", "梨和橙子都属于水果。胡萝卜的颜色也像橙子，可这次按食物种类分，米饭则住在主食篮。"],
    refs: [
      ["math-guide", "一、健康 · 生活习惯与生活能力 · 目标 1 具有良好的生活与卫生习惯"],
      ["medicine-ref-diet", "准则一 · 实践应用 · 什么是食物多样和合理搭配", "http://dg.cnsoc.org/article/04/K7tlcs-UQh67DBC5XY1Jqw.html"],
    ],
  },
  {
    id: 'medicine-variety', subject: 'medicine', stage: '小学', grade: [1, 2], unit: '餐桌上的发现',
    title: "菜名多，食物种类也多吗", aliases: ["膳食搭配", "平衡膳食", "营养", "食物多样"], needs: ["medicine-foods"], minutes: 4,
    hook: "白馒头、烤馒头片和馒头丁，能代表三类食物吗？",
    body: "先写主要食材，再给食材归类。面粉和大米都属于谷物，鸡蛋、豆类、蔬菜和水果各有不同特点。看一段时间里吃到了哪些种类，也要看各类的份量。单数菜名无法判断膳食是否均衡。",
    example: "餐厅展示番茄鸡蛋面。只看菜名是一道，拆开有番茄、鸡蛋和小麦面条，能看见蔬菜、蛋类和谷物。三种形状的小麦面条依然只体现谷物一类。",
    quiz: ["用同样的方法，哪份展示卡能同时找到谷物、蔬菜和蛋类？", "青菜鸡蛋炒饭", "米饭、米粥和米糕", "青菜豆腐汤配馒头", "把食材一一对应。米饭是谷物，青菜是蔬菜，鸡蛋是蛋类。米制品换了样子仍来自米，豆腐属于豆制品。"],
    refs: [
      ["medicine-ref-diet", "准则一 · 核心推荐、实践应用（一）", "http://dg.cnsoc.org/article/04/K7tlcs-UQh67DBC5XY1Jqw.html"],
      ["medicine-ref-diet-who", "概述 · 多样与平衡"],
    ],
  },
  {
    id: 'medicine-label', subject: 'medicine', stage: '小学', grade: [3, 4], unit: '餐桌上的发现',
    title: "配料表和营养成分表各回答什么", aliases: ["食品包装", "原料", "蛋白质", "营养标签"], needs: ["biology-nutrients"], minutes: 4,
    hook: "想知道麦片里有没有燕麦，盯着蛋白质那一行够吗？",
    body: "配料表列出制作时用了哪些原料。营养成分表告诉你标明的份量里有多少能量和各种营养成分。提问里出现食材名，先找配料。出现某种营养成分的含量，先找对应的数值和单位。",
    example: "虚构面包包装写着“小麦粉、水、燕麦片”，下方列“每 100 克含蛋白质 9 克”。上面能确认用了燕麦片，下面能读出蛋白质含量，却分不出这 9 克各来自哪种食材。",
    quiz: ["想查某款米饼每 100 克含多少毫克钠，先找哪里？", "营养成分表里的钠一行", "配料表里的食盐排第几", "包装上的米田照片", "配料次序不能换算成毫克数，其他配料也可能带入钠。照片更没有数量。读钠所在一行时还要看表头的基准。"],
    refs: [
      ["medicine-ref-diet", "准则七 · 实践应用（二）选购食品看食品营养标签", "http://dg.cnsoc.org/article/04/jqRp8FyyRYi2YDh3bSnLKw.html"],
      ["medicine-ref-label", "Nutrients、Serving Information"],
    ],
  },
  {
    id: 'medicine-fiber', subject: 'medicine', stage: '小学', grade: [3, 4], unit: '餐桌上的发现',
    title: "同样来自橙子，为什么纤维不同", aliases: ["膳食纤维", "水果", "果汁", "蔬果"], needs: ["medicine-foods"], minutes: 4,
    hook: "一只橙子榨汁再滤掉果肉，什么东西留在了滤网里？",
    body: "膳食纤维是植物性食物中一类人体消化酶难以分解的成分，果肉、豆类和全谷物里都能找到。做成饮料时，滤掉的固体常带走一部分纤维。比较时要看保留了哪些部分。",
    example: "把同一只梨分成相等的两半来想象。一半连果肉做成泥，另一半只留澄清的汁。梨泥留住了更多果肉，通常也保留了更多纤维。仅仅切碎和把果渣分离，结果不同。",
    quiz: ["同一份苹果做哪项处理，最能解释一部分膳食纤维被移走？", "榨汁后滤去果渣", "把苹果切成小块", "把同样的果肉装进小碗", "果渣中带有膳食纤维，分离果渣才移走了物质。切块或换容器只改变形状或位置。"],
    refs: [
      ["medicine-ref-diet", "准则三 · 水果、全谷物和膳食纤维", "http://dg.cnsoc.org/article/04/70JvPbFmTlyZbjoO67LeRg.html"],
      ["medicine-ref-fiber", "Summary · 食物来源与消化"],
    ],
  },
  {
    id: 'medicine-sugar', subject: 'medicine', stage: '初中', grade: 7, unit: '看懂食品包装',
    title: "无添加糖能推出不含游离糖吗", aliases: ["果汁", "白糖", "蜂蜜", "游离糖", "添加糖"], needs: ["medicine-label"], minutes: 5,
    hook: "只有葡萄汁一种配料，为什么还要把它算进游离糖来源？",
    body: "“添加”问制作时额外放了什么。世界卫生组织用“游离糖”统计食物中添加的糖，也把蜂蜜、糖浆、果汁和浓缩果汁中天然存在的糖算进去。完整新鲜水果内部的糖和牛奶里天然的乳糖通常不计入。",
    example: "一杯只由橙子榨出的果汁没有另加白糖，仍含果汁中的游离糖。若把一整个鲜橙列在另一栏，按同一口径，鲜橙内部原有的糖不归入这一项。",
    quiz: ["按这个定义，哪条记录会漏算游离糖？", "只统计白砂糖，忽略蜂蜜中的糖", "将加到茶里的白糖计入", "把完整鲜梨内部的糖另列", "游离糖的范围比白砂糖大，蜂蜜也在范围内。茶里的添加糖要计，完整梨内的糖可以分开统计。"],
    refs: [
      ["medicine-ref-diet-who", "糖 · 游离糖的定义与果汁"],
      ["medicine-ref-diet", "准则三 · 核心推荐 · 果汁和鲜果", "http://dg.cnsoc.org/article/04/70JvPbFmTlyZbjoO67LeRg.html"],
    ],
  },
  {
    id: 'medicine-sodium', subject: 'medicine', stage: '初中', grade: 7, unit: '看懂食品包装',
    title: "从钠含量换算食盐当量", aliases: ["钠", "毫克", "盐分", "隐形盐", "膳食标签"], needs: ["biology-label"], minutes: 5,
    hook: "一包饼干标了钠含量，怎样把它放到以克为单位的食盐比较表里？",
    body: "先按实际份量算出钠的毫克数。按常用近似，1 克食盐含 400 毫克钠，所以钠的毫克数除以 400 就得到食盐当量的克数。其他含钠配料也会贡献钠，这个当量不能当成配方里实际加盐的重量。",
    example: "一份虚构薄饼重 50 克，每 100 克有 640 毫克钠。这份有 320 毫克钠，换算是 320 ÷ 400＝0.8 克食盐当量。把 640 直接拿去除会把份量算成两倍。",
    quiz: ["虚构脆片每 100 克含钠 800 毫克，一袋 25 克。整袋约合多少食盐当量？", "0.5 克", "2 克", "0.2 克", "25 克是基准的四分之一，钠为 200 毫克，约合 0.5 克食盐。2 克用了整百克的数据，0.2 克只把钠的单位换成了克。"],
    refs: [
      ["medicine-ref-diet", "准则五 · 实践应用 · 隐性盐（钠）", "http://dg.cnsoc.org/article/04/ApX3_ozGTmSoqQaFFh5z_Q.html"],
      ["medicine-ref-sodium", "食盐与钠的换算"],
    ],
  },
  {
    id: 'medicine-reference', subject: 'medicine', stage: '初中', grade: 7, unit: '看懂食品包装',
    title: "标签上的百分比以什么为分母", aliases: ["营养素参考值", "NRV%", "每份", "每日参考值"], needs: ["biology-label", "math-percent"], minutes: 5,
    hook: "营养成分表上蛋白质一栏写 10%，能说这包食物有一成是蛋白质吗？",
    body: "先看百分比列的标题。营养素参考值百分比用标示份量中的该成分含量除以标签采用的参考值。它与这种成分占食物质量的比例分母不同，也不能直接代表某个人的需要量。",
    example: "教学标签按每 100 克标蛋白质 6 克，假设参考值为 60 克。6 ÷ 60＝10%，这是参考值百分比。6 ÷ 100＝6%，才是这一项占食品质量的比例。",
    quiz: ["模拟标签按每份 50 克标蛋白质 3 克，参考值 60 克。参考值百分比是多少？", "5%", "6%", "50%", "分母应取参考值 60 克，3 ÷ 60＝5%。除以份量 50 克得到的是质量占比 6%。50 这个数描述一份有多重。"],
    refs: [
      ["medicine-ref-diet", "准则七 · 实践应用（二）2 看营养成分表", "http://dg.cnsoc.org/article/04/jqRp8FyyRYi2YDh3bSnLKw.html"],
      ["medicine-ref-label", "The Percent Daily Value · 参考值与标示份量"],
    ],
  },
  {
    id: 'medicine-density', subject: 'medicine', stage: '初中', grade: 8, unit: '看懂食品包装',
    title: "用相同能量比较一种营养素", aliases: ["营养素密度", "能量密度", "每千焦", "膳食分析"], needs: ["biology-label"], minutes: 6,
    hook: "两份点心的蛋白质总量不同，怎样比较每 100 千焦能得到多少蛋白质？",
    body: "把某种营养素含量除以同一份食物的能量，再乘约定的能量单位。这给出这种营养素相对能量的密度。换成另一种营养素，排序可能改变，比较一项无法评价整份膳食。",
    example: "甲点心每份蛋白质 8 克、能量 800 千焦，乙为 6 克、400 千焦。换成每 100 千焦，甲 1 克，乙 1.5 克。甲的总量大，乙在相同能量下提供得更多。",
    quiz: ["丙每份 500 千焦、蛋白质 10 克，丁每份 300 千焦、蛋白质 6 克。按每 100 千焦比较呢？", "两者都是 2 克", "丙更多，因为有 10 克", "丁更多，因为能量低", "丙有 5 个百千焦，丁有 3 个，分别用 10 ÷ 5 和 6 ÷ 3。只看营养素总量或只看能量都会漏掉另一项。"],
    refs: [
      ["medicine-ref-diet", "准则七 · 实践应用（一）2 了解食物营养素密度", "http://dg.cnsoc.org/article/04/jqRp8FyyRYi2YDh3bSnLKw.html"],
      ["biology-anatomy", "24.7 膳食、营养成分与能量", "https://openstax.org/books/anatomy-and-physiology-2e/pages/24-7-nutrition-and-diet"],
    ],
  },
]

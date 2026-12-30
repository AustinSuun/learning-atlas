import type { Book } from '../../src/model'

// 人教社电子书从网页选学段和卷册进入。单册阅读地址有时需要来源校验。
function pep(id: string, stage: '初中' | '高中', subject: string, volume: string, focus: string): Book {
  return {
    id,
    title: subject + ' ' + volume,
    author: '人民教育出版社',
    edition: stage === '初中' ? '义务教育教科书 · 六三学制' : '普通高中教科书',
    url: 'https://jc.pep.com.cn/?filed=' + stage + '&subject=' + subject,
    note: focus + '在出版社页面选对应卷册，再点「在线阅读」。可能需要验证。主题词用于找章节，标题随版次变化。',
  }
}

function standard(id: string, name: string, file: string, note: string): Book {
  return {
    id,
    title: '义务教育' + name + '课程标准',
    author: '中华人民共和国教育部',
    edition: '2022 年版',
    url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/' + file + '.pdf',
    note: note + '教育部公开 PDF，供核对学习范围。文内页码以印刷页为准。',
  }
}

function highStandard(id: string, subject: string, file: string, focus: string): Book {
  return {
    id,
    title: '普通高中' + subject + '课程标准（日常修订版）',
    author: '中华人民共和国教育部',
    edition: '2017 年版，2025 年修订',
    url: 'https://jnsyz.jinan-edu.cn/cms_files/complat3/3480702/attach/202512/' + file + '.pdf',
    note: focus + '山东省济南第十一中学国家课程栏目公开 PDF，页码按正文印刷页标注。',
  }
}

export const books: Book[] = [
  {
    id: 'physics-early-guide', title: '3-6岁儿童学习与发展指南', author: '中华人民共和国教育部',
    edition: '2012 年', url: 'https://www.moe.gov.cn/srcsite/A06/s3327/201210/W020261120502917064739.doc',
    note: '教育部公开 Word 附件。在“科学”中查找“科学探究”，供成人陪伴孩子观察、比较和讲述。',
  },
  standard('physics-science-standard', '科学', 'W020220420582355009892', '从物质、能量、生命与地球等主题查各学段要求。'),
  standard('physics-middle-standard', '物理', 'W020220420582357585169', '按物质、运动和相互作用、能量追踪初中概念。'),
  standard('chemistry-middle-standard', '化学', 'W020230605524875861384', '按组成、结构、性质和变化查初中要求。'),
  standard('biology-middle-standard', '生物学', 'W020220420582359998122', '沿结构、生命活动和环境查初中要求。'),
  standard('earth-middle-standard', '地理', 'W020220420582354066450', '查地球运动、区域和工具的学习要求。'),
  highStandard('physics-standard-2025', '物理', 'ab4e33603b33412e8602b95cf503329a', '按位移与加速度、机械能、万有引力和热学等要求查找对应内容。'),
  highStandard('chemistry-standard-2025', '化学', '012a6fa092e64556b9cf19eab62c57ff', '查物质的量、反应方向、电离平衡和微观结构的学习范围。'),
  highStandard('biology-standard-2025', '生物学', '7e8a5ed3b83445f1bdcc530de31c51af', '查细胞与能量、遗传与进化、稳态与调节、种群与群落等主题。'),
  highStandard('earth-standard-2025', '地理', '3ea28dcd0ec54aaea72b1bb12db8d159', '查大气、水体、产业区位、地球运动和区域协调等主题。'),
  pep('physics-eight-first', '初中', '物理', '八年级上册', '把生活中的运动、声音、光和物态变化同测量联系起来。'),
  pep('physics-eight-second', '初中', '物理', '八年级下册', '从受力图、压强与浮力过渡到功和机械能。'),
  pep('physics-nine', '初中', '物理', '九年级全一册', '读电路图与功率铭牌，分清温度、内能和热量。'),
  pep('physics-high-first', '高中', '物理', '必修第一册', '用图像读运动，再从受力推算加速度。'),
  pep('physics-high-second', '高中', '物理', '必修第二册', '把圆周运动、引力与机械能放在一起理解。'),
  pep('physics-high-third', '高中', '物理', '必修第三册', '把电势差、电流和能量转化连到一起。'),
  pep('physics-high-waves', '高中', '物理', '选择性必修第一册', '对照冲量、波动与光的图示推理。'),
  pep('physics-high-field', '高中', '物理', '选择性必修第二册', '从磁通量理解发电机与交变电流。'),
  pep('physics-high-modern', '高中', '物理', '选择性必修第三册', '理解热现象和光的量子性。'),
  pep('chemistry-nine-first', '初中', '化学', '九年级上册', '从日常变化追溯到分子、原子和方程式。'),
  pep('chemistry-nine-second', '初中', '化学', '九年级下册', '查溶液、金属和常见酸碱的例子。'),
  pep('chemistry-high-first', '高中', '化学', '必修第一册', '从物质的量、氧化还原和元素周期律读懂化学符号。'),
  pep('chemistry-high-second', '高中', '化学', '必修第二册', '看反应速率、反应限度与生活中的有机化合物。'),
  pep('chemistry-high-reactions', '高中', '化学', '选择性必修 1 化学反应原理', '追踪反应中的能量、平衡和电荷。'),
  pep('chemistry-high-structure', '高中', '化学', '选择性必修 2 物质结构与性质', '对照分子空间结构与宏观性质。'),
  pep('biology-seven-first', '初中', '生物学', '七年级上册', '识别细胞和生物体的结构层次。'),
  pep('biology-high-cell', '高中', '生物学', '必修 1 分子与细胞', '用能量与物质流动理解光合作用和呼吸。'),
  pep('biology-high-heritage', '高中', '生物学', '必修 2 遗传与进化', '用概率解释性状分离与种群变化。'),
  pep('biology-high-homeostasis', '高中', '生物学', '选择性必修 1 稳态与调节', '辨认稳态调节中传递信息的环节。'),
  pep('biology-high-ecology', '高中', '生物学', '选择性必修 2 生物与环境', '从种群增长转到群落和生态系统。'),
  pep('earth-seven-first', '初中', '地理', '七年级上册', '用地球仪和地图理解位置、方向和气候。'),
  pep('earth-seven-second', '初中', '地理', '七年级下册', '用大洲、地区和国家的案例练习读图和比较。'),
  pep('earth-eight-first', '初中', '地理', '八年级上册', '查中国地势、河流、自然资源、人口与产业的分布。'),
  pep('earth-eight-second', '初中', '地理', '八年级下册', '对照不同地区的自然环境、生产与生活。'),
  pep('earth-high-first', '高中', '地理', '必修第一册', '把水、大气、地表和自然灾害连到一起。'),
  pep('earth-high-second', '高中', '地理', '必修第二册', '比较人口、城镇、产业和交通布局背后的条件。'),
  pep('earth-high-nature', '高中', '地理', '选择性必修 1 自然地理基础', '借剖面和示意图理解地球运动、地形、天气与水。'),
  pep('earth-high-region', '高中', '地理', '选择性必修 2 区域发展', '按资源、产业与区域联系追踪一项决策的影响。'),
  {
    id: 'earth-china', title: '国情 · 中国概况与地理', author: '中国政府网',
    edition: '国情栏目', url: 'https://www.gov.cn/guoqing/',
    note: '核对海陆位置、面积和省级行政区数量。地势图在“地理”栏目。',
  },
  {
    id: 'earth-statistics', title: '中华人民共和国 2024 年国民经济和社会发展统计公报', author: '国家统计局',
    edition: '2025 年 2 月 28 日发布', url: 'https://www.stats.gov.cn/sj/zxfb/202502/t20250228_1958817.html',
    note: '从第一部分表 1 核对人口数和构成。使用这组历史数据时请同时阅读注释中的统计范围。',
  },
  {
    id: 'earth-region', title: 'World Regional Geography: People, Places and Globalization', author: 'Royal Berglee',
    edition: 'Saylor Academy · 2012 年版', url: 'https://saylordotorg.github.io/text_world-regional-geography-people-places-and-globalization/',
    note: '英语公开教材。选读自然地理和区域案例，较早版次的统计数字请配合当年口径解读。',
  },
  {
    id: 'earth-mapping', title: 'Essentials of Geographic Information Systems', author: 'Saylor Academy',
    edition: '2012 年开放改编版', url: 'https://saylordotorg.github.io/text_essentials-of-geographic-information-systems/',
    note: '英语公开教材。从地图比例尺和投影开始，查空间数据、遥感影像和图层运算。',
  },
  {
    id: 'earth-people', title: 'Introduction to Sociology 3e', author: 'Tonja R. Conerly、Kathleen Holmes、Asha Lal Tamang 等',
    edition: 'OpenStax · 第 3 版 · 2021', url: 'https://openstax.org/books/introduction-sociology-3e/pages/preface',
    note: '第 20 章用于核对人口统计、迁移和城镇化的概念。各地划分城镇人口的标准可能不同。',
  },
  {
    id: 'earth-jetstream', title: 'JetStream', author: '美国国家海洋和大气管理局',
    edition: '天气与海洋线上课程', url: 'https://www.noaa.gov/jetstream',
    note: '英语科普课程。对照海陆风、气压带和海洋环流的图示，注意不同尺度的空气与海水运动。',
  },
  {
    id: 'earth-enso-index', title: 'Climate Variability: Oceanic Niño Index', author: '美国国家海洋和大气管理局',
    edition: 'NOAA Climate.gov 专题', url: 'https://www.climate.gov/news-features/understanding-climate/climate-variability-oceanic-nino-index',
    note: '从海温距平图认识传统海洋尼诺指数，注意基准期和连续月份的定义。',
  },
  {
    id: 'earth-principles', title: 'Principles of Earth Science', author: 'K. Sean Daniels、Katharine Solada、Jeremy Randolph-Flagg',
    edition: 'Open Oregon · 修订第 2 版', url: 'https://openoregon.pressbooks.pub/principlesofearthscience2e/',
    note: '英语公开教材。适合对照地图、地貌剖面和天气过程示意图，练习用证据推断。',
  },
  {
    id: 'earth-geology', title: 'Physical Geology', author: 'Karla Panchuk，改编自 Steven Earle 同名教材',
    edition: '萨斯喀彻温大学 · 第 1 版', url: 'https://www.saskoer.ca/physicalgeology/',
    note: '英语公开教材。把岩石、地层、流域、地震和板块边界放回同一套地球系统中。',
  },
  {
    id: 'earth-hko', title: '气象与地球科学教育资源', author: '香港天文台', edition: '简体中文网页',
    url: 'https://www.hko.gov.hk/sc/education/edu.htm',
    note: '公开科普文章。结合本地天气实例读锋面、气压与气候常值，部分术语使用香港地区译名。',
  },
  {
    id: 'physics-college', title: 'College Physics 2e', author: 'Paul Peter Urone、Roger Hinrichs 等',
    edition: 'OpenStax · 第 2 版 · 2022', url: 'https://openstax.org/books/college-physics-2e/pages/preface',
    note: '英语公开教材。用代数和示意图讲物理，适合沿例题复核单位与数量级。',
  },
  {
    id: 'physics-university', title: 'University Physics Volume 1', author: 'William Moebs、Samuel J. Ling、Jeff Sanny',
    edition: 'OpenStax · 第 1 卷 · 2016', url: 'https://openstax.org/books/university-physics-volume-1/pages/preface',
    note: '英语公开教材。适合进一步用微积分讨论变化的力、速度、能量与波。',
  },
  {
    id: 'physics-university-two', title: 'University Physics Volume 2', author: 'William Moebs、Samuel J. Ling、Jeff Sanny',
    edition: 'OpenStax · 第 2 卷 · 2016', url: 'https://openstax.org/books/university-physics-volume-2/pages/preface',
    note: '英语公开教材。第 4 章用热量和功的方向比较制冷机和热泵，注意不同性能系数的分子。',
  },
  {
    id: 'physics-university-three', title: 'University Physics Volume 3', author: 'William Moebs、Samuel J. Ling、Jeff Sanny',
    edition: 'OpenStax · 第 3 卷 · 2016', url: 'https://openstax.org/books/university-physics-volume-3/pages/preface',
    note: '英语公开教材。第 5 章讨论相对论中的时间测量，第 6 章讨论物质波与动量。',
  },
  {
    id: 'chemistry-saylor', title: 'General Chemistry: Principles, Patterns, and Applications', author: 'Saylor Academy 改编',
    edition: '开放教材 · 1.0 版', url: 'https://saylordotorg.github.io/text_general-chemistry-principles-patterns-and-applications-v1.0/',
    note: '英语公开教材。按章节查看最简式、反应质量关系、气体分压、溶解平衡、速率和熵。原版作者按授权方要求未署名。',
  },
  {
    id: 'earth-psu', title: 'ASTRO 801: Planets, Stars, Galaxies, and the Universe', author: 'Chris Palma 等，宾夕法尼亚州立大学',
    edition: '地球与矿物科学学院 · 开放课程', url: 'https://courses.ems.psu.edu/astro801/',
    note: '英语公开课程。先读第 4 课的恒星距离、亮度和速度，再对照第 9、10 课的星系距离阶梯与宇宙膨胀。',
  },
  {
    id: 'earth-qgis', title: 'QGIS Desktop User Guide', author: 'QGIS 项目组',
    edition: '3.40 版 · 24.1 地理处理算法', url: 'https://docs.qgis.org/3.40/en/docs/user_manual/processing_algs/qgis/index.html',
    note: '英语官方技术手册。对照交集和反距离加权示意，注意距离幂指数的选择。课程采用纸面算例，无需安装软件。',
  },
  {
    id: 'chemistry-open', title: 'Chemistry 2e', author: 'Paul Flowers 等',
    edition: 'OpenStax · 第 2 版 · 2019', url: 'https://openstax.org/books/chemistry-2e/pages/preface',
    note: '英语公开教材。适合通过微观图、物质的量与曲线复核日常化学现象。',
  },
  {
    id: 'biology-concepts', title: 'Concepts of Biology', author: 'Samantha Fowler、Rebecca Roush、James Wise',
    edition: 'OpenStax · 2013', url: 'https://openstax.org/books/concepts-biology/pages/preface',
    note: '英语公开教材。面向非生物专业读者，适合先看图解和生活实例。',
  },
  {
    id: 'biology-open', title: 'Biology 2e', author: 'Mary Ann Clark、Matthew Douglas 等',
    edition: 'OpenStax · 第 2 版 · 2018', url: 'https://openstax.org/books/biology-2e/pages/preface',
    note: '英语公开教材。把物质与能量的追踪方法从细胞延伸到生态系统。',
  },
  {
    id: 'biology-anatomy', title: 'Anatomy and Physiology 2e', author: 'J. Gordon Betts 等',
    edition: 'OpenStax · 第 2 版 · 2022', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/preface',
    note: '英语公开教材。适合对照器官结构图理解循环、呼吸和稳态。',
  },
  {
    id: 'earth-astronomy', title: 'Astronomy 2e', author: 'Andrew Fraknoi、David Morrison 等',
    edition: 'OpenStax · 第 2 版 · 2022', url: 'https://openstax.org/books/astronomy-2e/pages/preface',
    note: '英语公开教材。用轨道、光谱和几何图理解月相、季节和天体距离。',
  },
]

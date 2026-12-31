import type { Lesson } from '../../src/model'

export const earthBridges: Lesson[] = [
  {
    id: 'earth-latitude', subject: 'earth', stage: '高中', unit: '地图与空间',
    title: '比较不同纬度上经度一度对应的距离', aliases: ['纬线圈', '经度差', '地球半径', '经纬网距离'], needs: ['earth-coordinate', 'math-circle', 'math-right-trig'], minutes: 6,
    hook: '地图上两个方格都跨了 1° 经度，位于赤道附近的方格和北纬 60° 的方格一样宽吗？',
    body: '把地球近似成半径 R 的球体，经线在两极相交，纬线圈向两极逐渐缩小。在过地轴的剖面上，从地心连到地表点，若该点纬度记作 φ，这条长为 R 的线与赤道平面的夹角就是 φ 的绝对值。从地表点向地轴作垂线，得到以地球半径为斜边的直角三角形。平行于赤道平面的直角边长为 $R\\cos\\varphi$。这段垂线正是纬线圈的半径。\n沿该纬线走过 1° 经度，路程约为纬线周长的 1/360。赤道周长取 40000 千米时，得到约 $111\\cos\\varphi$ 千米。这里算的是沿纬线走的弧长，远距离时不能把它直接当作两点间的最短航程。',
    example: '赤道周长约 40000 千米，除以 360 得每度约 111 千米。北纬 60° 的纬线圈半径是赤道半径的 cos 60°＝0.5 倍，周长也缩成一半。沿该纬线跨 1° 经度约走 111×0.5＝55.5 千米。横向方格等宽的地图会掩盖这个差异。',
    quiz: ['把地球视为球体，赤道上每 1° 经度约 111 千米。南纬 60° 处沿纬线向东走过 4° 经度，约多少千米？已知 cos 60° = 0.5。', '222 千米', '444 千米', '55.5 千米', '南北纬 60° 的纬线圈同样大。每度约 111 × 0.5 = 55.5 千米，4 度合计 222 千米。'],
    refs: [['earth-mapping', '2.2 坐标系统、比例尺与地图投影', 'https://saylordotorg.github.io/text_essentials-of-geographic-information-systems/s06-02-map-scale-coordinate-systems-a.html'], ['earth-region', '1.1 经纬网与地球的基本地理概念', 'https://saylordotorg.github.io/text_world-regional-geography-people-places-and-globalization/s04-01-geography-basics.html'], ['earth-astronomy', '4.1 地球上的经纬度与天空坐标', 'https://openstax.org/books/astronomy-2e/pages/4-1-earth-and-sky']],
  },
  {
    id: 'earth-paleomagnetism', subject: 'earth', stage: '高中', unit: '板块与地震',
    title: '从海岭两侧对称的磁性条带读海底扩张证据', aliases: ['古地磁', '磁极倒转', '海底扩张', '磁异常条带'], needs: ['earth-plates', 'physics-magnet'], minutes: 6,
    hook: '海岭两侧相隔很远的海底岩石，为什么会留下像两排镜像条纹一样的记录？',
    body: '海岭附近形成的岩石冷却时，一些矿物能保留当时地磁场方向的信息。地球的磁场极性在地质历史中多次倒转。海岭不断形成新洋壳，旧洋壳向两侧移动，不同时期形成的岩石就留下不同磁性记录。\n在两侧扩张速度相近的简化图上，从海岭向外读，正向与反向的先后次序应大致对应。在一次极性保持不变的时期内，新洋壳不断向外移。若这段时间单侧扩张速率近似不变，单侧条带的宽度就约等于这个速率乘以持续时间。',
    example: '把一张假想剖面从西往东读，三条带依次宽 12、3、8 千米，接着是海岭，向东三条带宽 8、4、11 千米。照纸面顺序，第一对是 12 和 8，看似不像。\n把两根手指都放到海岭上，分别向外移。西侧读到 8、3、12，东侧读到 8、4、11，两边极性都是正、反、正，顺序相同，宽度也接近。这支持两侧大致对称扩张。',
    quiz: ['海岭轴线处持续形成新洋壳，两侧对称扩张，没有断层错开。从中心向一侧依次见到“正、反、正”三条带。最年轻的洋壳在哪里？', '最靠近海岭中心的条带', '离海岭中心最远的条带', '两条正向带中，同样年轻', '新洋壳在海岭附近形成，随后向外移动。地磁方向可多次重复，极性相同并不说明年龄相同。'],
    refs: [['earth-geology', '3.4 地球磁场和磁极倒转', 'https://www.saskoer.ca/physicalgeology/chapter/3-4-earths-magnetic-field-2/'], ['earth-geology', '4.3 古地磁与海底扩张证据', 'https://www.saskoer.ca/physicalgeology/chapter/4-3-geological-renaissance-of-the-mid-20th-century-2/'], ['earth-principles', '7.3 洋底磁性条带与板块运动', 'https://openoregon.pressbooks.pub/principlesofearthscience2e/chapter/7-3-geological-renaissance-of-the-mid-20th-century-2/']],
  },
  {
    id: 'earth-angular-size', subject: 'earth', stage: '高中', unit: '遥远的宇宙',
    title: '从月亮看起来有多大，区分张角和实际直径', aliases: ['角直径', '张角', '角分', '角秒', '小角近似'], needs: ['earth-solar', 'math-radian', 'math-ratio'], minutes: 5,
    hook: '日食照片上，月亮有时能挡住整个太阳。太阳和月亮的实际直径也差不多吗？',
    body: '从观察点向天体两侧边缘各画一条线，这两条线的夹角叫角直径。当天体直径远小于距离时，用弧度表示的角直径近似等于实际直径除以距离。比较前要统一两个长度的单位。\n同一物体离得越远，张角越小。天文学中常用角分、角秒表示很小的角度，1° 等于 60 角分，1 角分等于 60 角秒。讨论日月大小可看教材图片，切勿直接看太阳。',
    example: '远处圆盘直径 10 厘米，距离 10 米。先把 10 米化成 1000 厘米，角直径约 10÷1000＝0.01 弧度。另一圆盘直径 1 厘米，距离 1 米，角直径约 1÷100＝0.01 弧度。直径和距离同缩为十分之一，眼前张角近似不变。',
    quiz: ['两颗遥远天体的直径都远小于各自的距离。乙的直径是甲的 3 倍，距离却是甲的 6 倍，乙的角直径约为甲的多少？', '一半', '两倍', '十八倍', '角直径近似与直径成正比、与距离成反比。乙与甲相比，3 ÷ 6 = 1/2。'],
    refs: [['earth-astronomy', '2.1 天球上的角度与角距离', 'https://openstax.org/books/astronomy-2e/pages/2-1-the-sky-above'], ['earth-astronomy', '4.7 从日月视直径理解日食和月食', 'https://openstax.org/books/astronomy-2e/pages/4-7-eclipses-of-the-sun-and-moon'], ['earth-astronomy', '18.3 恒星直径的测定', 'https://openstax.org/books/astronomy-2e/pages/18-3-diameters-of-stars'], ['earth-psu', '第 10 课 · 大爆炸理论中标准尺与视角大小的关系', 'https://courses.ems.psu.edu/astro801/content/l10_p7.html']],
  },
  {
    id: 'earth-candle', subject: 'earth', stage: '大学', unit: '遥远的宇宙',
    title: '用造父变星把近邻恒星的距离尺延伸到星系', aliases: ['标准烛光', '造父变星', '周光关系', '宇宙距离阶梯'], needs: ['earth-parallax', 'earth-luminosity', 'math-root'], minutes: 6,
    hook: '星系太远，年视差小到难以测出。天文学家怎样知道它比另一座星系远多少？',
    body: '造父变星会有规律地变亮和变暗。同一类型的造父变星，其脉动周期与平均光度有可校准的关系。先用近处样本的视差和接收亮度标定这条关系，再从远处同类变星的周期估计真实光度。\n已知真实光度，就能结合接收到的平均亮度反推距离。比较同光度的星时，亮度若为原来的 1/4，距离就是原来的 2 倍。实际工作需要处理尘埃消光、星的类别和测量误差。',
    example: '校准星距离 2000 秒差距。远处同类变星有相同周期，按模型取相同平均光度。若校正后接收的平均亮度只有前者的 1/25，它的光就分散在 25 倍的球面积上。面积与距离的平方成正比，距离比为 25 开平方得 5，所以距离为 5×2000＝10000 秒差距。',
    quiz: ['两颗同类造父变星的平均光度相同。消光已校正，乙的平均接收亮度只有甲的 1/16。甲距离 5000 秒差距，乙距离约多少？', '20000 秒差距', '80000 秒差距', '1250 秒差距', '同光度时接收亮度与距离平方成反比。距离比为 16 的平方根，即 4。乙的距离为 4 × 5000 秒差距。'],
    refs: [['earth-astronomy', '19.3 变星与宇宙距离测量', 'https://openstax.org/books/astronomy-2e/pages/19-3-variable-stars-one-key-to-cosmic-distances'], ['earth-astronomy', '26.4 河外星系的距离尺度', 'https://openstax.org/books/astronomy-2e/pages/26-4-the-extragalactic-distance-scale'], ['earth-astronomy', '17.1 恒星的亮度和光度', 'https://openstax.org/books/astronomy-2e/pages/17-1-the-brightness-of-stars'], ['earth-psu', '第 9 课 · 距离阶梯中的造父变星', 'https://courses.ems.psu.edu/astro801/content/l9_p8.html']],
  },
]

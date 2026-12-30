import {ArrowDown01, ArrowDownUp, ArrowLeftRight, Boxes, Calculator, ChartNoAxesCombined, CircleDashed, CircleEqual, CirclePlus, Columns3, Copy, CornerDownRight, Cuboid, Diff, GitFork, Grid2x2, Grip, ListOrdered, Minus, Scaling, RulerDimensionLine, SquareDashed, Table, Tally5, Timer, X, ZoomIn} from 'lucide-react'
import {Activity, AlignLeft, Atom, AudioLines, Binary, Blocks, BookOpen, Box, Brain, Briefcase, Braces, ChartColumn, Clock3, Coins, Compass, Divide, Dices, Equal, Feather, Flame, FlaskConical, Focus, Globe, Hammer, Hash, HeartPulse, Hexagon, Languages, Leaf, Lightbulb, Magnet, MessageSquareText, Microscope, Move, Music, Network, Palette, PenLine, Percent, Pi, Plus, Ruler, Shapes, Sigma, Square, Table2, Thermometer, Triangle, TrendingUp, Waves, Waypoints, Zap } from 'lucide-react'
import type { Point as Lesson } from './model'
import {areas} from './subjects'

// 同一段里相邻的基础课需靠轮廓也能区分。
const math:Record<string, [typeof Hash,string]>={
  'math-pair':[Copy,'#ae6a28'], 'math-pattern':[Boxes,'#9164b7'],
  'math-digits':[ArrowDown01,'#3866c9'], 'math-place-value':[Columns3,'#7956b1'],
  'math-carry':[CirclePlus,'#24798c'], 'math-solid':[Cuboid,'#7563b9'],
  'math-compare':[ArrowDownUp,'#bd6a38'], 'math-split':[GitFork,'#188668'],
  'math-borrow':[Minus,'#217695'], 'math-money':[Coins,'#bc761c'],
  'math-flat':[Grid2x2,'#9b59b6'], 'math-tally':[Tally5,'#c05757'],
  'math-difference':[Diff,'#4465bf'], 'math-hundreds':[ListOrdered,'#6759aa'],
  'math-written-add':[Calculator,'#298881'],'math-written-sub':[Minus,'#2565b3'],
  'math-groups':[Grip,'#ac6823'], 'math-tables':[X,'#2570b5'],
  'math-cycle':[CircleDashed,'#ad4e82'], 'math-minutes':[Timer,'#4863b3'],
  'math-direction':[Compass,'#07857c'], 'math-corner':[CornerDownRight,'#8755b3'],
  'math-balance':[CircleEqual,'#8755b3'], 'math-large':[ZoomIn,'#6469ad'],
  'math-grid':[Table,'#5d66c3'], 'math-lines':[ArrowLeftRight,'#217695'],
  'math-chart':[ChartNoAxesCombined,'#237c9c'], 'math-symmetry':[SquareDashed,'#9b59b6'],
  'math-scale':[Scaling,'#297e85'],
  'math-length':[RulerDimensionLine,'#b4721f']
}

const symbols:[RegExp,typeof Hash,string][]=[
  [/点数|点数与总数/,Hash,'#2565b3'],[/加法与减法/,Plus,'#21769a'],[/十进制|数位|凑十/,Binary,'#6060ba'],
  [/乘法与除法|余数/,Divide,'#07857c'],[/长度|距离|半径/,Ruler,'#b4721f'],[/混合运算|分配律|数列/,Sigma,'#8755b3'],
  [/三角|角度|坡度/,Triangle,'#11779a'],[/体积|立体|表面积/,Box,'#6970b3'],[/周长|面积/,Square,'#3e8791'],
  [/形状|图形|形态/,Shapes,'#9758a8'],[/分数|比例|百分/,Percent,'#227f73'],[/导数|求导|极限|积分|弧度|圆周/,Pi,'#855ec9'],
  [/函数|斜率|上升|曲线|预测/,TrendingUp,'#197baa'],[/向量|坐标|位移/,Waypoints,'#3c77b5'],
  [/平均|方差|统计|图表|条形图/,ChartColumn,'#9758a8'],[/概率|随机|抽样/,Dices,'#534faf'],
  [/词元|语言模型|文本|句子|说话|口语/,MessageSquareText,'#0e7c7e'],[/方向|地形|经纬/,Compass,'#33897e'],
  [/分类|配对|归类|匹配/,Blocks,'#c07d17'],[/变量|程序|表达式|循环|代码/,Braces,'#256aab'],
  [/表格|矩阵|记录/,Table2,'#5f65bb'],[/利润|成本|价格|收入|利息/,Coins,'#b0751b'],
  [/电流|电压|电能|功率|电池/,Zap,'#bd7622'],[/方程|等式/,Equal,'#3e62bc'],
  [/编码|数据/,Binary,'#156a9c'],[/通信|网络|关联/,Network,'#5f63a4'],[/方向|位置|移动|位移/,Move,'#2176ad'],
  [/形状|晶体|结构/,Hexagon,'#6c62b1'],[/磁场|磁铁/,Magnet,'#bf644e'],[/声波|水|海/,Waves,'#167eab'],
  [/温度|热量/,Thermometer,'#b7565c'],[/燃烧/,Flame,'#c86538'],[/分子|原子/,Atom,'#8e5cac'],
  [/混合|溶液|浓度/,FlaskConical,'#387d96'],[/生命|细胞/,Microscope,'#218478'],[/生物|植物|叶|生态/,Leaf,'#41874e'],
  [/健康|呼吸|心脏/,HeartPulse,'#c4576c'],[/世界|地球|气候/,Globe,'#177e89'],[/测量|心率/,Activity,'#187b90'],
  [/旋律|音乐/,Music,'#9552bc'],[/声音|节奏|音量/,AudioLines,'#9e5d8c'],[/光|拍摄/,Focus,'#4e75bc'],
  [/色彩|颜色|绘画/,Palette,'#ad629c'],[/时间|速度|时刻|钟/,Clock3,'#336cb0'],[/英语|翻译|读音/,Languages,'#296ba4'],
  [/写|修订|句子/,PenLine,'#5369bd'],[/诗|词语|段落/,Feather,'#8e659b'],[/阅读|书|导论/,BookOpen,'#4973a9'],
  [/注意|记忆|思维|心理/,Brain,'#945790'],[/理论|推理|逻辑/,Lightbulb,'#be7c2b'],[/管理|企业|市场/,Briefcase,'#9e6a3d'],
  [/劳动|工艺|制作/,Hammer,'#ab7331'],[/观点|论证/,AlignLeft,'#4a68ae']
]
export function symbol(l:Lesson){
  const personal=math[l.id]
  if(personal)return {Icon:personal[0],color:personal[1]}
  const item=symbols.find(([re])=>re.test(l.title))
  return item?{Icon:item[1],color:item[2]}:{Icon:areas[l.subject].icon,color:areas[l.subject].color}
}

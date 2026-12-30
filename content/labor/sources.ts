import type { Book, Reference } from '../../src/model'

export const books: Book[] = [
  {
    id: 'labor-child', title: '3–6 岁儿童学习与发展指南', author: '教育部', edition: '2012 年',
    url: 'https://www.moe.gov.cn/srcsite/A06/s3327/201210/t20121009_143254.html',
    note: '从通知末尾下载指南，按「健康」「社会」中的目标寻找陪伴建议。尊重孩子的节奏。',
  },
  {
    id: 'labor-kind', title: '幼儿园教育指导纲要（试行）', author: '教育部', edition: '2001 年',
    url: 'https://www.moe.gov.cn/srcsite/A06/s3327/200107/t20010702_81984.html',
    note: '第二部分按领域列出内容与要求，可以据此为孩子挑选力所能及的家庭活动。',
  },
  {
    id: 'labor-standard', title: '义务教育劳动课程标准', author: '教育部', edition: '2022 年版',
    url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/t20220420_619921.html',
    note: '教育部通知附件 17。第 11–12 页列出三类劳动与十个任务群。各学段单独编号，页码以正文印刷页为准。',
  },
  {
    id: 'labor-outline', title: '大中小学劳动教育指导纲要（试行）', author: '教育部', edition: '2020 年',
    url: 'https://www.moe.gov.cn/srcsite/A26/jcj_kcjcgh/202007/t20200715_472808.html',
    note: '第二部分可按学段查目标，第三部分讲怎样实践与反思，第四部分含安全风险防范。',
  },
  {
    id: 'labor-opinion', title: '关于全面加强新时代大中小学劳动教育的意见', author: '中共中央、国务院', edition: '2020 年',
    url: 'https://www.moe.gov.cn/jyb_xxgk/moe_1777/moe_1778/202003/t20200326_435127.html',
    note: '教育部网站全文。按括号中的序号定位家庭、学校和社会怎样协同开展劳动教育。',
  },
  {
    id: 'labor-household', title: '普通高中通用技术课程标准', author: '教育部', edition: '2017 年版 2020 年修订',
    url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
    note: '通知附件压缩包中选文件 12。正文第 18 页起是选择性必修「现代家政技术」，可与劳动实践对照。',
  },
  {
    id: 'labor-wash', title: 'Care Symbols · 纺织品维护标志', author: 'GINETEX 国际纺织品维护标志协会', edition: '英文图示指南',
    url: 'https://www.ginetex.net/GB/labelling/care-symbols.asp',
    note: '在 Washing 和 Drying 下对照水盆与方框图标。衣物上的完整维护说明优先。',
  },
  {
    id: 'labor-food', title: '食品安全五大要点手册', author: '世界卫生组织', edition: '2006 年',
    url: 'https://www.who.int/publications/i/item/9789241594639',
    note: '英文页面列出五个要点，选择 Chinese 可查中文手册。课程里的分区练习用图卡即可。',
  },
  {
    id: 'labor-volunteer', title: '志愿服务条例', author: '国务院', edition: '国务院令第 685 号 · 2017 年',
    url: 'https://www.gov.cn/zhengce/content/2017-09/06/content_5223028.htm',
    note: '第三章介绍活动约定、岗位匹配、培训和信息保护。学校活动还要向带队老师核对具体要求。',
  },
  {
    id: 'labor-practice', title: '大学生劳动教育理论与实践', author: '陈行、葛成飞', edition: '高等教育出版社 · 第 2 版 · 2026 年',
    url: 'https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=6744ad2fe4efbc722ba48804',
    note: '出版社书目页可展开图书目录。查第四章劳动安全与法规、第五章劳动实践。ISBN 9787040636888。',
  },
  {
    id: 'labor-college', title: '大学生劳动教育', author: '肖沙浪、黄毅华 主编', edition: '高等教育出版社 · 2026 年',
    url: 'https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=690a33bae119ac97291dbed9',
    note: '打开出版社的图书目录，在第四、七、八章查权益保护、校园生活、职业发展。ISBN 9787040659603。',
  },
]

export function standard(page: number, section: string): Reference {
  return ['labor-standard', '四、课程内容 · ' + section + '（第 ' + page + ' 页）',
    'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582367012450.pdf#page=' + (page + 8)]
}

export const low: Reference = ['labor-outline', '二（三）1 小学 · 低年级']
export const upper: Reference = ['labor-outline', '二（三）1 小学 · 中高年级']
export const middle: Reference = ['labor-outline', '二（三）2 初中 · 家政学习、生产劳动与服务性劳动']
export const senior: Reference = ['labor-outline', '二（三）3 普通高中 · 职业体验、生产与服务']
export const college: Reference = ['labor-outline', '二（三）5 普通高等学校 · 日常生活、服务和生产实践']
export const safety: Reference = ['labor-outline', '四（二）2 劳动安全风险防范与管理']
export const project: Reference = ['labor-outline', '三（二）3 项目实践']
export const reflect: Reference = ['labor-outline', '三（二）4 反思交流']

export function house(section: string): Reference {
  return ['labor-household', '四（二）1 现代家政技术 · ' + section + '（第 19 页）']
}

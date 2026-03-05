/**
 * 项目经历数据
 * 时间线展示用，按结束日期倒序（最新的排前面）
 */

export interface ExperienceItem {
  id: string;
  /** 项目名称 / 标题 */
  title: string;
  /** 任职公司 */
  company?: string;
  /** 项目简介 */
  description: string;
  /** 开始日期，用于排序与展示（如 "2022-01"） */
  dateStart: string;
  /** 结束日期（如 "2023-06"，进行中可用 "至今" 的展示文案） */
  dateEnd: string;
  /** 是否进行中（用于展示「至今」） */
  ongoing?: boolean;
  /** 项目/经历配图 */
  image?: string;
  /** 主要成果 / 关键成果 */
  outcomes: string[];
  /** 担任角色 */
  role: string;
}

/** 按结束时间倒序：时间最大的排前面 */
export function sortExperiencesNewestFirst(
  items: ExperienceItem[]
): ExperienceItem[] {
  return [...items].sort((a, b) => {
    if (a.ongoing && !b.ongoing) return -1
    if (!a.ongoing && b.ongoing) return 1
    return b.dateEnd.localeCompare(a.dateEnd)
  })
}

export const experiences: ExperienceItem[] = [
  {
    id: '1',
    title: '电商中台系统',
    company: '某互联网公司',
    description: '负责交易与订单中台的架构设计与核心模块开发，支撑多业务线接入。',
    dateStart: '2023-03',
    dateEnd: '2024-12',
    ongoing: true,
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
    outcomes: [
      '订单量承载提升 3 倍，支撑大促零故障',
      '推动接口标准化，接入效率提升 40%',
    ],
    role: '前端负责人',
  },
  {
    id: '2',
    title: '数据可视化平台',
    company: '某科技公司',
    description: '从 0 到 1 搭建内部数据看板，支持多维度筛选与导出。',
    dateStart: '2022-01',
    dateEnd: '2023-02',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    outcomes: [
      '覆盖 10+ 业务线，日活 200+',
      '报表生成耗时从 5 分钟降至 30 秒',
    ],
    role: '核心开发',
  },
  {
    id: '3',
    title: '移动端 H5 营销活动',
    company: '某零售企业',
    description: '负责大促与日常活动的 H5 页面开发与性能优化。',
    dateStart: '2021-06',
    dateEnd: '2021-12',
    outcomes: [
      '首屏加载时间优化至 1.5s 内',
      '完成 20+ 活动页交付',
    ],
    role: '前端开发',
  },
]

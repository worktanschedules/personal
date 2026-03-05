/**
 * 项目经历时间线组件
 * 时间最大的排前面；展示：标题、简介、日期区间、图片、主要成果、担任角色
 */

import {
  experiences,
  sortExperiencesNewestFirst,
  type ExperienceItem,
} from '../data/experiences'

export interface ProjectTimelineProps {
  /** 经历列表，不传则使用 data/experiences */
  items?: ExperienceItem[];
  /** 区块标题 */
  title?: string;
  /** 区块副标题 */
  subtitle?: string;
}

/** 格式化日期区间展示 */
function formatDateRange(item: ExperienceItem): string {
  const start = item.dateStart.replace(/-/g, '.')
  const end = item.ongoing ? '至今' : item.dateEnd.replace(/-/g, '.')
  return `${start} - ${end}`
}

export function ProjectTimeline({
  items,
  title = '项目经历',
  subtitle = '以时间线形式展示',
}: ProjectTimelineProps) {
  const sorted = sortExperiencesNewestFirst(items ?? experiences)

  return (
    <section
      className="py-16 md:py-24 px-4"
      aria-labelledby="timeline-heading"
    >
      <div className="container mx-auto max-w-4xl">
        <header className="text-center mb-12 md:mb-16">
          <h2
            id="timeline-heading"
            className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-gray-400 text-sm md:text-base">
              {subtitle}
            </p>
          )}
        </header>

        {/* 时间线：竖线 + 节点与卡片，桌面端左右交替 */}
        <ul className="relative list-none p-0 m-0">
          {/* 竖线（移动端左侧，桌面端居中） */}
          <li
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px -ml-px bg-gradient-to-b from-violet-500/50 via-fuchsia-500/30 to-transparent"
            aria-hidden
          />

          {sorted.map((item, index) => (
            <li
              key={item.id}
              className="relative pl-14 md:pl-0 pb-12 last:pb-0 md:flex md:items-start"
            >
              {/* 左侧区域（桌面端）：偶数索引放卡片 */}
              <div className="hidden md:flex md:flex-1 md:justify-end md:pr-6 md:min-w-0">
                {index % 2 === 0 && (
                  <div className="md:w-full md:max-w-md md:mt-4">
                    <TimelineCard item={item} />
                  </div>
                )}
              </div>

              {/* 节点圆点 */}
              <div
                className="absolute left-0 md:left-1/2 top-1 md:top-6 w-8 h-8 md:w-4 md:h-4 -ml-4 md:-ml-2 rounded-full bg-[#0a0a0a] border-2 border-violet-500 flex items-center justify-center z-10"
                aria-hidden
              >
                <span className="hidden md:block w-2 h-2 rounded-full bg-violet-400" />
              </div>

              {/* 右侧区域（桌面端）：奇数索引放卡片 */}
              <div className="hidden md:flex md:flex-1 md:justify-start md:pl-6 md:min-w-0">
                {index % 2 === 1 && (
                  <div className="md:w-full md:max-w-md md:mt-4">
                    <TimelineCard item={item} />
                  </div>
                )}
              </div>

              {/* 移动端：卡片始终在节点右侧 */}
              <div className="md:hidden mt-1">
                <TimelineCard item={item} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** 单条时间线卡片 */
function TimelineCard({ item }: { item: ExperienceItem }) {
  return (
    <article className="rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden transition-all duration-300 hover:border-violet-500/20">
      {/* 日期区间 + 角色：顶部条 */}
      <div className="px-4 py-3 border-b border-white/5 flex flex-wrap items-center justify-between gap-2">
        <time
          className="text-sm font-medium text-violet-300"
          dateTime={`${item.dateStart}/${item.dateEnd}`}
        >
          {formatDateRange(item)}
        </time>
        <span className="text-xs px-2.5 py-1 rounded-md bg-violet-500/20 text-violet-200 border border-violet-500/30">
          {item.role}
        </span>
      </div>

      <div className="p-4">
        {/* 项目标题 + 公司 */}
        <h3 className="text-lg font-semibold text-white">
          {item.title}
        </h3>
        {item.company && (
          <p className="text-sm text-gray-500 mt-0.5">{item.company}</p>
        )}

        {/* 简介 */}
        <p className="mt-2 text-gray-400 text-sm leading-relaxed">
          {item.description}
        </p>

        {/* 图片 */}
        {item.image && (
          <div className="mt-4 rounded-lg overflow-hidden aspect-video bg-gray-800/50">
            <img
              src={item.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* 主要成果 */}
        {item.outcomes.length > 0 && (
          <div className="mt-4">
            <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
              主要成果
            </h4>
            <ul className="list-none p-0 m-0 space-y-1.5">
              {item.outcomes.map((outcome, i) => (
                <li
                  key={i}
                  className="text-sm text-gray-400 flex items-start gap-2"
                >
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0"
                    aria-hidden
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  )
}

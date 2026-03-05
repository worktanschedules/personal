/**
 * 作品列表组件
 * 展示作品卡片：截图、标题、描述、技术栈标签；图片懒加载，支持点击进入详情
 */

import { projects } from '../data/projects'
import type { ProjectItem } from '../data/projects'

export interface WorksProps {
  /** 作品列表，不传则使用 data/projects */
  items?: ProjectItem[];
  /** 区块标题 */
  title?: string;
  /** 区块副标题/说明 */
  subtitle?: string;
}

export function Works({
  items = projects,
  title = '作品',
  subtitle = '部分项目与作品展示',
}: WorksProps) {
  return (
    <section
      className="py-16 md:py-24 px-4"
      aria-labelledby="works-heading"
    >
      <div className="container mx-auto max-w-6xl">
        {/* 区块标题 */}
        <header className="text-center mb-12 md:mb-16">
          <h2
            id="works-heading"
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

        {/* 卡片网格：移动端 1 列，平板 2 列，桌面 3 列 */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 list-none p-0 m-0">
          {items.map((item) => (
            <li key={item.id}>
              <WorkCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** 单张作品卡片：截图、标题、描述、技术栈标签 */
function WorkCard({ item }: { item: ProjectItem }) {
  const content = (
    <>
      {/* 截图区域：比例固定，懒加载 */}
      <div className="relative aspect-video w-full overflow-hidden rounded-t-xl bg-gray-800/50">
        {item.image ? (
          <img
            src={item.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-gray-500 text-sm"
            aria-hidden
          >
            暂无截图
          </div>
        )}
        {/* 顶部渐变遮罩，增强标题可读性（可选） */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          aria-hidden
        />
      </div>

      <div className="rounded-b-xl border border-white/10 border-t-0 bg-white/[0.03] px-4 py-4">
        <h3 className="text-lg font-semibold text-white line-clamp-1">
          {item.title}
        </h3>
        {item.description && (
          <p className="mt-2 text-gray-400 text-sm leading-relaxed line-clamp-2">
            {item.description}
          </p>
        )}
        {/* 技术栈标签 */}
        {item.tags && item.tags.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2 list-none p-0 m-0" aria-label="技术栈">
            {item.tags.map((tag) => (
              <li key={tag}>
                <span className="inline-block px-2.5 py-1 text-xs font-medium rounded-md bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 text-violet-200 border border-violet-500/30">
                  {tag}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )

  const className =
    'group block rounded-xl overflow-hidden border border-white/10 bg-white/[0.02] transition-all duration-300 hover:border-violet-500/30 hover:shadow-lg hover:shadow-violet-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] text-left'

  if (item.link) {
    return (
      <a
        href={item.link}
        className={className}
        aria-label={`查看作品：${item.title}`}
      >
        {content}
      </a>
    )
  }

  return (
    <article className={className}>
      {content}
    </article>
  )
}

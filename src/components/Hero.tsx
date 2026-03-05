/**
 * 首屏 Hero：个人头像、大标题、简介与欢迎语
 * 深色主题 + 渐变色强调，支持头像懒加载，移动端适配
 */

export interface HeroProps {
  /** 主标题 / 姓名 */
  title?: string;
  /** 欢迎语或副标题 */
  welcome?: string;
  /** 简介文案 */
  intro?: string;
  /** 头像图片地址，不传则显示首字母占位 */
  avatarSrc?: string;
  /** 头像 alt 文案，利于无障碍与 SEO */
  avatarAlt?: string;
}

const defaultTitle = '你的名字';
const defaultWelcome = '欢迎来到我的作品集';
const defaultIntro =
  '这里展示我的项目经历与作品，期待与您交流。';

export function Hero({
  title = defaultTitle,
  welcome = defaultWelcome,
  intro = defaultIntro,
  avatarSrc,
  avatarAlt = '个人头像',
}: HeroProps) {
  // 用于无头像时显示首字母
  const initial = title.charAt(0).toUpperCase();

  return (
    <section
      className="relative min-h-[85vh] flex flex-col items-center justify-center px-4 py-16 md:py-24 overflow-hidden"
      aria-label="首屏介绍"
    >
      {/* 背景渐变光晕，增加层次 */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        aria-hidden
      >
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-gradient-to-br from-violet-500/20 via-fuchsia-500/10 to-transparent blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-gradient-to-tl from-cyan-500/15 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
        {/* 头像：渐变描边 + 懒加载 */}
        <div className="mb-8 md:mb-10">
          <div className="relative p-1 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 shadow-lg shadow-fuchsia-500/20">
            <div className="rounded-full overflow-hidden bg-[#0a0a0a] ring-4 ring-[#0a0a0a] w-28 h-28 md:w-36 md:h-36">
              {avatarSrc ? (
                <img
                  src={avatarSrc}
                  alt={avatarAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center bg-gradient-to-br from-violet-600/40 to-fuchsia-600/40 text-4xl md:text-5xl font-bold text-white"
                  aria-hidden
                >
                  {initial}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 欢迎语：小标签 + 渐变色 */}
        <p className="text-sm md:text-base tracking-wide text-gray-400 uppercase mb-3">
          {welcome}
        </p>

        {/* 大标题：渐变色文字 */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 md:mb-6">
          <span
            className="bg-gradient-to-r from-white via-gray-200 to-violet-200 bg-clip-text text-transparent"
          >
            {title}
          </span>
        </h1>

        {/* 简介 */}
        <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-xl">
          {intro}
        </p>
      </div>
    </section>
  )
}

/**
 * 联系方式组件
 * 展示姓名、电话、邮箱信息，深色主题 + 渐变强调，所有联系方式可点击
 */

export interface ContactProps {
  /** 姓名 */
  name?: string;
  /** 电话号码（纯数字或带区号字符串） */
  phone?: string;
  /** 邮箱地址 */
  email?: string;
}

export function Contact({
  name = '你的名字',
  phone = '13800000000',
  email = 'you@example.com',
}: ContactProps) {
  return (
    <section
      className="py-16 md:py-24 px-4"
      aria-labelledby="contact-heading"
    >
      <div className="container mx-auto max-w-3xl">
        {/* 标题 */}
        <header className="text-center mb-10 md:mb-12">
          <h2
            id="contact-heading"
            className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-gray-200 to-violet-200 bg-clip-text text-transparent"
          >
            联系方式
          </h2>
          <p className="mt-2 text-gray-400 text-sm md:text-base">
            如有机会合作或面试，欢迎通过以下方式联系我。
          </p>
        </header>

        {/* 信息卡片 */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md shadow-lg shadow-black/30 px-6 py-6 md:px-8 md:py-8">
          <dl className="space-y-4 md:space-y-5">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5">
              <dt className="text-xs font-medium uppercase tracking-[0.2em] text-gray-400">
                姓名
              </dt>
              <dd className="text-base md:text-lg font-semibold text-white">
                {name}
              </dd>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5">
              <dt className="text-xs font-medium uppercase tracking-[0.2em] text-gray-400">
                电话
              </dt>
              <dd className="text-base md:text-lg">
                <a
                  href={`tel:${phone}`}
                  className="text-violet-200 hover:text-violet-100 underline underline-offset-4 decoration-violet-500/60 hover:decoration-violet-300 transition-colors"
                  aria-label={`拨打电话 ${phone}`}
                >
                  {phone}
                </a>
              </dd>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5">
              <dt className="text-xs font-medium uppercase tracking-[0.2em] text-gray-400">
                邮箱
              </dt>
              <dd className="text-base md:text-lg break-all">
                <a
                  href={`mailto:${email}`}
                  className="text-violet-200 hover:text-violet-100 underline underline-offset-4 decoration-violet-500/60 hover:decoration-violet-300 transition-colors"
                  aria-label={`发送邮件至 ${email}`}
                >
                  {email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

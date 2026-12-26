import type { ReactNode } from 'react'

/** Inner-page header: the crag painting as a shorter band, copy over the sky. */
export default function PageHero({ title, children, actions }: { title: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="relative isolate -mt-16 overflow-hidden bg-night text-cream">
      <picture>
        <source media="(max-width: 767px)" srcSet="/crag/scene-1200.webp" />
        <img
          src="/crag/scene-2496.webp"
          alt=""
          fetchPriority="high"
          className="absolute bottom-0 left-0 -z-20 h-80 w-full object-cover object-[57%_50%] [mask-image:linear-gradient(to_bottom,transparent,black_45%)] sm:h-[26rem] md:h-full md:object-[50%_62%] md:[mask-image:none]"
        />
      </picture>
      <div className="absolute inset-0 -z-10 hidden md:block md:bg-gradient-to-r md:from-night/85 md:via-night/50 md:to-night/0" />
      <div className="container-padding mx-auto max-w-7xl pb-52 pt-28 sm:pb-72 md:pb-28 md:pt-40 lg:pb-32">
        <div className="max-w-2xl">
          <h1 className="heading-xl">{title}</h1>
          <p className="body-lg mt-5 max-w-xl text-cream/90">{children}</p>
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  )
}

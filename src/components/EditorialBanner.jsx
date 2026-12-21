import Image from "next/image"

export function EditorialBannerBackdrop({ image, focus = "50% 50%", align = "center" }) {
  return (
    <>
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="banner-image object-cover"
        style={{ objectPosition: focus }}
      />
      <div
        aria-hidden="true"
        className={align === "left"
          ? "absolute inset-0 bg-linear-to-r from-church-900/95 via-church-900/75 to-church-900/35"
          : "absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,22,38,0.76)_0%,rgba(6,22,38,0.58)_43%,rgba(6,22,38,0.24)_100%)]"}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-church-900/65 via-transparent to-church-900/20" />
    </>
  )
}

export default function EditorialBanner({ image, title, description, icon: Icon, focus, children }) {
  return (
    <header className="relative isolate flex min-h-[18rem] items-center justify-center overflow-hidden bg-church-900 text-center text-white md:min-h-[22rem] xl:min-h-[25rem]">
      <EditorialBannerBackdrop image={image} focus={focus} />
      <div className="relative mx-auto w-full max-w-4xl px-6 pb-16 pt-12 md:pb-20 md:pt-16">
        {Icon && (
          <div className="mx-auto mb-4 flex size-11 items-center justify-center rounded-full border border-amber-200/30 bg-church-900/35 text-amber-200 sm:mb-5">
            <Icon aria-hidden="true" className="size-5 sm:size-6" />
          </div>
        )}
        <h1 className="text-balance font-serif text-4xl font-bold leading-tight tracking-tight drop-shadow-sm md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && <p className="mx-auto mt-4 max-w-xl text-pretty text-base font-medium leading-relaxed text-white/95 md:text-lg">{description}</p>}
        {children}
      </div>
    </header>
  )
}

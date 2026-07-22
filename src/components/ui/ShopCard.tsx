import { withBase } from '@/lib/assetPath'

type ShopCardProps = {
  name: string
  namePaiwan?: string | null
  category: string
  description: string
  illustration: string
  mapUrl?: string | null
  mapLabel: string
}

export function ShopCard({ name, namePaiwan, category, description, illustration, mapUrl, mapLabel }: ShopCardProps) {
  return (
    <article
      className="group bg-[var(--wood)] rounded-[2px] shadow-[var(--carve-inset)]
                 transition-all duration-[420ms] ease-[var(--ease-carve)]
                 hover:shadow-[var(--relief-raise)] hover:-translate-y-[2px]"
    >
      <div className="aspect-[4/3] bg-[var(--wood-deep)] overflow-hidden">
        <img
          src={withBase(illustration)}
          alt={`${name} 插畫`}
          loading="lazy"
          className="h-full w-full object-cover opacity-0 transition-opacity duration-[700ms] [&.loaded]:opacity-100"
          onLoad={(e) => e.currentTarget.classList.add('loaded')}
        />
      </div>
      <div className="p-5">
        <p className="text-[13px] tracking-[0.12em] text-[var(--clay-dim)] font-medium">{category}</p>
        <h3 className="mt-1 font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
          {name}
          {namePaiwan && (
            <span className="ml-2 font-['Fraunces'] italic font-medium text-base text-[var(--bead-teal)]">
              {namePaiwan}
            </span>
          )}
        </h3>
        <p className="mt-2 text-[17px] leading-[1.85] text-[var(--clay-dim)]">{description}</p>
        {mapUrl && (
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-[var(--clay-dim)] underline decoration-dotted underline-offset-4 hover:text-[var(--clay)] hover:decoration-solid"
          >
            {mapLabel}
          </a>
        )}
      </div>
    </article>
  )
}

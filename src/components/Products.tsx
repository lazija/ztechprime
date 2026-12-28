import { useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageProvider'
import { useGsapReveal } from '../lib/useGsapReveal'
import { products, type Product } from '../products'
import { SectionHeading } from './SectionHeading'

type ProductsProps = {
  onAsk: (message: string) => void
}

export function Products({ onAsk }: ProductsProps) {
  const { products: copy } = useLanguage().copy

  return (
    <section id={copy.id} className="scroll-mt-28 bg-paper px-5 py-20 md:scroll-mt-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label={copy.label} title={copy.title} intro={copy.intro} />

        <ul className="product-index">
          {products.map(({ id }) => (
            <li key={id}>
              <a href={`#${id}`}>
                <span className="product-index-name">{copy.items[id].name}</span>
                <span className="product-index-summary">{copy.items[id].summary}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-14 space-y-6 md:mt-16 md:space-y-8">
          {products.map((product) => (
            <ProductPanel key={product.id} product={product} onAsk={onAsk} />
          ))}
        </div>
        <p className="mt-6 text-[13px] text-mute">{copy.demoNote}</p>
      </div>
    </section>
  )
}

function ProductPanel({ product, onAsk }: { product: Product } & ProductsProps) {
  const { locale, copy } = useLanguage()
  const text = copy.products.items[product.id]
  const [view, setView] = useState(0)
  const rootRef = useRef<HTMLElement>(null)
  useGsapReveal(rootRef, { selector: '[data-reveal]' })

  const visit = (className: string) => (
    <a key="visit" className={className} href={product.href} target="_blank" rel="noopener">
      {text.link}
    </a>
  )
  const ask = (className: string) => (
    <a key="ask" className={className} href="#project-form" onClick={() => onAsk(text.message)}>
      {text.ask}
    </a>
  )

  return (
    <article
      ref={rootRef}
      id={product.id}
      aria-labelledby={`${product.id}-title`}
      className={`product product-${product.id}`}
    >
      <div className="product-copy" data-reveal>
        <p className="product-brand">
          <img
            src={product.logo.src}
            width={product.logo.width}
            height={product.logo.height}
            alt={product.logo.wordmark ? text.name : ''}
          />
          {product.logo.wordmark ? null : <span>{text.name}</span>}
        </p>
        <p className="product-audience">{text.audience}</p>
        <h3 id={`${product.id}-title`}>{text.title}</h3>
        <p className="product-body">{text.body}</p>
        <div className="product-actions">
          {product.lead === 'ask' ? [ask('product-link'), visit('product-secondary')] : [visit('product-link'), ask('product-secondary')]}
        </div>
      </div>

      <div className="product-visual" data-reveal>
        <div className="product-switch" role="group" aria-label={`${text.name}: ${copy.products.switchLabel}`}>
          {text.views.map((item, index) => (
            <button key={item.label} type="button" aria-pressed={view === index} onClick={() => setView(index)}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="product-stage">
          {product.shots.map((shot, index) => (
            <img
              key={shot.en}
              src={locale === 'en' ? shot.en : shot.local}
              alt={view === index ? text.views[index].alt : ''}
              aria-hidden={view !== index}
              className={`${shot.phone ? 'is-phone' : ''} ${view === index ? 'is-active' : ''}`.trim()}
              width={shot.phone ? 640 : 1600}
              height={shot.phone ? 1385 : 1000}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </div>

      <dl className="product-points" data-reveal>
        {text.points.map((point) => (
          <div key={point.title}>
            <dt>{point.title}</dt>
            <dd>{point.body}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

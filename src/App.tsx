import { useLayoutEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Contact } from './components/Contact'
import { DeliveryBackdrop } from './components/DeliveryScene'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Preview } from './components/Preview'
import { Process } from './components/Process'
import { Services } from './components/Services'
import { Stats } from './components/Stats'
import { Why } from './components/Why'
import { Work } from './components/Work'
import { content, type Lang } from './content'

interface AppProps {
  lang: Lang
}

export default function App({ lang }: AppProps) {
  const navigate = useNavigate()
  const copy = content[lang]

  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = copy.meta.title
  }, [copy.meta.title, lang])

  useLayoutEffect(() => {
    const root = document.documentElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    root.classList.add('motion')
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    const seen = new WeakSet<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || seen.has(entry.target)) return
          seen.add(entry.target)
          const node = entry.target as HTMLElement
          node.classList.add('is-in')
          const onEnd = (event: AnimationEvent) => {
            if (event.target !== node || event.animationName !== 'card-in') return
            node.classList.add('settled')
            node.removeEventListener('animationend', onEnd)
          }
          node.addEventListener('animationend', onEnd)
          io.unobserve(node)
        })
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    )
    nodes.forEach((node) => io.observe(node))
    return () => {
      io.disconnect()
      root.classList.remove('motion')
    }
  }, [lang])

  return (
    <>
      <Nav copy={copy} lang={lang} setLang={(next) => navigate(`/${next}`)} />
      <main id="main">
        <div className="relative isolate overflow-hidden lg:flex lg:min-h-[59rem] lg:flex-col lg:justify-center">
          <DeliveryBackdrop />
          <Hero copy={copy.hero} lang={lang} />
          <Stats items={copy.stats} lang={lang} />
        </div>
        <Process copy={copy.process} lang={lang} />
        <Preview copy={copy.preview} lang={lang} />
        <Why copy={copy.why} lang={lang} />
        <Services copy={copy.services} lang={lang} />
        <Work copy={copy.work} lang={lang} />
        <Contact copy={copy.contact} lang={lang} />
      </main>
      <Footer copy={copy} lang={lang} />
    </>
  )
}


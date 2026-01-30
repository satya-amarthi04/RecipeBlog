import { useRouter } from 'next/router'

export default function LanguageSwitcher() {
  const router = useRouter()
  const { locales, locale, pathname, asPath } = router

  const change = (l) => router.push(pathname, asPath, { locale: l })

  return (
    <div className="inline-flex gap-2">
      {locales.map((l) => (
        <button key={l} onClick={() => change(l)} className={l === locale ? 'font-bold' : ''}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

import { useRouter } from 'next/router'

export default function LanguageSwitcher() {
  const router = useRouter()
  const { locale, locales, asPath } = router

  const languages = {
    en: { flag: "🇬🇧", name: "English" },
    de: { flag: "🇩🇪", name: "Deutsch" },
    pl: { flag: "🇵🇱", name: "Polski" },
    ro: { flag: "🇷🇴", name: "Română" },
    cs: { flag: "🇨🇿", name: "Čeština" }
  }

  return (
    <div className="relative group">
      <button className="flex items-center space-x-2 px-3 py-2 rounded-lg border">
        <span>{languages[locale]?.flag}</span>
        <span>{languages[locale]?.name}</span>
      </button>
      
      <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 hidden group-hover:block">
        <div className="py-1">
          {locales.map((l) => (
            <a
              key={l}
              href={`/${l}${asPath}`}
              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              <span className="mr-2">{languages[l]?.flag}</span>
              {languages[l]?.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

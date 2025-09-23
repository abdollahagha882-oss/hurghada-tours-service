'use client'
import { useRouter } from 'next/navigation'

export default function LanguageSwitcher() {
  const router = useRouter()

  const languages = {
    en: { flag: "🇬🇧", name: "English" },
    de: { flag: "🇩🇪", name: "Deutsch" },
    pl: { flag: "🇵🇱", name: "Polski" },
    ro: { flag: "🇷🇴", name: "Română" },
    cs: { flag: "🇨🇿", name: "Čeština" }
  }

  const changeLanguage = (lang) => {
    // هنا سيتم تغيير اللغة
    console.log('Changing language to:', lang)
  }

  return (
    <div className="relative group">
      <button className="flex items-center space-x-2 px-3 py-2 rounded-lg border">
        <span>🇬🇧</span>
        <span>English</span>
      </button>
      
      <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 hidden group-hover:block">
        <div className="py-1">
          {Object.entries(languages).map(([code, lang]) => (
            <button
              key={code}
              onClick={() => changeLanguage(code)}
              className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              <span className="mr-2">{lang.flag}</span>
              {lang.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

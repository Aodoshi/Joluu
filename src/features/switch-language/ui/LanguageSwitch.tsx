import { useLanguage } from '@/shared/lib/i18n'

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex gap-1">
      {(['ru', 'ky'] as const).map((code) => (
        <button key={code} onClick={() => setLanguage(code)} aria-pressed={language === code}
          className="rounded-md px-2 py-1 text-xs text-slate-400 aria-pressed:bg-white/10 aria-pressed:text-white">
          {code === 'ru' ? 'Рус' : 'Кыр'}
        </button>
      ))}
    </div>
  )
}

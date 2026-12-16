import { useState } from 'react'
import { ArrowUpRight, Bell, Check, Headphones, Languages, MonitorCog, Moon, Sun, UserRound, Video } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { currentUser } from '@/entities/user/model/user'
import { useLanguage, type Language } from '@/shared/lib/i18n'

type Preferences = {
  theme: string
  noise: boolean
  meetingNotifications: boolean
  chatNotifications: boolean
}

function loadPreferences(): Preferences {
  const defaults: Preferences = { theme: 'light', noise: true, meetingNotifications: true, chatNotifications: true }
  try {
    const stored = localStorage.getItem('joluu-preferences')
    return stored ? { ...defaults, ...JSON.parse(stored) as Partial<Preferences> } : defaults
  } catch {
    return defaults
  }
}

export function SettingsPage() {
  const { t, language, setLanguage } = useLanguage()
  const [name, setName] = useState(localStorage.getItem('joluu-name') ?? currentUser.name)
  const [email, setEmail] = useState(localStorage.getItem('joluu-email') ?? currentUser.email)
  const [preferences, setPreferences] = useState(loadPreferences)
  const [saved, setSaved] = useState(false)

  const save = () => {
    localStorage.setItem('joluu-name', name)
    localStorage.setItem('joluu-email', email)
    localStorage.setItem('joluu-preferences', JSON.stringify(preferences))
    localStorage.setItem('joluu-theme', preferences.theme)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 1800)
  }

  return (
    <div className="mx-auto max-w-[1080px] px-5 py-7 md:px-8 md:py-9">
      <header className="mb-6">
        <p className="text-xs font-medium text-[#777a74]">{t('settings')}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#192a37]">{t('settings')}</h1>
      </header>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="border border-[#d9d5ca] bg-[#fbfaf6] px-5 md:px-7">
          <section className="grid gap-4 py-6 sm:grid-cols-[170px_1fr]">
            <div><h2 className="text-sm font-semibold">{t('profile')}</h2><p className="mt-1 text-xs text-[#85857d]">{t('identitySettings')}</p></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label><span className="mb-2 block text-xs font-medium">{t('name')}</span><Input value={name} onChange={(e) => setName(e.target.value)} className="h-10 border-[#d1cec4] bg-white shadow-none focus-visible:border-[#ca5137]" /></label>
              <label><span className="mb-2 block text-xs font-medium">{t('email')}</span><Input value={email} onChange={(e) => setEmail(e.target.value)} className="h-10 border-[#d1cec4] bg-white shadow-none focus-visible:border-[#ca5137]" /></label>
            </div>
          </section>
          <section className="grid gap-4 border-t border-[#e4e0d6] py-6 sm:grid-cols-[170px_1fr]">
            <div><h2 className="text-sm font-semibold">{t('language')}</h2><p className="mt-1 text-xs text-[#85857d]">{t('languageSettings')}</p></div>
            <div className="flex flex-wrap gap-2">
              {(['ru', 'ky'] as Language[]).map((item) => <button key={item} onClick={() => setLanguage(item)} className={`flex h-9 items-center gap-2 rounded-md border px-3 text-xs transition ${language === item ? 'border-[#192a37] bg-[#192a37] text-[#f3f1e9]' : 'border-[#d1cec4] bg-white text-[#777a74] hover:border-[#192a37]'}`}><Languages size={14} />{item === 'ru' ? 'Русский' : 'Кыргызча'}</button>)}
            </div>
          </section>
          <section className="grid gap-4 border-t border-[#e4e0d6] py-6 sm:grid-cols-[170px_1fr]">
            <div><h2 className="text-sm font-semibold">{t('appearance')}</h2><p className="mt-1 text-xs text-[#85857d]">{t('appearanceSettings')}</p></div>
            <div className="flex flex-wrap gap-2">
              {(['light', 'dark', 'system'] as const).map((item) => {
                const Icon = item === 'light' ? Sun : item === 'dark' ? Moon : MonitorCog
                return <button key={item} onClick={() => setPreferences((current) => ({ ...current, theme: item }))} className={`flex h-9 items-center gap-2 rounded-md border px-3 text-xs transition ${preferences.theme === item ? 'border-[#ca5137] bg-[#f0e2d9] text-[#a8432d]' : 'border-[#d1cec4] bg-white text-[#777a74] hover:border-[#192a37]'}`}><Icon size={14} />{item === 'light' ? t('light') : item === 'dark' ? t('dark') : t('system')}</button>
              })}
            </div>
          </section>
          <section className="grid gap-4 border-t border-[#e4e0d6] py-6 sm:grid-cols-[170px_1fr]">
            <div><h2 className="text-sm font-semibold">{t('audioVideo')}</h2><p className="mt-1 text-xs text-[#85857d]">{t('callQuality')}</p></div>
            <div className="divide-y divide-[#e4e0d6]">
              <div className="flex items-center justify-between gap-4 py-3 first:pt-0"><span className="flex items-center gap-2 text-xs"><Headphones size={14} className="text-[#85857d]" /> {t('speaker')}</span><select className="bg-white px-2 py-1 text-xs text-[#777a74] outline-none"><option>{t('defaultOutput')}</option><option>Built-in speakers</option></select></div>
              <label className="flex items-center justify-between gap-4 py-3 text-xs"><span className="flex items-center gap-2"><Video size={14} className="text-[#85857d]" /> {t('noise')}</span><input type="checkbox" checked={preferences.noise} onChange={(e) => setPreferences((current) => ({ ...current, noise: e.target.checked }))} className="accent-[#ca5137]" /></label>
            </div>
          </section>
          <section className="grid gap-4 border-t border-[#e4e0d6] py-6 sm:grid-cols-[170px_1fr]">
            <div><h2 className="text-sm font-semibold">{t('notifications')}</h2><p className="mt-1 text-xs text-[#85857d]">{t('keepInTouch')}</p></div>
            <div className="divide-y divide-[#e4e0d6]">
              <label className="flex items-center justify-between gap-4 py-3 text-xs first:pt-0"><span className="flex items-center gap-2"><Bell size={14} className="text-[#85857d]" /> {t('notificationMeeting')}</span><input type="checkbox" checked={preferences.meetingNotifications} onChange={(e) => setPreferences((current) => ({ ...current, meetingNotifications: e.target.checked }))} className="accent-[#ca5137]" /></label>
              <label className="flex items-center justify-between gap-4 py-3 text-xs"><span className="flex items-center gap-2"><UserRound size={14} className="text-[#85857d]" /> {t('notificationChat')}</span><input type="checkbox" checked={preferences.chatNotifications} onChange={(e) => setPreferences((current) => ({ ...current, chatNotifications: e.target.checked }))} className="accent-[#ca5137]" /></label>
            </div>
          </section>
          <div className="flex items-center justify-end gap-3 border-t border-[#e4e0d6] py-4">
            <span className={`flex items-center gap-1 text-xs text-[#59754c] transition ${saved ? 'opacity-100' : 'opacity-0'}`}><Check size={13} /> {t('saved')}</span>
            <Button onClick={save} className="h-9 gap-2 rounded-md bg-[#ca5137] px-4 text-xs text-white hover:bg-[#a8412d]">{t('save')} <ArrowUpRight size={14} /></Button>
          </div>
        </div>
        <aside className="border border-[#d9d5ca] bg-[#fbfaf6] p-5">
          <h2 className="text-sm font-semibold">{t('profile')}</h2>
          <div className="mt-4 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#dcc7a5] text-xs font-semibold text-[#573b2c]">{name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span>
            <div className="min-w-0"><p className="truncate text-sm font-medium">{name}</p><p className="truncate text-xs text-[#85857d]">{email}</p></div>
          </div>
          <p className="mt-5 border-t border-[#e4e0d6] pt-4 text-xs leading-5 text-[#777a74]">{t('settingsCopy')}</p>
        </aside>
      </div>
    </div>
  )
}

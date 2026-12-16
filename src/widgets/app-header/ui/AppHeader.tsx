import { CalendarDays, CirclePlus, House, LogIn, Settings2 } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { currentUser } from '@/entities/user/model/user'
import { LanguageSwitch } from '@/features/switch-language/ui/LanguageSwitch'
import { useLanguage } from '@/shared/lib/i18n'

const links = [
  { to: '/', key: 'home', Icon: House },
  { to: '/schedule', key: 'schedule', Icon: CalendarDays },
  { to: '/join', key: 'join', Icon: LogIn },
  { to: '/settings', key: 'settings', Icon: Settings2 },
] as const

export function AppHeader() {
  const { t } = useLanguage()
  const displayName = localStorage.getItem('joluu-name') ?? currentUser.name
  const initials = displayName.split(' ').map((part) => part[0]).slice(0, 2).join('').toLocaleUpperCase()

  return (
    <header className="relative z-20 border-b border-[#d9d5ca] bg-[#f3f1e9]/95">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-5 px-5 md:px-8">
        <NavLink to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="relative grid h-8 w-8 place-items-center rounded-[10px] bg-[#ca5137]">
            <span className="h-3 w-3 rotate-45 border-[2px] border-[#fffaf3]" />
            <span className="absolute bottom-[5px] right-[5px] h-1.5 w-1.5 rounded-full bg-[#f2c56b]" />
          </span>
          <span className="text-[17px] font-semibold tracking-[-0.06em]">joluu<span className="text-[#ca5137]">.</span></span>
        </NavLink>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
          {links.map(({ to, key, Icon }) => (
            <NavLink key={to} to={to} end
              className={({ isActive }) => `group flex items-center gap-2 rounded-full px-3.5 py-2 text-[12px] transition ${isActive ? 'bg-[#e7e2d7] font-semibold text-[#192a37]' : 'text-[#777a74] hover:bg-[#ece9e0] hover:text-[#192a37]'}`}>
              <Icon size={14} strokeWidth={1.8} /> {t(key)}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <LanguageSwitch />
          <span className="hidden h-6 w-px bg-[#d9d5ca] sm:block" />
          <div className="flex items-center gap-2 rounded-full text-left">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#dcc7a5] text-[10px] font-semibold text-[#573b2c]">{initials}</span>
            <span className="hidden text-xs font-medium sm:block">{displayName.split(' ')[0]}</span>
          </div>
          <Button
            render={<NavLink to="/schedule" className="hidden sm:inline-flex" />}
            className="h-9 gap-1.5 rounded-full bg-[#ca5137] px-4 text-xs text-[#fffaf3] hover:bg-[#a8412d]"
          >
            <CirclePlus size={14} /> {t('create')}
          </Button>
        </div>
      </div>
      <nav className="flex gap-1 overflow-x-auto border-t border-[#e5e1d7] px-4 py-2 md:hidden">
        {links.map(({ to, key, Icon }) => (
          <NavLink key={to} to={to} end className={({ isActive }) => `flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs ${isActive ? 'bg-[#e7e2d7] font-medium text-[#192a37]' : 'text-[#777a74]'}`}>
            <Icon size={13} /> {t(key)}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Mic, MicOff, Video, VideoOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { loadMeetings } from '@/entities/meeting/model/meeting'
import { useLanguage } from '@/shared/lib/i18n'

export function JoinPage() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const [name, setName] = useState(() => localStorage.getItem('joluu-name') ?? 'Айбек Токтогулов')
  const [mic, setMic] = useState(true)
  const [camera, setCamera] = useState(true)
  const [error, setError] = useState('')

  const join = () => {
    const id = input.trim().split('/').filter(Boolean).pop() ?? ''
    if (!loadMeetings().some((meeting) => meeting.id === id)) {
      setError(t('invalidMeeting'))
      return
    }
    navigate(`/meeting/${id}`, { state: { displayName: name.trim() || 'Гость', mic, camera } })
  }

  return (
    <div className="mx-auto max-w-[1040px] px-5 py-7 md:px-8 md:py-9">
      <header className="mb-6">
        <p className="text-xs font-medium text-[#777a74]">{t('join')}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#192a37]">{t('joinMeeting')}</h1>
      </header>
      <div className="grid overflow-hidden border border-[#d9d5ca] bg-[#fbfaf6] lg:grid-cols-[1fr_.95fr]">
        <section className="p-5 md:p-8">
          <div className="mb-6 border-b border-[#e4e0d6] pb-4">
            <h2 className="text-base font-semibold">{t('meetingIdLabel')}</h2>
            <p className="mt-1 text-xs text-[#85857d]">{t('joinCopy')}</p>
          </div>
          <div className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-xs font-medium">{t('meetingIdLabel')}</span>
              <Input value={input} onChange={(e) => { setInput(e.target.value); setError('') }} onKeyDown={(e) => e.key === 'Enter' && join()} placeholder="482-193" className="h-10 border-[#d1cec4] bg-white focus-visible:border-[#5b67d6] focus-visible:ring-[#5b67d6]/20" />
            </label>
            <label className="block">
              <span className="mb-2 block text-xs font-medium">{t('displayName')}</span>
              <Input value={name} onChange={(e) => setName(e.target.value)} className="h-10 border-[#d1cec4] bg-white focus-visible:border-[#5b67d6] focus-visible:ring-[#5b67d6]/20" />
            </label>
            {error && <p className="text-xs text-[#b83c50]">{error}</p>}
            <div className="flex items-center justify-between gap-3 border-t border-[#e4e0d6] pt-4">
              <div className="flex gap-2">
                <button onClick={() => setMic((value) => !value)} aria-label={t('microphone')} aria-pressed={mic} className={`grid h-9 w-9 place-items-center rounded-md border ${mic ? 'border-[#d1cec4] bg-white text-[#18202f]' : 'border-[#5b67d6] bg-[#eceefa] text-[#484fae]'}`}>{mic ? <Mic size={16} /> : <MicOff size={16} />}</button>
                <button onClick={() => setCamera((value) => !value)} aria-label={t('camera')} aria-pressed={camera} className={`grid h-9 w-9 place-items-center rounded-md border ${camera ? 'border-[#d1cec4] bg-white text-[#18202f]' : 'border-[#5b67d6] bg-[#eceefa] text-[#484fae]'}`}>{camera ? <Video size={16} /> : <VideoOff size={16} />}</button>
              </div>
              <Button onClick={join} className="h-10 gap-2 rounded-md bg-[#5b67d6] px-5 text-sm text-white hover:bg-[#484fae]">{t('joinMeeting')} <ArrowRight size={15} /></Button>
            </div>
          </div>
        </section>

        <aside className="flex flex-col border-t border-[#d9d5ca] bg-[#203542] p-4 text-white lg:border-l lg:border-t-0">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium">{t('joinPreview')}</span>
            <span className="flex items-center gap-1.5 text-[10px] text-[#add1b8]"><span className="h-1.5 w-1.5 rounded-full bg-[#95d6ad]" /> {t('connected')}</span>
          </div>
          <div className="relative min-h-[220px] flex-1 overflow-hidden bg-[radial-gradient(ellipse_at_55%_30%,#607584_0%,#334c5c_42%,#1d3342_100%)]">
            {camera ? (
              <div className="absolute inset-0 flex items-end justify-center">
                <div className="absolute bottom-0 h-[34%] w-full bg-[#192f3d]" />
                <div className="absolute bottom-[-11%] h-[80%] w-[48%] rounded-t-[48%] bg-[#c4a18e]" />
              </div>
            ) : <div className="absolute inset-0 grid place-items-center"><span className="grid h-20 w-20 place-items-center rounded-full bg-white/10 text-xl font-medium text-white">{name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span></div>}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-[#10232c]/80 px-3 py-2">
              <span className="truncate text-xs font-medium">{name || 'Гость'}</span>
              <span className="flex items-center gap-2">{mic ? <Mic size={13} /> : <MicOff size={13} className="text-[#aeb5ef]" />}{camera ? <Video size={13} /> : <VideoOff size={13} className="text-[#aeb5ef]" />}</span>
            </div>
          </div>
          <p className="mt-3 text-[10px] text-white/60">{t('microphone')}: {mic ? t('microphoneReady') : t('microphoneOff')} · {t('camera')}: {camera ? t('cameraOn') : t('cameraOff')}</p>
        </aside>
      </div>
    </div>
  )
}

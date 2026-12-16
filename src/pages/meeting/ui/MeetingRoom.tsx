import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowUpRight, Check, Link2, LogOut, Signal } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import type { ChatMessage, RoomParticipant } from '@/entities/meeting/model/meetingRoom'
import { loadMeetings } from '@/entities/meeting/model/meeting'
import { MeetingControls } from '@/widgets/meeting-room/ui/MeetingControls'
import { MeetingSidePanel } from '@/widgets/meeting-room/ui/MeetingSidePanel'
import { MeetingStage } from '@/widgets/meeting-room/ui/MeetingStage'
import { useLanguage } from '@/shared/lib/i18n'

export function MeetingRoom() {
  const { id = '' } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const meeting = loadMeetings().find((item) => item.id === id)
  const joinState = location.state as { displayName?: string; mic?: boolean; camera?: boolean } | null
  const displayName = joinState?.displayName ?? localStorage.getItem('joluu-name') ?? 'Айбек Токтогулов'
  const [sharing, setSharing] = useState(false)
  const [panel, setPanel] = useState<'chat' | 'participants' | null>(null)
  const [leaveOpen, setLeaveOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [toast, setToast] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, author: 'Мээрим', text: 'Перекинула заметки по плану встречи.', time: '12:41' },
    { id: 2, author: 'Диана', text: 'Отлично. Сейчас разобьём задачи по спринту.', time: '12:43' },
  ])
  const [roomMic, setRoomMic] = useState(joinState?.mic ?? true)
  const [roomCamera, setRoomCamera] = useState(joinState?.camera ?? true)

  useEffect(() => {
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const initials = displayName.split(' ').map((part) => part[0]).slice(0, 2).join('').toLocaleUpperCase()
  const participants: RoomParticipant[] = [
    { name: displayName, initials, mic: roomMic, camera: roomCamera, color: '#526b70' },
    { name: 'Мээрим Канатова', initials: 'МК', mic: true, camera: true, color: '#866b5b', active: true },
    { name: 'Диана Асанова', initials: 'ДА', mic: false, camera: true, color: '#5d6e5f' },
    { name: 'Арсен Жумабеков', initials: 'АЖ', mic: true, camera: false, color: '#765f72' },
  ]
  const duration = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`

  const copyLink = async () => {
    await navigator.clipboard.writeText(`${window.location.origin}/meeting/${id}`)
    setCopied(true)
    setToast(t('copied'))
    window.setTimeout(() => setToast(''), 1800)
  }
  const send = (text: string) => {
    setMessages((items) => [...items, {
      id: Date.now(),
      author: displayName,
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      own: true,
    }])
  }

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-[#10232c] text-[#edf0e9]">
      <header className="flex h-[70px] shrink-0 items-center gap-4 border-b border-white/[.08] bg-[#142630] px-4 md:px-6">
        <button onClick={() => navigate('/')} className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center bg-[#ca5137]"><span className="h-3 w-3 rotate-45 border-2 border-[#fffaf3]" /></span>
          <span className="hidden text-sm font-semibold tracking-[-.05em] text-white sm:inline">joluu<span className="text-[#e7b784]">.</span></span>
        </button>
        <span className="h-7 w-px bg-white/10" />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-sm font-medium tracking-[-.02em]">{meeting?.title ?? t('roomConversation')}</h1>
          <div className="mt-1 flex items-center gap-2 text-[9px] text-[#91a1a1]"><span className="font-mono tracking-wider">{t('meetingId')} {id}</span><span className="text-[#4c666e]">/</span><span className="tabular-nums">{duration}</span></div>
        </div>
        <div className="hidden items-center gap-1.5 border-r border-white/10 pr-4 text-[10px] text-[#9bbca7] sm:flex"><Signal size={13} /> {t('connected')}</div>
        <button onClick={copyLink} className="flex h-9 items-center gap-2 border border-white/10 px-3 text-[10px] text-[#d3d9d4] transition hover:border-[#d7bd8e]/60 hover:text-white">
          {copied ? <Check size={13} className="text-[#9bbca7]" /> : <Link2 size={13} />}
          <span className="hidden sm:inline">{copied ? t('copied') : t('invite')}</span>
        </button>
      </header>

      <main className="relative flex min-h-0 flex-1">
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center justify-between px-4 pt-3 md:px-6 md:pt-5">
            <div><p className="text-[9px] font-semibold uppercase tracking-[.18em] text-[#e1bd8e]">{t('roomConversation')}</p><p className="mt-1 text-[10px] text-[#8fa0a1]">{t('roomMeta')}</p></div>
            <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-[.15em] text-[#93b5a0]"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#93b5a0]" /> {t('live')}</span>
          </div>
          <MeetingStage people={participants} sharing={sharing} />
          <MeetingControls
            mic={roomMic}
            camera={roomCamera}
            sharing={sharing}
            panel={panel}
            onMic={() => setRoomMic((value) => !value)}
            onCamera={() => setRoomCamera((value) => !value)}
            onShare={() => setSharing((value) => !value)}
            onPanel={(nextPanel) => setPanel((current) => current === nextPanel ? null : nextPanel)}
            onLeave={() => setLeaveOpen(true)}
          />
        </div>
        {panel && <MeetingSidePanel panel={panel} participants={participants} messages={messages} displayName={displayName} onClose={() => setPanel(null)} onSend={send} />}
      </main>

      <Dialog open={leaveOpen} onOpenChange={setLeaveOpen}>
      {leaveOpen && <DialogContent showCloseButton={false} className="max-w-[410px] rounded-none border-white/10 bg-[#1a303a] p-7 text-[#edf0e9] shadow-2xl md:p-9">
          <span className="grid h-11 w-11 place-items-center border border-[#df8b70]/30 bg-[#ca5137]/15 text-[#e99278]"><LogOut size={18} /></span>
          <p className="mt-6 text-[9px] font-semibold uppercase tracking-[.17em] text-[#d7bd8e]">{t('roomFooter')}</p>
          <DialogHeader className="gap-2">
            <DialogTitle className="text-lg font-semibold text-[#f0eee7]">{t('leaveConfirm')}</DialogTitle>
            <DialogDescription className="text-xs leading-5 text-[#a2b0ad]">{t('leaveConfirmText')}</DialogDescription>
          </DialogHeader>
          <div className="mt-7 flex items-center justify-between gap-4">
            <button onClick={() => setLeaveOpen(false)} className="text-xs text-[#b3bfbb] hover:text-white">{t('cancel')}</button>
            <button onClick={() => navigate('/')} className="flex h-10 items-center gap-2 bg-[#ca5137] px-4 text-xs font-medium text-white hover:bg-[#a8412d]">{t('leaveMeeting')} <ArrowUpRight size={14} /></button>
          </div>
      </DialogContent>}
      </Dialog>
      {toast && <div className="toast-in fixed bottom-24 left-1/2 z-50 border border-[#d7bd8e]/25 bg-[#d7bd8e] px-4 py-2.5 text-xs font-medium text-[#192a37]">{toast}</div>}
    </div>
  )
}

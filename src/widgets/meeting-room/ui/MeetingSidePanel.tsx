import { useState } from 'react'
import { Camera, CameraOff, Mic, MicOff, Send, X } from 'lucide-react'
import type { ChatMessage, RoomParticipant } from '@/entities/meeting/model/meetingRoom'
import { useLanguage } from '@/shared/lib/i18n'

type Props = {
  panel: 'chat' | 'participants'
  participants: RoomParticipant[]
  messages: ChatMessage[]
  displayName: string
  onClose: () => void
  onSend: (text: string) => void
}

export function MeetingSidePanel({ panel, participants, messages, displayName, onClose, onSend }: Props) {
  const { t } = useLanguage()
  const [draft, setDraft] = useState('')
  const send = () => {
    if (!draft.trim()) return
    onSend(draft.trim())
    setDraft('')
  }

  return (
    <aside className="panel-in absolute inset-y-0 right-0 z-30 flex w-full max-w-[360px] flex-col border-l border-white/[.09] bg-[#162b35] shadow-[-20px_0_60px_rgba(0,0,0,.25)] md:relative md:inset-auto md:h-auto md:w-[340px] md:shrink-0 md:shadow-none">
      <div className="flex h-[70px] shrink-0 items-center justify-between border-b border-white/[.08] px-5">
      <div><p className="text-[9px] font-semibold uppercase tracking-[.16em] text-[#e0b984]">JOLUU / {t('meeting')}</p><h2 className="mt-1 text-sm font-medium">{panel === 'chat' ? t('chat') : t('participants')}</h2></div>
      <div className="flex items-center gap-3"><span className="text-[10px] text-[#8e9b9d]">{participants.length} {t('peopleHere')}</span><button onClick={onClose} aria-label="Close panel" className="grid h-8 w-8 place-items-center text-[#99a6a7] hover:bg-white/[.06] hover:text-white"><X size={16} /></button></div>
      </div>
      {panel === 'chat' ? <>
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          <p className="text-center text-[9px] uppercase tracking-[.16em] text-[#71858a]">{t('today')} · {t('roomConversation')}</p>
          {messages.map((message) => <div key={message.id} className={`flex flex-col ${message.own ? 'items-end' : 'items-start'}`}>
            <div className="mb-1.5 flex items-center gap-2 text-[10px] text-[#91a0a1]"><span>{message.author}</span><span className="text-[#61777d]">{message.time}</span></div>
            <p className={`max-w-[92%] px-3.5 py-3 text-xs leading-5 ${message.own ? 'bg-[#d7bd8e] text-[#1d3038]' : 'bg-white/[.07] text-[#e0e5e0]'}`}>{message.text}</p>
          </div>)}
        </div>
        <div className="border-t border-white/[.08] p-4">
          <div className="flex items-center border border-white/[.1] bg-[#10232c] p-1.5">
            <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder={t('messagePlaceholder')} className="min-w-0 flex-1 bg-transparent px-2 text-xs text-white outline-none placeholder:text-[#71858a]" />
            <button onClick={send} aria-label={t('send')} className="grid h-9 w-9 place-items-center bg-[#ca5137] text-white hover:bg-[#a8412d]"><Send size={14} /></button>
          </div>
        </div>
      </> : <div className="flex-1 overflow-y-auto p-3">
        <div className="mb-3 px-2 pt-2 text-[9px] font-semibold uppercase tracking-[.16em] text-[#71858a]">{t('inThisConversation')}</div>
        {participants.map((person) => <div key={person.name} className="flex items-center gap-3 border-b border-white/[.055] px-2 py-3.5">
          <span className="display-type grid h-10 w-10 place-items-center border border-white/10 text-xs text-[#f1e7d2]" style={{ background: `${person.color}70` }}>{person.initials}</span>
          <div className="min-w-0 flex-1"><p className="truncate text-xs font-medium text-[#e4e8e4]">{person.name}</p><p className="mt-1 text-[10px] text-[#7f9193]">{person.name === displayName ? t('you') : t('inRoom')}</p></div>
          <div className="flex items-center gap-2 text-[#91a3a3]">{person.mic ? <Mic size={13} /> : <MicOff size={13} className="text-[#e99881]" />}{person.camera ? <Camera size={13} /> : <CameraOff size={13} />}</div>
        </div>)}
      </div>}
    </aside>
  )
}

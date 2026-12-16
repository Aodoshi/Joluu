import { useState } from 'react'
import type { ReactNode } from 'react'
import { Captions, Hand, MessageSquareText, Mic, MicOff, MonitorUp, MoreHorizontal, PhoneOff, UsersRound, Video, VideoOff } from 'lucide-react'
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useLanguage } from '@/shared/lib/i18n'

type Props = {
  mic: boolean
  camera: boolean
  sharing: boolean
  panel: 'chat' | 'participants' | null
  onMic: () => void
  onCamera: () => void
  onShare: () => void
  onPanel: (panel: 'chat' | 'participants') => void
  onLeave: () => void
}

function Control({ label, selected, danger, children, onClick }: { label: string; selected?: boolean; danger?: boolean; children: ReactNode; onClick: () => void }) {
  return (
    <button onClick={onClick} aria-label={label} aria-pressed={selected} title={label} className={`flex h-[50px] min-w-[38px] flex-col items-center justify-center gap-1 px-1 transition sm:h-[54px] sm:min-w-[54px] sm:px-2.5 ${danger ? 'bg-[#ca5137] text-[#fffaf3] hover:bg-[#a8412d]' : selected ? 'bg-[#d8c49a] text-[#1c2b33]' : 'text-[#d1d6d3] hover:bg-white/[.08] hover:text-white'}`}>
      {children}<span className="hidden text-[9px] sm:block">{label}</span>
    </button>
  )
}

export function MeetingControls({ mic, camera, sharing, panel, onMic, onCamera, onShare, onPanel, onLeave }: Props) {
  const { t } = useLanguage()
  const [handRaised, setHandRaised] = useState(false)
  const [captions, setCaptions] = useState(false)

  return (
    <footer className="flex h-[82px] shrink-0 items-center justify-center border-t border-white/[.08] bg-[#142630] px-3">
      <div className="flex items-center border border-white/[.08] bg-[#1a303b] shadow-[0_12px_42px_rgba(0,0,0,.24)]">
        <Control label={mic ? t('mute') : t('turnOnMic')} selected={mic} onClick={onMic}>{mic ? <Mic size={18} /> : <MicOff size={18} className="text-[#ee9b87]" />}</Control>
        <Control label={camera ? t('turnOffCamera') : t('turnOnCamera')} selected={camera} onClick={onCamera}>{camera ? <Video size={18} /> : <VideoOff size={18} className="text-[#ee9b87]" />}</Control>
        <Control label={sharing ? t('stopShare') : t('shareScreen')} selected={sharing} onClick={onShare}><MonitorUp size={18} /></Control>
        <Control label={t('chat')} selected={panel === 'chat'} onClick={() => onPanel('chat')}><MessageSquareText size={18} /></Control>
        <Control label={t('participants')} selected={panel === 'participants'} onClick={() => onPanel('participants')}><UsersRound size={18} /></Control>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<button type="button" aria-label={t('more')} title={t('more')} className="flex h-[50px] min-w-[38px] flex-col items-center justify-center gap-1 px-1 text-[#d1d6d3] transition hover:bg-white/[.08] hover:text-white sm:h-[54px] sm:min-w-[54px] sm:px-2.5" />}
          >
            <MoreHorizontal size={18} /><span className="hidden text-[9px] sm:block">{t('more')}</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" side="top" className="w-56 rounded-md border-[#344755] bg-[#1b303a] text-[#d3d9d5]">
            <DropdownMenuCheckboxItem checked={captions} onCheckedChange={(checked) => setCaptions(checked === true)} className="gap-2 text-xs focus:bg-white/[.08] focus:text-white">
              <Captions size={15} /> {t('liveCaptions')}
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={handRaised} onCheckedChange={(checked) => setHandRaised(checked === true)} className="gap-2 text-xs focus:bg-white/[.08] focus:text-white">
              <Hand size={15} /> {handRaised ? t('lowerHand') : t('raiseHand')}
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <span className="mx-1 h-8 w-px bg-white/10" />
        <Control label={t('leaveMeeting')} danger onClick={onLeave}><PhoneOff size={18} /></Control>
      </div>
    </footer>
  )
}

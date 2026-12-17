import { Mic, MicOff, MonitorUp, VideoOff } from 'lucide-react'
import type { RoomParticipant } from '@/entities/meeting/model/meetingRoom'
import { useLanguage } from '@/shared/lib/i18n'

function ParticipantTile({ person }: { person: RoomParticipant }) {
  const { t } = useLanguage()
  return (
    <article
      className={`relative flex min-h-0 items-center justify-center overflow-hidden border bg-gradient-to-br from-[#29404d] to-[#1b2c35] ${person.active ? 'border-[#e2bd77] ring-1 ring-[#e2bd77]/60' : 'border-white/10'}`}
      style={{ backgroundImage: `linear-gradient(145deg, ${person.color} 0%, #243640 100%)` }}
    >
      <div className="flex flex-col items-center gap-3">
        <div className="grid h-14 w-14 place-items-center rounded-full border border-white/20 bg-[#10232c]/40 text-base font-semibold text-white shadow-sm sm:h-16 sm:w-16">
          {person.initials}
        </div>
        <span className="text-[10px] text-white/60">{person.camera ? t('camera') : t('cameraOff')}</span>
      </div>
      {person.active && <span className="absolute left-3 top-3 rounded bg-[#e2bd77] px-2 py-1 text-[9px] font-medium text-[#192a37]">{t('speaking')}</span>}
      {!person.camera && <VideoOff size={14} className="absolute right-3 top-3 text-white/65" />}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#0e1f28]/75 px-3 py-2.5 text-white sm:px-4">
        <span className="truncate pr-2 text-xs font-medium">{person.name}</span>
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded bg-white/10" aria-label={person.mic ? t('microphone') : t('mute')}>
          {person.mic ? <Mic size={13} /> : <MicOff size={13} className="text-[#aeb5ef]" />}
        </span>
      </div>
    </article>
  )
}

export function MeetingStage({ people, sharing }: { people: RoomParticipant[]; sharing: boolean }) {
  const { t } = useLanguage()
  return (
    <section className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2 p-3 sm:gap-3 sm:p-4 md:p-5">
      {sharing ? (
        <div className="relative col-span-2 row-span-2 grid min-h-0 place-items-center border border-white/10 bg-[#203542]">
          <div className="text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-lg border border-[#e1c697]/40 bg-[#e1c697]/10 text-[#e1c697]"><MonitorUp size={23} /></div>
            <p className="mt-4 text-base font-medium text-white">{t('screenShareTitle')}</p>
            <p className="mt-1 text-xs text-[#b8c0bb]">{t('screenShareCopy')}</p>
          </div>
          <div className="absolute bottom-3 right-3 flex gap-2">
            {people.slice(0, 3).map((person) => <span key={person.name} className="grid h-9 w-9 place-items-center rounded bg-[#29404d] text-[10px] text-white">{person.initials}</span>)}
          </div>
        </div>
      ) : people.map((person) => <ParticipantTile key={person.name} person={person} />)}
    </section>
  )
}

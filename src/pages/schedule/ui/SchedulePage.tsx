import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, CalendarDays, Check, Copy, Link2, LockKeyhole, Video } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { saveMeeting } from '@/entities/meeting/model/meeting'
import { useLanguage } from '@/shared/lib/i18n'

export function SchedulePage() {
  const { t, language } = useLanguage()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState(() => {
    const today = new Date()
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  })
  const [time, setTime] = useState('10:30')
  const [duration, setDuration] = useState('60')
  const [waitingRoom, setWaitingRoom] = useState(true)
  const [recording, setRecording] = useState(false)
  const [created, setCreated] = useState<{ id: string; url: string } | null>(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const previewDate = date ? new Date(`${date}T${time || '00:00'}:00`) : null

  const create = () => {
    if (!title.trim()) {
      setError(t('titleRequired'))
      return
    }
    if (new Date(`${date}T${time}:00`).getTime() <= Date.now()) {
      setError(t('dateInPast'))
      return
    }
    const id = `${Math.floor(100 + Math.random() * 900)}-${Math.floor(100 + Math.random() * 900)}`
    const startsAt = new Date(`${date}T${time}:00`).toISOString()
    saveMeeting({
      id,
      title: title.trim(),
      description: description.trim(),
      startsAt,
      duration: Number(duration),
      status: 'upcoming',
      settings: { waitingRoom, recording },
    })
    setCreated({ id, url: `${window.location.origin}/meeting/${id}` })
    setCopied(false)
  }
  const copy = async () => {
    if (!created) return
    await navigator.clipboard.writeText(created.url)
    setCopied(true)
  }

  return (
    <div className="mx-auto max-w-[1120px] px-5 py-7 md:px-8 md:py-9">
      <header className="mb-6">
        <p className="text-xs font-medium text-[#777a74]">{t('schedule')}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#192a37]">{t('schedule')}</h1>
      </header>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section className="border border-[#d9d5ca] bg-[#fbfaf6] p-5 md:p-7">
          <div className="mb-6 border-b border-[#e4e0d6] pb-4">
            <h2 className="text-base font-semibold">{t('details')}</h2>
            <p className="mt-1 text-xs text-[#85857d]">{t('scheduleCopy')}</p>
          </div>
          <div className="space-y-5">
            <label className="block"><span className="mb-2 block text-xs font-medium">{t('title')}</span><Input value={title} onChange={(e) => { setTitle(e.target.value); setError('') }} placeholder="Например, Планёрка команды" className="h-10 rounded-md border-[#d1cec4] bg-white shadow-none focus-visible:border-[#5b67d6] focus-visible:ring-[#5b67d6]/20" /></label>
            {error && <p className="-mt-3 text-xs text-[#b83c50]">{error}</p>}
            <label className="block"><span className="mb-2 block text-xs font-medium">{t('description')}</span><Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="resize-y rounded-md border-[#d1cec4] bg-white shadow-none focus-visible:border-[#5b67d6] focus-visible:ring-[#5b67d6]/20" /></label>
            <div className="grid gap-4 sm:grid-cols-3">
              <label><span className="mb-2 block text-xs font-medium">{t('date')}</span><Input type="date" value={date} onChange={(e) => { setDate(e.target.value); setError('') }} className="h-10 rounded-md border-[#d1cec4] bg-white shadow-none focus-visible:border-[#5b67d6] focus-visible:ring-[#5b67d6]/20" /></label>
              <label><span className="mb-2 block text-xs font-medium">{t('time')}</span><Input type="time" value={time} onChange={(e) => { setTime(e.target.value); setError('') }} className="h-10 rounded-md border-[#d1cec4] bg-white shadow-none focus-visible:border-[#5b67d6] focus-visible:ring-[#5b67d6]/20" /></label>
              <label><span className="mb-2 block text-xs font-medium">{t('duration')}</span><select value={duration} onChange={(e) => setDuration(e.target.value)} className="h-10 w-full rounded-md border border-[#d1cec4] bg-white px-3 text-sm outline-none focus:border-[#5b67d6]"><option value="30">30 {t('min')}</option><option value="45">45 {t('min')}</option><option value="60">60 {t('min')}</option><option value="90">90 {t('min')}</option></select></label>
            </div>
          </div>
        </section>
        <aside className="space-y-4">
          <section className="border border-[#d9d5ca] bg-[#fbfaf6] p-5">
            <h2 className="text-sm font-semibold">{t('meetingOptions')}</h2>
            <div className="mt-4 space-y-3 border-t border-[#e4e0d6] pt-4">
              <label className="flex items-center justify-between gap-3 text-xs"><span className="flex items-center gap-2"><LockKeyhole size={14} className="text-[#85857d]" /> {t('waitingRoom')}</span><input type="checkbox" checked={waitingRoom} onChange={(e) => setWaitingRoom(e.target.checked)} className="accent-[#5b67d6]" /></label>
              <label className="flex items-center justify-between gap-3 text-xs"><span className="flex items-center gap-2"><Video size={14} className="text-[#85857d]" /> {t('recordMeeting')}</span><input type="checkbox" checked={recording} onChange={(e) => setRecording(e.target.checked)} className="accent-[#5b67d6]" /></label>
            </div>
          </section>
          <section className="border border-[#d9d5ca] bg-[#fbfaf6] p-5">
            <div className="flex items-center gap-2 text-sm font-semibold"><CalendarDays size={16} className="text-[#5b67d6]" />             {title.trim() || t('instant')}</div>
            <p className="mt-2 text-xs text-[#777a74]">{previewDate ? new Intl.DateTimeFormat(language === 'ru' ? 'ru-RU' : 'ky-KG', { weekday: 'long', day: 'numeric', month: 'long' }).format(previewDate) : t('date')}</p>
            <p className="mt-1 text-xs text-[#777a74]">{time} · {duration} {t('min')}</p>
          </section>
          <Button onClick={create} className="h-10 w-full gap-2 rounded-md bg-[#5b67d6] text-sm text-white hover:bg-[#484fae]">
            {t('createAndJoin')} <ArrowUpRight size={15} />
          </Button>
        </aside>
      </div>

      <Dialog open={created !== null} onOpenChange={(open) => { if (!open) setCreated(null) }}>
      {created && <DialogContent showCloseButton={false} className="max-w-[460px] rounded-none border-[#d9d5ca] bg-[#f3f1e9] p-7 shadow-2xl md:p-9">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#dce7d7] text-[#516a48]"><Check size={20} /></span>
          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[.18em] text-[#5b67d6]">{t('ready')}</p>
          <DialogHeader className="gap-1">
            <DialogTitle className="text-xl font-semibold">{t('success')}</DialogTitle>
            <DialogDescription className="text-xs text-[#85857d]">{created.id}</DialogDescription>
          </DialogHeader>
          <label className="mt-6 block"><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.12em] text-[#85857d]">{t('invitation')}</span><div className="flex items-center border-b border-[#c8c4b8] py-2"><Link2 size={14} className="shrink-0 text-[#85857d]" /><input readOnly value={created.url} className="min-w-0 flex-1 bg-transparent px-2 text-xs outline-none" /><button onClick={copy} className="inline-flex items-center gap-1 text-xs font-semibold text-[#5b67d6]">{copied ? t('copied') : t('copy')} <Copy size={12} /></button></div></label>
          <div className="mt-7 flex items-center justify-between gap-3"><button onClick={() => setCreated(null)} className="text-xs text-[#777a74] hover:text-[#18202f]">{t('cancel')}</button><Button onClick={() => navigate(`/meeting/${created.id}`)} className="h-10 gap-2 rounded-full bg-[#5b67d6] px-5 text-xs text-white hover:bg-[#484fae]">{t('joinMeeting')} <ArrowUpRight size={14} /></Button></div>
      </DialogContent>}
      </Dialog>
    </div>
  )
}

export type MeetingStatus = 'upcoming' | 'completed'
export type MeetingSettings = { waitingRoom: boolean; recording: boolean }
export type Meeting = {
  id: string
  title: string
  startsAt: string
  duration: number
  status?: MeetingStatus
  description?: string
  settings?: MeetingSettings
}

const inDays = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString()

const mocks: Meeting[] = [
  { id: '482-193', title: 'Защита курсовых проектов', startsAt: inDays(1), duration: 60, status: 'upcoming' },
  { id: '775-020', title: 'Планёрка команды', startsAt: inDays(3), duration: 30, status: 'upcoming' },
  { id: '310-648', title: 'Консультация по React', startsAt: inDays(-2), duration: 45, status: 'completed' },
]

export function loadMeetings(): Meeting[] {
  try {
    const saved = localStorage.getItem('meetings')
    return saved ? (JSON.parse(saved) as Meeting[]) : mocks
  } catch {
    return mocks
  }
}

export function saveMeeting(meeting: Meeting) {
  localStorage.setItem('meetings', JSON.stringify([meeting, ...loadMeetings()]))
}

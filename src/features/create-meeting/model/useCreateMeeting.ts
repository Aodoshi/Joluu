import { useNavigate } from 'react-router-dom'
import { saveMeeting } from '@/entities/meeting/model/meeting'
import { useLanguage } from '@/shared/lib/i18n'

export function useCreateMeeting() {
  const navigate = useNavigate()
  const { t } = useLanguage()

  return () => {
    const id = `${Math.floor(100 + Math.random() * 900)}-${Math.floor(100 + Math.random() * 900)}`
    saveMeeting({ id, title: t('instant'), startsAt: new Date().toISOString(), duration: 30 })
    navigate(`/meeting/${id}`)
  }
}

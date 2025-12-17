import { useState, useEffect } from 'react'
import { AgendaCultural, agendaCulturalGetOneUseCase } from '@/service/agendaCultural/getOneUseCase'
import { useRoute } from '@react-navigation/native'

type DetailProps = {
  id: string
  agendaCulturalGetOneUseCase: ReturnType<typeof agendaCulturalGetOneUseCase>
}

export function useAgendaCulturalDetailViewModel({ id, agendaCulturalGetOneUseCase }: DetailProps) {
  const [event, setEvent] = useState<AgendaCultural | null>(null)
  const [isPending, setIsPending] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const loadEvent = async () => {
    try {
      setIsPending(true)
      const response = await agendaCulturalGetOneUseCase.exec({ id })
      const found = response || null
      if (!found) {
        setErrorMessage('Evento não encontrado')
      }
      setEvent(found)
    } catch (err: any) {
      setErrorMessage(err.message)
    } finally {
      setIsPending(false)
    }
  }

  useEffect(() => {
    loadEvent()
  }, [id])

  return { event, isPending, errorMessage, loadEvent }
}
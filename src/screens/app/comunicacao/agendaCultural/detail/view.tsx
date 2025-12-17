import React from 'react'
import FullScreen from "@/components/fullscreen"
import { ScrollView, ActivityIndicator, RefreshControl, Linking } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import {
  Container,
  EventImage,
  Title,
  Description,
  Row,
  RowText,
  MoreButton,
  MoreButtonText
} from './styles'
import { useAgendaCulturalDetailViewModel } from './viewmodel'
import { useTheme } from 'styled-components/native'

export function AgendaCulturalDetailView(
  props: ReturnType<typeof useAgendaCulturalDetailViewModel>
) {
  const { event, isPending, errorMessage, loadEvent } = props
  const { COLORS } = useTheme();

  return (
    <FullScreen isLoadingPage={isPending}>
      <Container>
        {event && (
          <>
            <EventImage source={{ uri: event.imagemUrl }} />
            <Title>{event.titulo}</Title>
            <Description>{event.descricao}</Description>

            <Row>
              <MaterialCommunityIcons name="calendar-month" size={20} />
              <RowText>
                Início: {format(new Date(event.dhEventoInicio), "d 'de' MMMM 'às' HH:mm", { locale: ptBR })}
              </RowText>
            </Row>

            <Row>
              <MaterialCommunityIcons name="clock-time-four" size={20} color={COLORS.MAIN} />
              <RowText>
                Fim: {format(new Date(event.dhEventoFinal), "d 'de' MMMM 'às' HH:mm", { locale: ptBR })}
              </RowText>
            </Row>

            {event.link && (
              <MoreButton onPress={() => Linking.openURL(event.link!)}>
                <MoreButtonText>Saiba mais</MoreButtonText>
              </MoreButton>
            )}
          </>
        )}
      </Container>
    </FullScreen>
  )
}

import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { BellRing, CircleUserRound } from "lucide-react-native"
import { Container, Title } from "./styles"
import { useNotificationsViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "@/screens/app/secretarias/components/defaultCard"
import InputCheckBox from "@/components/form/inputsNew/checkbox"
import { Controller } from "react-hook-form"

export function NotificationsView(props: ReturnType<typeof useNotificationsViewModel>) {
  const {
    form: { control, errors },
  } = props
  return (
    <FullScreen>
      <Container>
        <Title>Notificações</Title>
        <Controller
          control={control}
          name="notificationsOn"
          render={({ field, fieldState }) => (
            <InputCheckBox
              label="Receber mensagens"
              onChange={field.onChange}
              isSelected={field.value}
              value={!field.value}
              error={fieldState.error?.message}
            />
          )}
        />
      </Container>
    </FullScreen>
  )
}

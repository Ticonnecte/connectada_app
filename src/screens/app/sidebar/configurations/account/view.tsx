import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { BellRing, CircleUserRound } from "lucide-react-native"
import { Container, InputLimiter, Label, Title, Touchable } from "./styles"
import { useAccountViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "@/screens/app/secretarias/components/defaultCard"
import { InputText } from "@/components/form/inputsNew/inputText"
import { Controller } from "react-hook-form"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import { ButtonForm } from "@/components/form/buttons/Button"

export function AccountView(props: ReturnType<typeof useAccountViewModel>) {
  const {
    form: { control, errors, handleSubmit },
  } = props
  return (
    <FullScreen>
      <ContentBodyForm gap style={{ gap: 30 }}>
        <Title>Conta</Title>
        <Controller
          control={control}
          name="username"
          render={({ field }) => (
            <InputText
              disabled
              placeholder="Username"
              onChangeText={field.onChange}
              value={field.value}
              error={errors.username?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <InputText
              disabled
              placeholder="E-mail"
              onChangeText={field.onChange}
              value={field.value}
              error={errors.email?.message}
            />
          )}
        />
        {/* <Controller
          control={control}
          name="password"
          render={({ field }) => (
            <InputText placeholder="Senha" onChangeText={field.onChange} error={errors.password?.message} />
          )}
        /> */}
        <Touchable>
          <Label>Alterar senha</Label>
        </Touchable>
      </ContentBodyForm>

      {/* <ContentFooterForm>
        <ButtonForm title="Salvar" variant="primary" onPress={handleSubmit} />
      </ContentFooterForm> */}
    </FullScreen>
  )
}

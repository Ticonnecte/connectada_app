import FullScreen from "@/components/fullscreen"
import React from "react"
import { ContentBodyForm } from "@/components/form/styles"
import { ContentFooterForm } from "@/components/form/styles"

import { ButtonForm } from "@/components/form/buttons/Button"
import { InputText } from "@/components/form/inputsNew/inputText"
import { Controller } from "react-hook-form"
import ForgotPasswordViewmodel from "./viewmodel"
import { Title, DescriptionGray, TextContainer, DescriptionBlack } from "./styles"

export function ForgotPasswordView(props: ReturnType<typeof ForgotPasswordViewmodel>) {
  const {
    form: { control, handleSubmit, errors, isSubmitting },
  } = props
  return (
    <FullScreen>
      <ContentBodyForm gap>
        <Title>Troca de senha</Title>
        {/* <DescriptionGray>Digite o código no qual foi enviado para seu whatsapp</DescriptionGray> */}
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
            <InputText
              secureTextEntry
              autoCorrect={false}
              autoCapitalize="none"
              keyboardType="default"
              placeholder="Insira a nova senha"
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
              error={error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
            <InputText
              secureTextEntry
              autoCorrect={false}
              autoCapitalize="none"
              keyboardType="default"
              placeholder="Confirme a nova senha"
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
              error={error?.message}
            />
          )}
        />
        <TextContainer>
          <DescriptionGray>
            Este processo é uma camada extra de segurança, essencial para assegurar a validade e proteção dos seus
            dados.
          </DescriptionGray>
        </TextContainer>
      </ContentBodyForm>
      <ContentFooterForm>
        <ButtonForm title="Enviar" variant="primary" onPress={handleSubmit} isLoading={isSubmitting} />
      </ContentFooterForm>
    </FullScreen>
  )
}

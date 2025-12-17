import FullScreen from "@/components/fullscreen"
import React from "react"
import { ContentBodyForm } from "@/components/form/styles"
import { ContentFooterForm } from "@/components/form/styles"

import { ButtonForm } from "@/components/form/buttons/Button"
import { InputText } from "@/components/form/inputsNew/inputText"
import { Controller } from "react-hook-form"
import { Title, DescriptionGray, TextContainer, DescriptionBlack } from "./styles"
import RecuperarSenhaViewmodel from "./viewmodel"

export function RecuperarSenhaView(props: ReturnType<typeof RecuperarSenhaViewmodel>) {
  const {
    form: { control, handleSubmit, errors, isSubmitting },
  } = props
  return (
    <FullScreen>
      <ContentBodyForm gap>
        <Title>Insira o código</Title>

        <Controller
          control={control}
          name="codigo"
          render={({ field: { onChange, onBlur, value } }) => (
            <InputText
              placeholder="Código"
              autoCapitalize="none"
              keyboardType="number-pad"
              maxLength={6}
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
              error={errors.codigo?.message}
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
        <ButtonForm title="Confirmar" variant="primary" onPress={handleSubmit} isLoading={isSubmitting} />
      </ContentFooterForm>
    </FullScreen>
  )
}

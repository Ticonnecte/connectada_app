import { ButtonForm } from "@/components/form/buttons/Button"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import FullScreen from "@/components/fullscreen"
import { useRegisterStepTwoViewmodel } from "./viewmodel"
import {
  DescriptionBlack,
  DescriptionGray,
  NumberContainer,
  StepNumber,
  TextContainer,
  Title,
} from "../Components/styles"
import React from "react"
import { InputText } from "@/components/form/inputsNew/inputText"
import { Controller } from "react-hook-form"

export function RegisterStepTwoView(props: ReturnType<typeof useRegisterStepTwoViewmodel>) {
  const {
    form: { control, handleSubmit, errors, isLoading },
  } = props

  return (
    <FullScreen>
      <ContentBodyForm gap>
        <NumberContainer>
          <StepNumber>2</StepNumber>
        </NumberContainer>

        <Title>Confirmação de conta</Title>
        <DescriptionGray>Digite o código no qual foi enviado para seu whatsapp</DescriptionGray>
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
          <DescriptionBlack>Confirmação de conta</DescriptionBlack>
          <Title>Um código será enviado para seu whatsapp para confirmar a sua identidade.</Title>
          <DescriptionGray>
            Este processo é uma camada extra de segurança, essencial para assegurar a validade e proteção dos seus
            dados.
          </DescriptionGray>
        </TextContainer>
      </ContentBodyForm>
      <ContentFooterForm>
        <ButtonForm title="Enviar código" variant="primary" onPress={handleSubmit} isLoading={isLoading} />
      </ContentFooterForm>
    </FullScreen>
  )
}

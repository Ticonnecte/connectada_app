import { ButtonForm } from "@/components/form/buttons/Button"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import FullScreen from "@/components/fullscreen"
import { useRegisterStepTwoViewmodel } from "./viewmodel"
import { DescriptionGray, NumberContainer, StepNumber, Title } from "../Components/styles"
import React from "react"
import { InputText } from "@/components/form/inputsNew/inputText"
import { Controller } from "react-hook-form"

export function RegisterStepTwoView(props: ReturnType<typeof useRegisterStepTwoViewmodel>) {
  const {
    form: { control, handleSubmit, errors },
  } = props

  return (
    <FullScreen type="Form">
      <ContentBodyForm gap>
        <NumberContainer>
          <StepNumber>2</StepNumber>
        </NumberContainer>

        <Title>Criação de senha</Title>

        <DescriptionGray style={{ textAlign: "center" }}>
          Crie e confirme sua nova senha de acesso. Não se preocupe caso esquecer, você poderá criar uma nova senha
        </DescriptionGray>

        <Controller
          control={control}
          name="senha"
          render={({ field: { onChange, onBlur, value } }) => (
            <InputText
              secureTextEntry
              placeholder="Senha"
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
              error={errors.senha?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="confirmacaoSenha"
          render={({ field: { onChange, onBlur, value } }) => (
            <InputText
              secureTextEntry
              placeholder="Confirmação de senha"
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
              error={errors.confirmacaoSenha?.message}
            />
          )}
        />
      </ContentBodyForm>

      <ContentFooterForm>
        <ButtonForm title="Continuar" variant="primary" onPress={handleSubmit} />
      </ContentFooterForm>
    </FullScreen>
  )
}

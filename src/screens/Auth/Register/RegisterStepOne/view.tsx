import { ButtonForm } from "@/components/form/buttons/Button"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import FullScreen from "@/components/fullscreen"
import { useRegisterStepOneViewmodel } from "./viewmodel"
import { DescriptionGray, NumberContainer, StepNumber, Title } from "../Components/styles"
import React from "react"
import { InputText } from "@/components/form/inputsNew/inputText"
import { Controller } from "react-hook-form"
import InputSelectModal from "@/components/form/inputsNew/inputSelectModal"
import InputSwitch from "@/components/form/inputsNew/switch"
import { phoneApplyMask } from "@/utils/format/masks"

export function RegisterStepOneView(props: ReturnType<typeof useRegisterStepOneViewmodel>) {
  const {
    form: { control, handleSubmit, errors, bairro, isLoadingPage, isLoadingForm },
  } = props

  return (
    <FullScreen type="Form" isLoadingPage={isLoadingPage}>
      <ContentBodyForm gap>
        <NumberContainer>
          <StepNumber>1</StepNumber>
        </NumberContainer>
        <Title>Dados do Usuário</Title>
        <DescriptionGray>Preencha os campos com os dados pessoais solicitados</DescriptionGray>
        <Controller
          control={control}
          name="primeiroNome"
          render={({ field: { onChange, onBlur, value }, fieldState }) => (
            <InputText
              placeholder="Primeiro nome"
              autoCapitalize="words"
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="sobrenome"
          render={({ field: { onChange, onBlur, value }, fieldState }) => (
            <InputText
              placeholder="Sobrenome"
              autoCapitalize="words"
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="telefone"
          render={({ field: { onChange, onBlur, value }, fieldState }) => (
            <InputText
              autoCorrect={false}
              autoCapitalize="none"
              secureTextEntry={false}
              keyboardType="phone-pad"
              placeholder="Celular"
              onChangeText={(text) => {
                onChange(phoneApplyMask(text))
              }}
              onBlur={onBlur}
              value={value}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value }, fieldState }) => (
            <InputText
              keyboardType="email-address"
              placeholder="E-mail"
              autoCapitalize="none"
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value }, fieldState }) => (
            <InputText
              placeholder="Senha"
              autoCapitalize="none"
              onChangeText={onChange}
              value={value}
              error={fieldState.error?.message}
              secureTextEntry
            />
          )}
        />
        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, onBlur, value }, fieldState }) => (
            <InputText
              placeholder="Confirmação de senha"
              autoCapitalize="none"
              onChangeText={onChange}
              secureTextEntry
              value={value}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="naoMorador"
          render={({ field: { onChange, onBlur, value }, fieldState }) => (
            <InputSwitch
              label="Não sou morador da cidade"
              onChange={onChange}
              value={value}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="bairro" // Nome do campo a ser controlado no formulário
          render={({ field: { onChange, value }, fieldState }) => (
            <InputSelectModal
              onChangeSearch={bairro.search}
              placeholder="Selecione o bairro"
              error={fieldState.error?.message}
              placeholderSearch="Buscar bairro"
              dataList={bairro.list}
              value={value}
              disabled={bairro.isMorador}
              onSelectItem={(item) => {
                onChange(item.value) // Atualiza o valor do campo com o item selecionado
              }}
              cleanSearch={bairro.handleCleanSearch}
            />
          )}
        />
      </ContentBodyForm>

      <ContentFooterForm>
        <ButtonForm title="Continuar" variant="primary" onPress={handleSubmit} isLoading={isLoadingForm} />
      </ContentFooterForm>
    </FullScreen>
  )
}

import FullScreen from "@/components/fullscreen"
import useLoginViewModel from "./viewmodel"
import { ContentBodyForm, ContentBodyFormTitle, ContentFooterForm } from "@/components/form/styles"
import { ButtonForm } from "@/components/form/buttons/Button"
import React from "react"
import { InputText } from "@/components/form/inputsNew/inputText"
import { Controller } from "react-hook-form"
import { phoneApplyMask } from "@/utils/format/masks"

export function LoginView(props: ReturnType<typeof useLoginViewModel>) {
  const {
    form: { isLoading, onSubmit, control, errors },
    handleRecuperarSenha,
  } = props

  return (
    <FullScreen type="Form">
      <ContentBodyForm gap>
        <ContentBodyFormTitle style={{ marginBottom: 40 }}>Acessar sua conta</ContentBodyFormTitle>

        <Controller
          control={control}
          name="numeroDeCelular"
          render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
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
              error={error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
            <InputText
              secureTextEntry
              autoCorrect={false}
              autoCapitalize="none"
              keyboardType="default"
              placeholder="Senha"
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
              error={error?.message}
            />
          )}
        />

        <ButtonForm
          title="Esqueci minha senha"
          variant="transparent"
          disabled={isLoading}
          onPress={handleRecuperarSenha}
        />
      </ContentBodyForm>

      <ContentFooterForm>
        <ButtonForm title="Acessar" variant="primary" isLoading={isLoading} onPress={onSubmit} />
      </ContentFooterForm>
    </FullScreen>
  )
}

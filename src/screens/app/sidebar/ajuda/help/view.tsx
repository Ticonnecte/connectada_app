import FullScreen from "@/components/fullscreen"
import { useEmailHelpViewModel } from "./viewmodel"
import React from "react"
import { InputText } from "@/components/form/inputsNew/inputText"
import { DefaultCardNoIcon } from "@/screens/app/secretarias/components/defaultCardNoIcon"
import { Container } from "../home/styles"
import { ErrorContainer, ErrorText, InputTextArea, Title } from "./styles"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import { ButtonForm } from "@/components/form/buttons/Button"
import { Controller } from "react-hook-form"

export function EmailHelpView(props: ReturnType<typeof useEmailHelpViewModel>) {
  const {
    form: { control, errors, handleSubmit },
  } = props
  return (
    <FullScreen>
      <ContentBodyForm gap style={{ gap: 30 }}>
        <Title>Fale com nossa ouvidoria</Title>

        <Controller
          control={control}
          name="assunto"
          render={({ field, fieldState }) => (
            <InputText
              placeholder="Assunto"
              value={field.value}
              onChangeText={field.onChange}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="mensagem"
          render={({ field, fieldState }) => (
            <InputTextArea
              multiline={true}
              numberOfLines={10}
              placeholder="Mensagem"
              value={field.value}
              onChangeText={field.onChange}
            />
          )}
        />
        {errors.mensagem && (
          <ErrorContainer>
            <ErrorText>{errors.mensagem.message}</ErrorText>
          </ErrorContainer>
        )}
      </ContentBodyForm>
      <ContentFooterForm>
        <ButtonForm title="Enviar" onPress={handleSubmit} />
      </ContentFooterForm>
    </FullScreen>
  )
}

import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { BellRing, CircleUserRound } from "lucide-react-native"
import { Container, InputLimiter, Label, Title, View } from "./styles"
import { useProfileViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "@/screens/app/secretarias/components/defaultCard"
import { InputText } from "@/components/form/inputsNew/inputText"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import { ButtonForm } from "@/components/form/buttons/Button"
import { Controller } from "react-hook-form"
import { cpfApplyMask, rgApplyMask } from "@/utils/format/masks"

export function ProfileView(props: ReturnType<typeof useProfileViewModel>) {
  const {
    form: { control, errors, handleSubmit, isLoading },
  } = props
  return (
    <FullScreen type="Form">
      <ContentBodyForm gap style={{ paddingBottom: 60 }}>
        <Controller
          control={control}
          name="nome"
          render={({ field, fieldState }) => (
            <InputText
              label="Nome"
              placeholder="Digite seu nome"
              autoCapitalize="words"
              value={field.value}
              onChangeText={field.onChange}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="sobrenome"
          render={({ field, fieldState }) => (
            <InputText
              label="Sobrenome"
              autoCapitalize="words"
              placeholder="Digite seu sobrenome"
              value={field.value}
              onChangeText={field.onChange}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="cpf"
          render={({ field, fieldState }) => (
            <InputText
              label="CPF"
              placeholder="000.000.000-00"
              keyboardType="numbers-and-punctuation"
              value={field.value}
              onChangeText={(text) => {
                field.onChange(cpfApplyMask(text))
              }}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="rg"
          render={({ field, fieldState }) => (
            <InputText
              label="RG"
              placeholder="Digite seu RG"
              keyboardType="numbers-and-punctuation"
              value={field.value}
              onChangeText={(text) => {
                field.onChange(rgApplyMask(text))
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <View>
          <Label>Órgão Expedidor</Label>
          <InputLimiter>
            <Controller
              control={control}
              name="orgaoExpedidor"
              render={({ field, fieldState }) => (
                <InputText
                  placeholder="Ex: SSP-SP"
                  value={field.value}
                  onChangeText={field.onChange}
                  error={fieldState.error?.message}
                />
              )}
            />
          </InputLimiter>
        </View>
      </ContentBodyForm>
      <ContentFooterForm>
        <ButtonForm title="Salvar" variant="primary" onPress={handleSubmit} isLoading={isLoading} />
      </ContentFooterForm>
    </FullScreen>
  )
}

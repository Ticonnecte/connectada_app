import FullScreen from "@/components/fullscreen"
// import { Container } from "./styles"
import { useCreateVacanciesStepThreeViewModel } from "./viewmodel"
import React from "react"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import { ButtonForm } from "@/components/form/buttons/Button"
import InputSelectModal from "@/components/form/inputsNew/inputSelectModal"
import { InputText } from "@/components/form/inputsNew/inputText"
import InputSwitch from "@/components/form/inputsNew/switch"
import { Controller } from "react-hook-form"
import InputCheckBox from "@/components/form/inputsNew/checkbox"
import { AddButton, InputContainer, InputLimiter, Label, SelectInputRow } from "../styles"
import { Plus } from "lucide-react-native"
import { timeApplyMask } from "@/utils/format/masks"

export function CreateVacanciesStepThreeView(props: ReturnType<typeof useCreateVacanciesStepThreeViewModel>) {
  const {
    form: { control, errors, handleSubmit, isLoading, faixaSalarialList, isLoadingSubmit },
  } = props

  return (
    <FullScreen isLoadingPage={isLoading} type="Form">
      <ContentBodyForm gap style={{ gap: 30 }}>
        <InputContainer>
          <Label>Horário</Label>
          <SelectInputRow style={{ justifyContent: "flex-start", gap: 20, alignItems: "flex-start" }}>
            <InputLimiter style={{ width: "30%" }}>
              <Controller
                control={control}
                name="startTime"
                render={({ field, fieldState }) => (
                  <InputText
                    keyboardType="numbers-and-punctuation"
                    placeholder="Ex: 07:00"
                    value={field.value}
                    onChangeText={(text) => {
                      field.onChange(timeApplyMask(text))
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />
            </InputLimiter>

            <Label style={{ marginTop: 14 }}>A</Label>

            <InputLimiter style={{ width: "30%" }}>
              <Controller
                control={control}
                name="endTime"
                render={({ field, fieldState }) => (
                  <InputText
                    keyboardType="numbers-and-punctuation"
                    placeholder="Ex: 18:00"
                    value={field.value}
                    onChangeText={(text) => {
                      field.onChange(timeApplyMask(text))
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />
            </InputLimiter>
          </SelectInputRow>
        </InputContainer>

        <Controller
          control={control}
          name="remuneration"
          render={({ field }) => (
            <InputSelectModal
              placeholder="Faixa Salarial"
              dataList={faixaSalarialList}
              value={field.value}
              hasSearch={false}
              onSelectItem={(item) => field.onChange(item.value)}
            />
          )}
        />
      </ContentBodyForm>
      <ContentFooterForm>
        <ButtonForm title="Confirmar" variant="primary" onPress={handleSubmit} isLoading={isLoadingSubmit} />
      </ContentFooterForm>
    </FullScreen>
  )
}

import FullScreen from "@/components/fullscreen"
// import { Container } from "./styles"
import { useCreateVacanciesStepTwoViewModel } from "./viewmodel"
import React from "react"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import { ButtonForm } from "@/components/form/buttons/Button"
import InputSelectModal from "@/components/form/inputsNew/inputSelectModal"
import { InputText } from "@/components/form/inputsNew/inputText"
import InputSwitch from "@/components/form/inputsNew/switch"
import { Controller } from "react-hook-form"
import InputCheckBox from "@/components/form/inputsNew/checkbox"
import { AddButton, InputLimiter, SelectInputRow } from "../styles"
import { Plus } from "lucide-react-native"

export function CreateVacanciesStepTwoView(props: ReturnType<typeof useCreateVacanciesStepTwoViewModel>) {
  const {
    form: { control, errors, handleSubmit, values, searchAddressAutoCompleteList, searchInput, isLoading },
  } = props

  return (
    <FullScreen type="Form">
      <ContentBodyForm gap style={{ gap: 30 }}>
        <Controller
          control={control}
          name="isExperienced"
          render={({ field, fieldState }) => (
            <InputCheckBox
              label="Precisa de experiencia ?"
              onChange={field.onChange}
              isSelected={field.value}
              value={!field.value}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="experience"
          render={({ field, fieldState }) => (
            <InputText
              placeholder="Ano(s)"
              onChangeText={field.onChange}
              value={field.value?.toString()}
              disabled={!values.isExperienced}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="local"
          render={({ field, fieldState }) => (
            <InputSelectModal
              placeholder="Selecione o local"
              placeholderSearch="Pesquisar endereço"
              onChangeSearch={searchInput.set}
              dataList={searchAddressAutoCompleteList}
              hasDebounced
              isPending={searchInput.isFetching}
              onSelectItem={(state) => {
                field.onChange(state.value)
              }}
              value={field.value}
              error={fieldState.error?.message}
            />
          )}
        />
      </ContentBodyForm>
      <ContentFooterForm>
        <ButtonForm title="Próximo" variant="primary" onPress={handleSubmit} isLoading={isLoading} />
      </ContentFooterForm>
    </FullScreen>
  )
}

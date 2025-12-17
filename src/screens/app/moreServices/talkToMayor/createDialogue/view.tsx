import FullScreen from "@/components/fullscreen"
import { Container } from "./styles"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import { ButtonForm } from "@/components/form/buttons/Button"
import InputSelectModal from "@/components/form/inputsNew/inputSelectModal"
import { InputText } from "@/components/form/inputsNew/inputText"
import InputSwitch from "@/components/form/inputsNew/switch"
import { Controller } from "react-hook-form"
import InputCheckBox from "@/components/form/inputsNew/checkbox"
import { useCreateDialogueViewModel } from "./viewmodel"
import InputPickImage from "@/components/form/inputsNew/inputPickImage"
import React from "react"

export function CreateDialogueView(props: ReturnType<typeof useCreateDialogueViewModel>) {
  const {
    form: {
      dialogue,
      control,
      errors,
      handleSubmit,
      dialogueTypes,
      secretariaList,
      searchAddressAutoCompleteList,
      searchInput,
      preconfigIsFetching,
      isLoading: isLoadingFormSubmit,
    },
  } = props

  return (
    <FullScreen type="Form">
      <ContentBodyForm gap>
        {dialogue && dialogue?.id > 0 ? (
          <>
            <Controller
              control={control}
              name="assunto"
              render={({ field, fieldState }) => (
                <InputSelectModal
                  placeholder="Selecione o assunto"
                  placeholderSearch="Assunto"
                  dataList={dialogueTypes}
                  onSelectItem={(state) => {
                    field.onChange(state.value)
                  }}
                  value={field.value}
                  error={fieldState.error?.message}
                  hasSearch={false}
                  disabled
                />
              )}
            />
            <Controller
              control={control}
              name="secretaria"
              render={({ field, fieldState }) => (
                <InputSelectModal
                  placeholder="Selecione a secretaria"
                  placeholderSearch="Secretaria"
                  dataList={secretariaList}
                  onSelectItem={(state) => {
                    field.onChange(state.value)
                  }}
                  value={field.value}
                  error={fieldState.error?.message}
                  hasSearch={false}
                  disabled
                />
              )}
            />
          </>
        ) : (
          <>
            <Controller
              control={control}
              name="assunto"
              render={({ field, fieldState }) => (
                <InputSelectModal
                  placeholder="Selecione o assunto"
                  placeholderSearch="Assunto"
                  dataList={dialogueTypes}
                  onSelectItem={(state) => {
                    field.onChange(state.value)
                  }}
                  value={field.value}
                  error={fieldState.error?.message}
                  hasSearch={false}
                />
              )}
            />
            <Controller
              control={control}
              name="secretaria"
              render={({ field, fieldState }) => (
                <InputSelectModal
                  placeholder="Selecione a secretaria"
                  placeholderSearch="Secretaria"
                  dataList={secretariaList}
                  onSelectItem={(state) => {
                    field.onChange(state.value)
                  }}
                  value={field.value}
                  error={fieldState.error?.message}
                  hasSearch={false}
                />
              )}
            />
          </>
        )}

        <Controller
          control={control}
          name="titulo"
          render={({ field, fieldState }) => (
            <InputText
              placeholder="Título"
              onChangeText={field.onChange}
              value={field.value}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="descricao"
          render={({ field, fieldState }) => (
            <InputText
              placeholder="Descrição"
              onChangeText={field.onChange}
              value={field.value}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="localPlaceId"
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

        <Controller
          control={control}
          name="foto"
          render={({ field, fieldState }) => (
            <InputPickImage label="foto" onChange={field.onChange} error={fieldState.error?.message} />
          )}
        />
      </ContentBodyForm>
      <ContentFooterForm>
        <ButtonForm title="Criar" variant="primary" isLoading={isLoadingFormSubmit} onPress={handleSubmit} />
      </ContentFooterForm>
    </FullScreen>
  )
}

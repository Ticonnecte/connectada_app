import FullScreen from "@/components/fullscreen"
// import { Container } from "./styles"
import { useCreateVacanciesStepOneViewModel } from "./viewmodel"
import React, { useState } from "react"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import { ButtonForm } from "@/components/form/buttons/Button"
import InputSelectModal from "@/components/form/inputsNew/inputSelectModal"
import { InputText } from "@/components/form/inputsNew/inputText"
import InputSwitch from "@/components/form/inputsNew/switch"
import { Controller } from "react-hook-form"
import InputCheckBox from "@/components/form/inputsNew/checkbox"
import {
  AddButton,
  InputLimiter,
  InputListContainer,
  Label,
  SelectInputRow,
  SkillsCompentenceConteinar,
} from "../styles"
import { Plus } from "lucide-react-native"
import { Tag } from "@/components/form/tag"

export function CreateVacanciesStepOneView(props: ReturnType<typeof useCreateVacanciesStepOneViewModel>) {
  const {
    form: { control, errors, handleSubmit, setValue },
    skills: { inputSkills, setInputSkills, listSkills },
    competence: { inputCompetence, setInputCompetence, listCompetence },
    handleAddSkill,
    handleAddCompetence,
    handleRemoveCompetence,
    handleRemoveSkill,
    competenciasModal,
    funcoes,
    habilidadesModal,
    setores,
  } = props

  return (
    <FullScreen type="Form">
      <ContentBodyForm gap style={{ gap: 30 }}>
        <Controller
          control={control}
          name="company"
          render={({ field, fieldState }) => (
            <InputText
              placeholder="Empresa"
              value={field.value}
              onChangeText={field.onChange}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="sector"
          render={({ field, fieldState }) => (
            <InputSelectModal
              placeholder="Setor"
              title="Setor"
              placeholderSearch="Buscar setor"
              value={field.value}
              onChangeSearch={setores.onChangeInputSearchModalSetores}
              error={fieldState.error?.message}
              hasDebounced
              dataList={setores.list}
              onSelectItem={(item) => {
                field.onChange(item.value)
              }}
            />
          )}
        />

        <Controller
          control={control}
          name="role"
          render={({ field, fieldState }) => (
            <InputSelectModal
              placeholder="Função"
              title="Função"
              placeholderSearch="Buscar função"
              value={field.value}
              onChangeSearch={funcoes.onChangeInputSearchModalFuncao}
              error={fieldState.error?.message}
              hasDebounced
              dataList={funcoes.list}
              onSelectItem={(item) => {
                field.onChange(item.value)
              }}
            />
          )}
        />

        <InputListContainer>
          <Controller
            control={control}
            name="skills"
            render={({ field, fieldState }) => (
              <InputSelectModal
                placeholder="Habilidades"
                title="Habilidades"
                placeholderSearch="Buscar habilidades"
                value={inputSkills}
                onChangeSearch={habilidadesModal.onChangeInputSearchModalHabilidades}
                error={fieldState.error?.message}
                hasDebounced
                dataList={habilidadesModal.list}
                onSelectItem={(item) => {
                  const alreadyExists = listSkills.includes(item.value)
                  if (listSkills.length >= 20 || alreadyExists) return

                  setValue("skills", [...listSkills, item.value])
                  setInputSkills("")
                }}
              />
            )}
          />
          <SkillsCompentenceConteinar>
            {listSkills.map((skill, index) => {
              return (
                <Tag
                  key={skill + index}
                  text={skill}
                  onPress={() => {
                    handleRemoveSkill(index)
                  }}
                />
              )
            })}
          </SkillsCompentenceConteinar>
        </InputListContainer>

        <InputListContainer>
          <Controller
            control={control}
            name="competence"
            render={({ field, fieldState }) => (
              <InputSelectModal
                placeholder="Competências"
                title="Competências"
                placeholderSearch="Buscar competências"
                value={inputCompetence}
                onChangeSearch={competenciasModal.onChangeInputSearchModalCompetencia}
                error={fieldState.error?.message}
                hasDebounced
                dataList={competenciasModal.list}
                onSelectItem={(item) => {
                  const alreadyExists = listCompetence.includes(item.value)
                  if (listCompetence.length >= 20 || alreadyExists) return

                  setValue("competence", [...listCompetence, item.value])
                  setInputCompetence("")
                }}
              />
            )}
          />
          <SkillsCompentenceConteinar>
            {listCompetence.map((competence, index) => {
              return (
                <Tag
                  key={competence + index}
                  text={competence}
                  onPress={() => {
                    handleRemoveCompetence(index)
                  }}
                />
              )
            })}
          </SkillsCompentenceConteinar>
        </InputListContainer>
      </ContentBodyForm>
      <ContentFooterForm>
        <ButtonForm title="Próximo" variant="primary" onPress={handleSubmit} />
      </ContentFooterForm>
    </FullScreen>
  )
}

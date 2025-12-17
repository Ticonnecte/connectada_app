import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { FileUser, BookOpenCheck, Plus } from "lucide-react-native"
import {
	AddButton,
	CheckContainer,
	Container,
	InputLimiter,
	InputListContainer,
	SelectInputRow,
	SkillsCompentenceConteinar,
} from "./styles"
import { useMyCVViewModel } from "./viewmodel"
import React from "react"
import { ButtonForm } from "@/components/form/buttons/Button"
import InputSelectModal from "@/components/form/inputsNew/inputSelectModal"
import { InputText } from "@/components/form/inputsNew/inputText"
import InputSwitch from "@/components/form/inputsNew/switch"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import { Controller } from "react-hook-form"
import InputCheckBox from "@/components/form/inputsNew/checkbox"
import { Tag } from "@/components/form/tag"
import ViewInformation from "@/components/form/inputs/viewInformation"
import { Label } from "./styles"

export function MyCVView(props: ReturnType<typeof useMyCVViewModel>) {
	const {
		form: { control, errors, handleSubmit, watch, setValue, isLoading },
		handleAddCompetence,
		handleAddSkill,
		setores,
		habilidadesModal,
		competenciasModal,
		funcoes,
		handleRemoveCompetence,
		handleRemoveSkill,
		handleSendToCvExperience,
		myCv,
		isFetching,
		habilidades: { inputSkills, listSkills, setInputSkills },
		competencia: { inputCompetence, listCompetence, setInputCompetence },
		experiencia: {},
	} = props
	return (
		<FullScreen type="Form">
			<ContentBodyForm gap style={{ gap: 30 }}>
				<CheckContainer>
					<Controller
						control={control}
						name="tornarPublico"
						render={({ field, fieldState }) => (
							<InputCheckBox
								label="Tornar público ?"
								onChange={field.onChange}
								isSelected={field.value}
								value={!field.value}
								error={fieldState.error?.message}
							/>
						)}
					/>
				</CheckContainer>

				<Controller
					control={control}
					name="funcao"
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

				{/* <Controller
          control={control}
          name="funcao"
          render={({ field, fieldState }) => (
            <InputText
              placeholder="Função"
              value={field.value}
              onChangeText={field.onChange}
              error={fieldState.error?.message}
            />
          )}
        /> */}

				<Controller
					control={control}
					name="setoresDesejados"
					render={({ field, fieldState }) => (
						<InputSelectModal
							placeholder="Setores Desejados"
							title="Setores Desejados"
							placeholderSearch="Buscar setores"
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

				<InputListContainer>
					{/* <InputText
                returnKeyType="done"
                onSubmitEditing={handleAddSkill}
                blurOnSubmit={false}
                placeholder="Habilidades"
                value={inputSkills}
                onChangeText={(skill) => {
                  setInputSkills(skill)
                }}
                error={errors.habilidades?.message}
              /> */}

					<Controller
						control={control}
						name="habilidades"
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

									setValue("habilidades", [...listSkills, item.value])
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
						name="competencia"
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

									setValue("competencia", [...listCompetence, item.value])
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

				<SelectInputRow>
					<InputLimiter>
						<Label>Experiências</Label>
					</InputLimiter>
					<AddButton onPress={handleSendToCvExperience}>
						<Plus size={40} color="#0D4B8C" />
					</AddButton>
				</SelectInputRow>
				<SkillsCompentenceConteinar>
					{(watch("experiencia") ?? []).map((exp, index) => (
						<Tag
							key={index}
							text={`${exp.nomeEmpresa} - ${exp.funcao}`}
							onPress={() => {
								const updated = (watch("experiencia") ?? []).filter((_, i) => i !== index)
								setValue("experiencia", updated)
							}}
						/>
					))}
					{/* {experiences.map((exp, index) => (
            <Tag key={index} text={`${exp.nomeEmpresa} - ${exp.funcao}`} onPress={() => removeExperience(index)} />
          ))} */}
				</SkillsCompentenceConteinar>
			</ContentBodyForm>

			<ContentFooterForm>
				<ButtonForm title="Confirmar" variant="primary" onPress={handleSubmit} isLoading={isLoading} />
			</ContentFooterForm>
		</FullScreen>
	)
}

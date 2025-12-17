import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { FileUser, BookOpenCheck, Plus } from "lucide-react-native"
import {
	AddButton,
	CheckContainer,
	Container,
	InputContainer,
	InputLimiter,
	InputListContainer,
	SelectInputRow,
	SkillsCompentenceConteinar,
} from "./styles"
import { useMyCvExperienceViewModel } from "./viewmodel"
import React from "react"
import { ButtonForm } from "@/components/form/buttons/Button"
import InputSelectModal from "@/components/form/inputsNew/inputSelectModal"
import { InputText } from "@/components/form/inputsNew/inputText"
import InputSwitch from "@/components/form/inputsNew/switch"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import { Controller } from "react-hook-form"
import InputCheckBox from "@/components/form/inputsNew/checkbox"
import { Tag } from "@/components/form/tag"
import { Label } from "@/components/form/inputsNew/styles"
import { Title } from "@/components/fullscreen/styles"
import { maskDate, timeApplyMask } from "@/utils/format/masks"

export function MyCvExperienceView(props: ReturnType<typeof useMyCvExperienceViewModel>) {
	const {
		form: { control, errors, handleSubmit },
	} = props

	return (
		<FullScreen type="Form">
			<ContentBodyForm gap style={{ gap: 30 }}>
				<Controller
					control={control}
					name="nomeEmpresa"
					render={({ field, fieldState }) => (
						<InputText
							placeholder="Empresa"
							onChangeText={field.onChange}
							value={field.value}
							error={fieldState.error?.message}
						/>
					)}
				/>

				<Controller
					control={control}
					name="funcao"
					render={({ field, fieldState }) => (
						<InputText
							placeholder="Função"
							onChangeText={field.onChange}
							value={field.value}
							error={fieldState.error?.message}
						/>
					)}
				/>
				<InputContainer>
					<Label>Período</Label>
					<SelectInputRow style={{ justifyContent: "flex-start", gap: 20, alignItems: "flex-start" }}>
						<InputLimiter style={{ width: "40%" }}>
							<Controller
								control={control}
								name="periodoInicio"
								render={({ field, fieldState }) => (
									<InputText
										keyboardType="numbers-and-punctuation"
										placeholder="07/10/2020"
										value={field.value}
										onChangeText={(text) => field.onChange(maskDate(text))}
										error={fieldState.error?.message}
									/>
								)}
							/>
						</InputLimiter>

						<Label style={{ marginTop: 14 }}>A</Label>

						<InputLimiter style={{ width: "40%" }}>
							<Controller
								control={control}
								name="periodoFinal"
								render={({ field, fieldState }) => (
									<InputText
										keyboardType="numbers-and-punctuation"
										placeholder="07/10/2022"
										value={field.value}
										onChangeText={(text) => field.onChange(maskDate(text))}
										error={fieldState.error?.message}
									/>
								)}
							/>
						</InputLimiter>
					</SelectInputRow>
				</InputContainer>

				<Controller
					control={control}
					name="atividades"
					render={({ field, fieldState }) => (
						<InputText
							placeholder="Atividades"
							onChangeText={field.onChange}
							value={field.value}
							error={fieldState.error?.message}
						/>
					)}
				/>
			</ContentBodyForm>

			<ContentFooterForm>
				<ButtonForm title="Confirmar" variant="primary" onPress={handleSubmit} />
			</ContentFooterForm>
		</FullScreen>
	)
}

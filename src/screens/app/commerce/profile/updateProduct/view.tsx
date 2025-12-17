import { ButtonForm } from "@/components/form/buttons/Button"
import { Container } from "./styles"
import FullScreen from "@/components/fullscreen"
import { Controller } from "react-hook-form"
import { InputText } from "@/components/form/inputsNew/inputText"
import InputPickImage from "@/components/form/inputsNew/inputPickImage"
import { CommerceProfileUpdateProductViewProps } from "./types"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import { currencyApplyMask } from "@/utils/format/masks"

export function CommerceProfileUpdateProductView(props: CommerceProfileUpdateProductViewProps) {
	const { form, handleSubmit, isSubmitting } = props

	return (
		<FullScreen type="Form">
			<Container>
				<ContentBodyForm gap>
					<Controller
						control={form.control}
						name="fotoCapa"
						render={({ field, fieldState }) => (
							<InputPickImage label="Imagem do produto" onChange={field.onChange} error={fieldState.error?.message} />
						)}
					/>

					<Controller
						control={form.control}
						name="nome"
						render={({ field, fieldState }) => (
							<InputText
								placeholder="Nome do produto"
								onChangeText={field.onChange}
								value={field.value}
								error={fieldState.error?.message}
							/>
						)}
					/>

					<Controller
						control={form.control}
						name="descricao"
						render={({ field, fieldState }) => (
							<InputText
								placeholder="Descrição"
								value={field.value}
								error={fieldState.error?.message}
								onChangeText={field.onChange}
							/>
						)}
					/>

					<Controller
						control={form.control}
						name="valor"
						render={({ field, fieldState }) => (
							<InputText
								placeholder="Valor"
								value={field.value ? String(field.value) : ""}
								onChangeText={(text) => field.onChange(currencyApplyMask(text))}
								keyboardType="numeric"
								error={fieldState.error?.message}
							/>
						)}
					/>
				</ContentBodyForm>

				<ContentFooterForm>
					<ButtonForm isLoading={isSubmitting} title="Enviar" onPress={handleSubmit} />
				</ContentFooterForm>
			</Container>
		</FullScreen>
	)
}

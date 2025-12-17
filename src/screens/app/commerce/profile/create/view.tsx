import { ButtonForm } from "@/components/form/buttons/Button"
import InputSelectModal from "@/components/form/inputsNew/inputSelectModal"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import FullScreen from "@/components/fullscreen"
import { useComercioCreateProfileViewmodel } from "./viewmodel"
import { Controller } from "react-hook-form"
import { InputText } from "@/components/form/inputsNew/inputText"
import { InputContainer, InputLimiter, InputListContainer, Label, SelectInputRow, TagContainer } from "./styles"
import { Tag } from "@/components/form/tag"
import InputPickImage from "@/components/form/inputsNew/inputPickImage"
import { phoneApplyMask, timeApplyMask } from "@/utils/format/masks"
import { Container } from "lucide-react-native"

type Props = ReturnType<typeof useComercioCreateProfileViewmodel>

export function ComercioCreateProfileView(props: Props) {
	const { form, tiposComercio, categorias, handleSubmit, searchAddressAutoCompleteList, searchInput, isSubmiting } =
		props
	return (
		<FullScreen type="Form">
			<ContentBodyForm gap>
				<Controller
					control={form.control}
					name="fotoCapa"
					render={({ field, fieldState }) => (
						<InputPickImage label="Foto de perfil" onChange={field.onChange} error={fieldState.error?.message} />
					)}
				/>

				<Controller
					control={form.control}
					name="nome"
					render={({ field, fieldState }) => (
						<InputText
							placeholder="Empreendimento/Estabelecimento"
							value={field.value}
							onChangeText={field.onChange}
							error={fieldState.error?.message}
						/>
					)}
				/>

				<Controller
					control={form.control}
					name="tipoComercioId"
					render={({ field, fieldState }) => (
						<InputSelectModal
							placeholder="Atividade Econômica"
							title="Selecione a atividade econômica"
							placeholderSearch="Buscar atividade econômica"
							value={field.value}
							onChangeSearch={tiposComercio.onChangeInputSearchModalTipoComercio}
							error={fieldState.error?.message}
							hasDebounced
							dataList={tiposComercio.list}
							onSelectItem={(item) => {
								field.onChange(item.value)
							}}
						/>
					)}
				/>
				{!!tiposComercio.tipoComercioIdValue && (
					<InputListContainer>
						<Controller
							control={form.control}
							name="categorias"
							render={({ field, fieldState }) => (
								<InputSelectModal
									placeholder="Categorias"
									title="Categorias"
									hasSearch={false}
									error={fieldState.error?.message}
									value={"" as any}
									hasDebounced
									dataList={categorias.list}
									onSelectItem={(item) => {
										categorias.handleAddCategoria({
											id: item.value,
											nome: item.label,
										})
									}}
								/>
							)}
						/>
						<TagContainer>
							{categorias.selectedCategorias.map((categoria, index) => {
								return (
									<Tag
										key={categoria.id}
										text={categoria.nome}
										onPress={() => {
											categorias.handleRemoveCategoria(categoria)
										}}
									/>
								)
							})}
						</TagContainer>
					</InputListContainer>
				)}

				<Controller
					control={form.control}
					name="enderecoId"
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
					control={form.control}
					name="numeroWhatsApp"
					render={({ field, fieldState }) => (
						<InputText
							placeholder="WhatsApp"
							value={field.value}
							onChangeText={(text) => field.onChange(phoneApplyMask(text))}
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
							onChangeText={field.onChange}
							error={fieldState.error?.message}
						/>
					)}
				/>

				<InputContainer>
					<Label>Horário</Label>
					<SelectInputRow style={{ justifyContent: "flex-start", gap: 20, alignItems: "flex-start" }}>
						<InputLimiter style={{ width: "30%" }}>
							<Controller
								control={form.control}
								name="abreAs"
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
								control={form.control}
								name="fechaAs"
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
			</ContentBodyForm>
			<ContentFooterForm>
				<ButtonForm isLoading={isSubmiting} title="Cadastrar" onPress={handleSubmit} />
			</ContentFooterForm>
		</FullScreen>
	)
}

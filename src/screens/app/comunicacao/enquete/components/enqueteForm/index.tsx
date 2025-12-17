import InputCheckBox from "@/components/form/inputsNew/checkbox"
import { TitleContainer, TitleBlack, Desc, EnqueteFormContainer } from "./styles"
import { Dispatch, SetStateAction, useState } from "react"
import { Enquete } from "@/service/enquete/getOneEnqueteUseCase";

interface EnqueteFormProps {
	title: string;
	options: Enquete["enqueteOpcaoList"];
	isMultiVal: boolean;
	selecionados: number[];
	setSelecionados: Dispatch<SetStateAction<number[]>>
}

export function EnqueteForm({ title, options, isMultiVal, selecionados, setSelecionados }: EnqueteFormProps) {

	const toggleOption = (opcaoIdx: number) => {
		const alreadySelectedOption = selecionados.find(item => item === opcaoIdx);
		if (alreadySelectedOption) {
			setSelecionados(selecionados.filter(item => item !== alreadySelectedOption))
			return;
		}
		if (!isMultiVal && selecionados.length >= 1) return;
		setSelecionados((prev) => (prev.includes(opcaoIdx) ? prev.filter((i) => i !== opcaoIdx) : [...prev, opcaoIdx]))
	}

	return (
		<EnqueteFormContainer>
			<TitleContainer>
				<TitleBlack>{title}</TitleBlack>
				<Desc>Selecione uma ou mais opções</Desc>
			</TitleContainer>

			{options.map((option) => (
				<InputCheckBox
					key={option.opcaoIdx}
					label={option.texto}
					onChange={() => toggleOption(option.opcaoIdx)}
					value={selecionados.includes(option.opcaoIdx)}
					isSelected={selecionados.includes(option.opcaoIdx)}
				/>
			))}
		</EnqueteFormContainer>
	)
}

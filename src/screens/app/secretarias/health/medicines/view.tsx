import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { PillBottle } from "lucide-react-native"
import { Container } from "./styles"
import { useMedicinesViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function MedicinesView(props: ReturnType<typeof useMedicinesViewModel>) {
	const { handleSendToAvailableMedications, handleSendToMedicationRequest, handleSendToMyMedications } = props
	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<SearchBarNews />
			<Container>
				<DefaultCard
					icon={<PillBottle size={32} color={COLORS.PRIMARY_DARK} />}
					title="Medicamentos Disponíveis"
					onPress={handleSendToAvailableMedications}
				/>
				<DefaultCard
					icon={<PillBottle size={32} color={COLORS.PRIMARY_DARK} />}
					title="Solicitação"
					onPress={handleSendToMedicationRequest}
				/>
				<DefaultCard
					icon={<PillBottle size={32} color={COLORS.PRIMARY_DARK} />}
					title="Ver meus Medicamentos"
					onPress={handleSendToMyMedications}
				/>
			</Container>
		</FullScreen>
	)
}

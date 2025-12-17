import { CategoriaInfo, InfoList } from "@/service/categoriaInfo/getCategoriasAtivasUseCase"
import { HomeComponentsStyles as BS } from "../styles"
import { useEffect, useState } from "react"
import { HomeInfoStyles as HI } from "./styles"

interface HomeSectionCategoriasProps {
	infoList: InfoList[]
	handleSendToInfoPage: () => void
}

export function HomeSectionCategoriasInfo({ infoList, handleSendToInfoPage }: HomeSectionCategoriasProps) {
	const [currentInfoIndex, setCurrentInfoIndex] = useState(0)

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentInfoIndex((prevIndex) => (prevIndex === infoList.length - 1 ? 0 : prevIndex + 1))
		}, 5000)

		return () => clearInterval(interval)
	}, [infoList.length])

	const currentInfo = infoList[currentInfoIndex]

	return (
		<HI.Container>
			<HI.InfoContainer onPress={handleSendToInfoPage}>
				<HI.InfoUpContainer>
					<HI.InfoUpTextContainer>
						{/* <HI.InfoPinContainer>
							<HI.InfoPin>Site</HI.InfoPin>
						</HI.InfoPinContainer> */}
						<HI.InfoTitle numberOfLines={2} ellipsizeMode="tail">
							{currentInfo?.lead}
						</HI.InfoTitle>
					</HI.InfoUpTextContainer>
					<HI.InfoContainerIMG>
						<HI.InfoIMG source={{ uri: currentInfo?.fotoCapa }} />
					</HI.InfoContainerIMG>
				</HI.InfoUpContainer>
				<HI.Line />
				<HI.InfoBotContainer>
					<HI.CircleContainer>
						{infoList.map((info, index) =>
							index === currentInfoIndex ? <HI.GreenCircle key={info.id} /> : <HI.Circle key={info.id} />
						)}
					</HI.CircleContainer>
					<HI.GreenTextContainer>
						<HI.GreenText>Saiba mais</HI.GreenText>
					</HI.GreenTextContainer>
				</HI.InfoBotContainer>
			</HI.InfoContainer>
		</HI.Container>
	)
}

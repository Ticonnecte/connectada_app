import Facebook from "@assets/images/pages/home/Facebook.png"
import Site from "@assets/images/pages/home/Site.png"
import Instagram from "@assets/images/pages/home/Instagram.png"
import Youtube from "@assets/images/pages/home/Youtube.png"
import { SocialMediaStyles as SM } from "./styles"
import { Linking } from "react-native"
import { useAppStartupData } from "@/contexts/appStartupData/appStartupDataContext"

// TODO Trocar as PNGs por SVG

export function HomeSocialMedia() {
	const { redeSociais } = useAppStartupData()

	const sendToLink = (link: string) => {
		Linking.openURL(link)
	}

	return (
		<SM.Container>
			{redeSociais.facebook && (
				<SM.Button onPress={() => sendToLink(redeSociais.facebook)}>
					<SM.Image source={Facebook} />
					<SM.Text>Facebook</SM.Text>
				</SM.Button>
			)}

			{redeSociais.youtube && (
				<SM.Button onPress={() => sendToLink(redeSociais.youtube)}>
					<SM.Image source={Youtube} />
					<SM.Text>Youtube</SM.Text>
				</SM.Button>
			)}

			{redeSociais.site && (
				<SM.Button onPress={() => sendToLink(redeSociais.site)}>
					<SM.Image source={Site} />
					<SM.Text>Site</SM.Text>
				</SM.Button>
			)}

			{redeSociais.instagram && (
				<SM.Button onPress={() => sendToLink(redeSociais.instagram)}>
					<SM.Image source={Instagram} />
					<SM.Text>Instagram</SM.Text>
				</SM.Button>
			)}
		</SM.Container>
	)
}

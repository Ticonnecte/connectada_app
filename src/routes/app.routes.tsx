import React from "react"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import useSessionUserStore from "@/infra/store/sessionUser"

import { HomeScreen } from "@/screens/app/home"
import Header from "@/components/routes/notAuth/header"
import NewsScreen from "@/screens/app/news/home"
import { NewsDetailsScreen } from "@/screens/app/news/details"
import HealthScreen from "@/screens/app/secretarias/health/home"
import { HealthMap } from "@/screens/app/secretarias/health/map"
import NewsDetails from "@/screens/app/news/NewsDetails"
import SideBarRoutes from "./sidebar.routes"
import { RootStackParamList } from "@/types/navigation"
import CopeScreen from "@/screens/app/secretarias/cope/home"
import AllSecretariatsScreen from "@/screens/app/secretarias/allSecretarias"
import WorkScreen from "@/screens/app/secretarias/cope/contratado/home"
import HireScreen from "@/screens/app/secretarias/cope/contratante/home"
import MyCVScreen from "@/screens/app/secretarias/cope/contratado/myCV"
import BankCVScreen from "@/screens/app/secretarias/cope/contratante/bankCV"
import MyVacanciesScreen from "@/screens/app/secretarias/cope/contratante/vagas/verVacancies/home"
import MayorScreen from "@/screens/app/moreServices/talkToMayor/home"
import MoreServicesScreen from "@/screens/app/moreServices/home"
import CreateDialogueScreen from "@/screens/app/moreServices/talkToMayor/createDialogue"
import ListDialoguesScreen from "@/screens/app/moreServices/talkToMayor/myDialogues/home"
import SocialServiceScreen from "@/screens/app/secretarias/socialService/home"
import EducationScreen from "@/screens/app/secretarias/education/home"
import UrbanizationScreen from "@/screens/app/secretarias/urbanization/home"
import CreateVacanciesStepOneScreen from "@/screens/app/secretarias/cope/contratante/vagas/insertVagas/createVacanciesStepOne"
import CreateVacanciesStepTwoScreen from "@/screens/app/secretarias/cope/contratante/vagas/insertVagas/createVacanciesStepTwo"
import CreateVacanciesStepThreeScreen from "@/screens/app/secretarias/cope/contratante/vagas/insertVagas/createVacanciesStepThree"
import CemeteryScreen from "@/screens/app/secretarias/urbanization/cemetery"
import IlluminationScreen from "@/screens/app/secretarias/urbanization/illumination"
import MarketsScreen from "@/screens/app/secretarias/urbanization/markets"
import PublicRoadsScreen from "@/screens/app/secretarias/urbanization/publicRoads"
import SquareScreen from "@/screens/app/secretarias/urbanization/square"
import CheckStatusScreen from "@/screens/app/moreServices/talkToMayor/myDialogues/checkStatus"
import AgentsScreen from "@/screens/app/secretarias/health/healthAgents"
import AppointmentScreen from "@/screens/app/secretarias/health/appointment"
import ExamsScreen from "@/screens/app/secretarias/health/exams"
import MedicinesScreen from "@/screens/app/secretarias/health/medicines"
import ProfessionalsScreen from "@/screens/app/secretarias/health/professionals"
import ConfigurationsScreen from "@/screens/app/sidebar/configurations/home"
import NotificationsScreen from "@/screens/app/sidebar/configurations/notifications"
import ProfileScreen from "@/screens/app/sidebar/profile"
import AccountScreen from "@/screens/app/sidebar/configurations/account"
import SeeVacanciesDetailsScreen from "@/screens/app/secretarias/cope/contratado/seeVacancies/details"
import SeeVacanciesScreen from "@/screens/app/secretarias/cope/contratado/seeVacancies"
import MyVacanciesDetailsScreen from "@/screens/app/secretarias/cope/contratante/vagas/verVacancies/details"
import BankCvDetailsScreen from "@/screens/app/secretarias/cope/contratante/bankCV/details"
import MyCvExperienceScreen from "@/screens/app/secretarias/cope/contratado/myCV/myCvExperience"
import PesquisaScreen from "@/screens/app/comunicacao/pesquisa/home"
import EnquetesScreen from "@/screens/app/comunicacao/enquete/home"
import AgendaCulturalScreen from "@/screens/app/comunicacao/agendaCultural/home"
import EnquetesQuestionsScreen from "@/screens/app/comunicacao/enquete/enqueteQuestions"
import BlankScreen from "@/screens/app/secretarias/blankScreen"
import EnqueteApuracaoScreen from "@/screens/app/comunicacao/enquete/apuracao"
import { CormecioHome as CommerceHome } from "@/screens/app/commerce/home"
import CommerceCreateProfileScreen from "@/screens/app/commerce/profile/create"
import { CormecioLojaHome as CommerceLojaHome } from "@/screens/app/commerce/lojas/home"
import { CormecioLojaDetails as CommerceLojaDetails } from "@/screens/app/commerce/lojas/details"
import AjudaScreen from "@/screens/app/sidebar/ajuda/home"
import FaqScreen from "@/screens/app/sidebar/ajuda/faq"
import EmailHelpScreen from "@/screens/app/sidebar/ajuda/help"
import { MyCommerces } from "@/screens/app/commerce/profile/myCommerces"
import { withRequireRegistration } from "@/components/routes/middlewares/withRequireRegistration"
import AgendaCulturalDetailScreen from "@/screens/app/comunicacao/agendaCultural/detail"
import ChangePasswordScreen from "@/screens/app/sidebar/configurations/changePassword"
import { ConfirmIdentityScreen } from "@/screens/Auth/confirmIdentity"
import { CommerceProfileDetailsScreen } from "@/screens/app/commerce/profile/details"
import { CommerceProfileRegisterProductScreen } from "@/screens/app/commerce/profile/registerProduct"
import { CommerceProfileUpdateScreen } from "@/screens/app/commerce/profile/update"
import { CommerceProfileUpdateProductScreen } from "@/screens/app/commerce/profile/updateProduct"
import InfoScreen from "@/screens/app/home/Informacoes/home"
import InfoDetailsScreen from "@/screens/app/home/Informacoes/infoDetails"

// const { Navigator, Screen, Group } = createNativeStackNavigator<RootStackParamList>()
const { Navigator, Screen, Group } = createNativeStackNavigator()

export default function AppRoutes() {
	const { isRegistered } = useSessionUserStore()

	const initialPage = "Home"

	return (
		<Navigator
			initialRouteName={initialPage}
			screenOptions={{
				headerShown: true,
				animation: "flip",
				keyboardHandlingEnabled: true,
				header: ({ options, back }) => {
					// if (back || options.title) return <Header title={options.title} back={back} />
					return <Header title={options.title} back={back} />
				},
			}}
		>
			<Screen name="Home" component={SideBarRoutes} options={{ headerShown: false }} />
			<Screen name="Ajuda" component={AjudaScreen} options={{ headerShown: true, title: "Precisa de Ajuda?" }} />
			<Screen name="FAQ" component={FaqScreen} options={{ headerShown: true, title: "FAQ" }} />
			<Screen name="EmailAjuda" component={EmailHelpScreen} options={{ headerShown: true, title: "Ouvidoria" }} />

			<Screen
				name="Profile"
				component={withRequireRegistration(ProfileScreen)}
				options={{ headerShown: true, title: "Meu Perfil" }}
			/>
			<Screen
				name="Configurations"
				component={withRequireRegistration(ConfigurationsScreen)}
				options={{ headerShown: true, title: "Opções" }}
			/>
			<Screen
				name="Notifications"
				component={NotificationsScreen}
				options={{ headerShown: true, title: "Notificações" }}
			/>
			<Screen name="Account" component={AccountScreen} options={{ headerShown: true, title: "Conta" }} />
			<Screen
				name="ChangePassword"
				component={ChangePasswordScreen}
				options={{ headerShown: true, title: "Alterar senha" }}
			/>
			<Screen
				name="Pesquisas"
				component={withRequireRegistration(PesquisaScreen)}
				options={{ headerShown: true, title: "Pesquisas" }}
			/>
			<Screen
				name="Enquetes"
				component={withRequireRegistration(EnquetesScreen)}
				options={{ headerShown: true, title: "Enquetes" }}
			/>
			<Screen
				name="EnquetesQuestions"
				component={EnquetesQuestionsScreen}
				options={{ headerShown: true, title: "Enquetes" }}
			/>

			<Screen
				name="EnqueteApuracao"
				component={EnqueteApuracaoScreen}
				options={{ headerShown: true, title: "Apuração da enquete" }}
			/>

			<Group>
				<Screen
					name="AgendaCultural"
					component={AgendaCulturalScreen}
					options={{ headerShown: true, title: "Agenda Cultural" }}
				/>

				<Screen
					name="AgendaCulturalDetail"
					component={AgendaCulturalDetailScreen}
					options={{ headerShown: true, title: "Agenda Cultural" }}
				/>
			</Group>

			<Screen
				name="BlankScreen"
				component={withRequireRegistration(BlankScreen)}
				options={{ headerShown: true, title: "Secretarias Digitais" }}
			/>
			<Screen
				name="SeeAllSecretariats"
				component={withRequireRegistration(AllSecretariatsScreen)}
				options={{ headerShown: true, title: "Secretarias Digitais" }}
			/>
			<Screen name="Health" component={HealthScreen} options={{ headerShown: true, title: "Saúde" }} />
			<Screen
				name="SocialServices"
				component={SocialServiceScreen}
				options={{ headerShown: true, title: "Serviços Sociais" }}
			/>
			<Screen name="Education" component={EducationScreen} options={{ headerShown: true, title: "Educação" }} />
			<Screen
				name="Urbanization"
				component={UrbanizationScreen}
				options={{ headerShown: true, title: "Urbanização" }}
			/>
			<Screen name="COPE" component={CopeScreen} options={{ headerShown: true, title: "COPE" }} />
			<Screen name="News" component={NewsScreen} options={{ headerShown: true, title: "Notícias" }} />
			<Screen name="NewsDetails" component={NewsDetails} options={{ headerShown: true, title: "Notícias" }} />

			<Screen name="Infos" component={InfoScreen} options={{ headerShown: true, title: "Informações" }} />
			<Screen name="InfoDetails" component={InfoDetailsScreen} options={{ headerShown: true, title: "Informação" }} />

			<Screen
				name="TalkToMayor"
				component={withRequireRegistration(MayorScreen)}
				options={{ headerShown: true, title: "Denúncias" }}
			/>
			<Screen
				name="MoreServices"
				component={MoreServicesScreen}
				options={{ headerShown: true, title: "Mais Serviços" }}
			/>
			<Screen
				name="CreateDialogue"
				component={CreateDialogueScreen}
				options={{ headerShown: true, title: "Novo Diálogo" }}
			/>
			<Screen
				name="MyDialogues"
				component={ListDialoguesScreen}
				options={{ headerShown: true, title: "Meus Diálogos" }}
			/>
			<Screen
				name="CheckStatusDialogues"
				component={CheckStatusScreen}
				options={{ headerShown: true, title: "Status" }}
			/>
			<Screen name="HealthMap" component={HealthMap} options={{ headerShown: true, title: "Saúde" }} />
			<Screen name="Work" component={WorkScreen} options={{ headerShown: true, title: "Trabalhar" }} />
			<Screen name="Hire" component={HireScreen} options={{ headerShown: true, title: "Contratar" }} />
			<Screen
				name="SeeVacancies"
				component={SeeVacanciesScreen}
				options={{ headerShown: true, title: "Vagas em aberto" }}
			/>
			<Screen
				name="SeeVacanciesDetails"
				component={SeeVacanciesDetailsScreen}
				options={{ headerShown: true, title: "Vaga" }}
			/>
			<Screen name="MyCV" component={MyCVScreen} options={{ headerShown: true, title: "Meu CV" }} />
			<Screen
				name="MyCVExperience"
				component={MyCvExperienceScreen}
				options={{ headerShown: true, title: "Experiência" }}
			/>
			<Group>
				<Screen
					name="CreateVacanciesStepOne"
					component={CreateVacanciesStepOneScreen}
					options={{ headerShown: true, title: "Abrir Vaga" }}
				/>
				<Screen
					name="CreateVacanciesStepTwo"
					component={CreateVacanciesStepTwoScreen}
					options={{ headerShown: true, title: "Abrir Vaga" }}
				/>
				<Screen
					name="CreateVacanciesStepThree"
					component={CreateVacanciesStepThreeScreen}
					options={{ headerShown: true, title: "Abrir Vaga" }}
				/>
			</Group>
			<Screen name="MyVacancies" component={MyVacanciesScreen} options={{ headerShown: true, title: "Minhas Vagas" }} />
			<Screen
				name="MyVacanciesDetails"
				component={MyVacanciesDetailsScreen}
				options={{ headerShown: true, title: "Minha Vaga" }}
			/>
			<Screen name="BankCV" component={BankCVScreen} options={{ headerShown: true, title: "Banco de CV" }} />
			<Screen
				name="BankCvDetails"
				component={BankCvDetailsScreen}
				options={{ headerShown: true, title: "Banco de CV" }}
			/>
			<Screen name="Cemetery" component={CemeteryScreen} options={{ headerShown: true, title: "Cemitério" }} />
			<Screen name="Illumination" component={IlluminationScreen} options={{ headerShown: true, title: "Iluminação" }} />
			<Screen name="Markets" component={MarketsScreen} options={{ headerShown: true, title: "Mercados e feiras" }} />
			<Screen
				name="PublicRoads"
				component={PublicRoadsScreen}
				options={{ headerShown: true, title: "Vias Públicas" }}
			/>
			<Screen name="Square" component={SquareScreen} options={{ headerShown: true, title: "Praças" }} />
			<Screen name="Agents" component={AgentsScreen} options={{ headerShown: true, title: "Agentes de Saúde" }} />
			<Screen name="Appointment" component={AppointmentScreen} options={{ headerShown: true, title: "Consultas" }} />
			<Screen name="Exams" component={ExamsScreen} options={{ headerShown: true, title: "Exames" }} />
			<Screen name="Medicines" component={MedicinesScreen} options={{ headerShown: true, title: "Medicamentos" }} />
			<Screen
				name="Professionals"
				component={ProfessionalsScreen}
				options={{ headerShown: true, title: "Profissionais" }}
			/>

			<Group>
				<Screen name="CommerceHome" component={CommerceHome} options={{ headerShown: true, title: "Comercio local" }} />

				<Screen
					name="MyCommerces"
					component={withRequireRegistration(MyCommerces)}
					options={{ headerShown: true, title: "Meus comércios" }}
				/>

				<Screen
					name="CommerceCreateProfile"
					component={withRequireRegistration(CommerceCreateProfileScreen)}
					options={{ headerShown: true, title: "Cadastrar comércio" }}
				/>

				<Screen
					name="CommerceProfileDetails"
					component={CommerceProfileDetailsScreen}
					options={{ headerShown: true }}
				/>

				<Screen
					name="CommerceProfileUpdate"
					component={CommerceProfileUpdateScreen}
					options={{ headerShown: true, title: "Editar comércio" }}
				/>

				<Screen
					name="CommerceProfileRegisterProduct"
					component={CommerceProfileRegisterProductScreen}
					options={{ headerShown: true, title: "Produto/Serviço" }}
				/>

				<Screen
					name="CommerceProfileUpdateProduct"
					component={CommerceProfileUpdateProductScreen}
					options={{ headerShown: true, title: "Produto/Serviço" }}
				/>

				<Screen name="CommerceLojaHome" component={CommerceLojaHome} options={{ headerShown: true, title: "" }} />

				<Screen name="CommerceLojaDetails" component={CommerceLojaDetails} options={{ headerShown: true, title: "" }} />
			</Group>
		</Navigator>
	)
}

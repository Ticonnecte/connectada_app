import { ICreateCarFormStepOneData } from "@/screens/app/Car/CreateCar/FormOne"
import { AcceptedTripByHourly } from "./pages/requestTrip/requestByHour"
import { RouteProp } from "@react-navigation/native"
import { Comercio } from "@/service/comercio/comercioLoja/getOneComercioUseCase"
import { Produto } from "@/service/comercio/getFilteredProductsUseCase"
import { InfoList } from "@/service/categoriaInfo/getCategoriasAtivasUseCase"

export type PageParams<T extends keyof RootStackParamList> = RouteProp<RootStackParamList, T>

export type RootStackParamList = {
	Initial: undefined
	Login: undefined
	News: undefined
	Ajuda: undefined
	EmailAjuda: undefined
	FAQ: undefined
	Home: undefined
	ConfirmIdentity: undefined
	BlankScreen: { id: string }
	Health: undefined
	COPE: undefined
	Urbanization: undefined
	Education: undefined
	SocialServices: undefined
	Pesquisas: undefined
	Enquetes: undefined
	EnquetesQuestions: { id: number }
	EnqueteApuracao: { id: number }

	Pesquisas: undefined
	Enquetes: undefined
	EnquetesQuestions: { id: number }

	CommerceLojaDetails: { id: string }
	CommerceLojaHome: { id: string; name: string }
	CommerceHome: undefined

	CommerceCreateProfile: undefined
	CommerceProfileDetails: { id: string }
	CommerceProfileUpdate: { id: string; comercio?: Comercio }
	CommerceProfileRegisterProduct: { id: string }

	CommerceProfileUpdateProduct: { id: string; produto: Produto }
	// CommerceProfileUpdateProduct: { id: string }

	MyCommerces: undefined

	AgendaCultural: undefined
	AgendaCulturalDetail: { id: string }

	Infos: { info: InfoList[] }
	InfoDetails: { id: string }

	LoginAsGuest: undefined
	RegisterStepOne: undefined
	RegisterStepTwo: { username: string }
	RegisterStepThree: undefined
	NewsDetails: { id: string }
	HealthMap: undefined
	SeeAllSecretariats: undefined
	Work: undefined
	Hire: undefined
	SeeVacancies: undefined
	SeeVacanciesDetails: { id: number }
	MyCV: undefined
	MyCVExperience: undefined
	PasswordCode: { username: string }
	PasswordUsername: undefined
	PasswordConfirm: { code: string; username: string }
	CreateVacanciesStepOne: { id: number }
	CreateVacanciesStepTwo: undefined
	CreateVacanciesStepThree: undefined
	MyVacancies: undefined
	MyVacanciesDetails: { id: number }
	BankCV: undefined
	BankCvDetails: { id: number }
	TalkToMayor: undefined
	MoreServices: undefined
	CreateDialogue: { id: number }
	MyDialogues: undefined
	Cemetery: undefined
	Illumination: undefined
	Markets: undefined
	PublicRoads: undefined
	Square: undefined
	CheckStatusDialogues: { id: string }
	Agents: undefined
	Appointment: undefined
	Exams: undefined
	Medicines: undefined
	Professionals: undefined
	Configurations: undefined
	Notifications: undefined
	Profile: undefined
	Account: undefined
	ChangePassword: undefined
} & SecretariasRoutes

export interface SecretariasRoutes {
	Urbanization: undefined
	COPE: undefined
	Education: undefined
	SocialServices: undefined
	Health: undefined

	Agricultura: undefined
	Animais: undefined
	DefesaCivil: undefined
	EsportesELazer: undefined
	MeioAmbiente: undefined
	Mobilidade: undefined
	Moradia: undefined
	ObrasEMelhorias: undefined
}

declare global {
	namespace ReactNavigation {
		interface RootParamList extends RootStackParamList {}
	}
}

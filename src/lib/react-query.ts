import { QueryClient } from "@tanstack/react-query"
const MINUTE = 1000 * 60
export const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			// cacheTime: 10 * MINUTE,
			gcTime: 10 * MINUTE,
		},
	},
})

export const queryKeys = {
	homeRequestList: "home-request-list",
	categorias: "categorias",

	comercioTipoHome: "comercio-tipo-home",
	comercioLojaHome: "comercio-loja-home",
	myCommerces: "my-commerces",
	myProducts: "myProducts",

	tenantBairros: "tenant-bairros",
	listBanners: "banner-request-list",
	homeListNewsHome: "home-news-request-list",
	listNewsHome: "news-request-list",
	listEnquetesVigentes: "enquestes-vigentes-list",
	listPesquisasVigentes: "pesquisas-vigentes-list",
	listVecancies: "vecancies-request-list",
	listDialogues: "dialogue-request-list",
	listHistoryDialogue: "history-dialogue-request-list",
	listAllSecretarias: "listAllSecretarias",
	oneNews: "one-news",
	searchAddressAutoCompleteList: "searchAddressAutoCompleteList",
	vagaFaixaSalarialList: "vagaFaixaSalarialList",
	seeVacanciesDetails: "seeVacanciesDetails",
	listMinhasVagas: "listMinhasVagas",
	listCvs: "listCvs",
	listSetores: "listSetores",
	listHabilidades: "listHabilidades",
	listCompetencias: "listCompetencias",
	listFuncoes: "listFuncoes",

	getFilteredAgendaCultural: "getFilteredAgendaCultural",

	getFilteredProducts: "getFilteredProducts",

	getAllPreConfig: "getAllPreConfig",
	getOnePreConfig: "getOnePreConfig",

	getSecretariaOrdem: "getSecretariaOrdem",
	getOneSecretaria: "getOneSecretaria",

	getCategoriaAtivas: "getCategoriaAtivas",
	getOneInformacao: "getOneInformacao",

	getOneCv: "getOneCv",
	getMyCv: "getMyCv",
}

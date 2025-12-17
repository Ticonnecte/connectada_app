import { useNavigation } from "@react-navigation/native"
import { MyCvSchema } from "./schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { CvExperienceSchemaType, MyCvSchemaType } from "./types"
import { useEffect, useMemo, useState } from "react"
import { useExperienceStore } from "@/store/forms/createCvExperienceStore"
import { createCvUseCase } from "@/service/cv/createCvUseCase"
import { useToastify } from "@/hooks/useToastify/provider"
import { getMyCv, getMyCvUseCase } from "@/service/cv/getMyCvUseCase"
import { queryKeys } from "@/lib/react-query"
import { useQuery } from "@tanstack/react-query"
import useSessionStore from "@/store/session"
import { setoresListUseCase } from "@/service/sugestaoList/setoresListUseCase"
import { funcoesListUseCase } from "@/service/sugestaoList/funcaoListUseCase"
import { competenciasListUseCase } from "@/service/sugestaoList/competenciaListUseCase"
import { habilidadesListUseCase } from "@/service/sugestaoList/habilidadesListUseCase"

interface useMyCVViewModelProps {
	createCvUseCase: ReturnType<typeof createCvUseCase>
	getMyCvUseCase: ReturnType<typeof getMyCvUseCase>
	setoresListUseCase: ReturnType<typeof setoresListUseCase>
	funcoesListUseCase: ReturnType<typeof funcoesListUseCase>
	habilidadesListUseCase: ReturnType<typeof habilidadesListUseCase>
	competenciasListUseCase: ReturnType<typeof competenciasListUseCase>
}

export function useMyCVViewModel({
	createCvUseCase,
	getMyCvUseCase,
	setoresListUseCase,
	competenciasListUseCase,
	funcoesListUseCase,
	habilidadesListUseCase,
}: useMyCVViewModelProps) {
	const { navigate } = useNavigation()
	const { toast } = useToastify()
	const { isLoading, setIsLoading } = useSessionStore()
	const { dbExperiences, resetLocalExperiences, localExperiences, addManyDbExperience } = useExperienceStore()
	const {
		control,
		handleSubmit,
		watch,
		reset,
		setValue,
		formState: { errors },
	} = useForm<MyCvSchemaType>({
		resolver: zodResolver(MyCvSchema),
		defaultValues: {
			funcao: "",
			setoresDesejados: "",
			competencia: [],
			habilidades: [],
			experiencia: [],
			tornarPublico: false,
		},
	})

	const {
		data: myCv,
		isFetching,
		error,
	} = useQuery<getMyCv>({
		queryKey: [queryKeys.getMyCv],
		queryFn: async () => {
			console.log("🔍 Buscando dados do seu CV:")
			try {
				return await getMyCvUseCase.exec()
			} catch (err) {
				console.error("Erro ao buscar dados do seu CV:", err)
				throw err
			}
		},
	})
	const [searchModalSetores, setSearchModalSetores] = useState("")
	const [searchModalFuncao, setSearchModalFuncao] = useState("")
	const [searchModalCompetencia, setSearchModalCompetencia] = useState("")
	const [searchModalHabilidades, setSearchModalHabilidades] = useState("")

	function onChangeInputSearchModalSetores(text: string) {
		setSearchModalSetores(text)
	}

	function onChangeInputSearchModalFuncao(text: string) {
		setSearchModalFuncao(text)
	}

	function onChangeInputSearchModalHabilidades(text: string) {
		setSearchModalHabilidades(text)
	}

	function onChangeInputSearchModalCompetencia(text: string) {
		setSearchModalCompetencia(text)
	}

	// LIST SETORES
	const { data: setores = [] } = useQuery({
		queryKey: [queryKeys.listSetores, searchModalSetores],
		queryFn: async () => {
			console.log("🔍 Buscando os setores:")
			try {
				const list = await setoresListUseCase.exec(searchModalSetores, 100)
				return [...list, { label: searchModalSetores, value: searchModalSetores }]
			} catch (err) {
				console.error("Erro ao buscar os setores:", err)
				throw err
			}
		},
		placeholderData: [],
	})

	//LIST HABILIDADES
	const { data: habilidades } = useQuery({
		queryKey: [queryKeys.listHabilidades, searchModalHabilidades],
		queryFn: async () => {
			console.log("🔍 Buscando as habilidades:")
			try {
				const list = await habilidadesListUseCase.exec(searchModalHabilidades, 100)
				const formattedList = list.map((item) => ({
					label: item,
					value: item,
				}))
				return [...formattedList, { label: searchModalHabilidades, value: searchModalHabilidades }]
			} catch (err) {
				console.error("Erro ao buscar os setores:", err)
				throw err
			}
		},
		placeholderData: [],
	})

	//LIST COMPETENCIAS
	const { data: competencias } = useQuery({
		queryKey: [queryKeys.listCompetencias, searchModalCompetencia],
		queryFn: async () => {
			console.log("🔍 Buscando as competências:")
			try {
				const list = await competenciasListUseCase.exec(searchModalCompetencia, 100)
				const formattedList = list.map((item) => ({
					label: item,
					value: item,
				}))
				return [...formattedList, { label: searchModalCompetencia, value: searchModalCompetencia }]
			} catch (err) {
				console.error("Erro ao buscar as competências:", err)
				throw err
			}
		},
		placeholderData: [],
	})

	//LIST FUNÇÕES
	const { data: funcoes = [] } = useQuery({
		queryKey: [queryKeys.listFuncoes, searchModalFuncao],
		queryFn: async () => {
			console.log("🔍 Buscando as funções:")
			try {
				const list = await funcoesListUseCase.exec(searchModalFuncao, 100)
				const formattedList = list.map((item) => ({
					label: item,
					value: item,
				}))
				return [...formattedList, { label: searchModalFuncao, value: searchModalFuncao }]
			} catch (err) {
				console.error("Erro ao buscar as funções:", err)
				throw err
			}
		},
		placeholderData: [],
	})

	const [inputSkills, setInputSkills] = useState("")

	const listSkills = watch("habilidades") || []

	const [inputCompetence, setInputCompetence] = useState("")

	const listCompetence = watch("competencia")

	useEffect(() => {
		if (!myCv) return

		if (myCv) {
			reset({
				habilidades: myCv.habilidadeList ?? [],
				competencia: myCv.competenciaList ?? [],
				setoresDesejados: myCv.setorMercado ?? "",
				funcao: myCv.funcao ?? "",
				tornarPublico: myCv.tornarPublico ?? false,
				experiencia: myCv.experienciaList ?? [],
			})

			addManyDbExperience(myCv.experienciaList)
		}
	}, [myCv])

	//Resolução do "Valor indefinido" dos InputsSelect
	const searchFuncaoList = useMemo(() => {
		const alreadyInList = funcoes.some((item) => item.value === myCv?.funcao)
		return myCv && !alreadyInList ? [...funcoes, { label: myCv.funcao, value: myCv.funcao }] : funcoes
	}, [myCv, funcoes])

	const searchSetoresList = useMemo(() => {
		const alreadyInList = setores.some((item) => item.value === myCv?.setorMercado)
		return myCv && !alreadyInList ? [...setores, { label: myCv.setorMercado, value: myCv.setorMercado }] : setores
	}, [myCv, setores])

	useEffect(() => {
		setValue("experiencia", localExperiences)
	}, [localExperiences])

	useEffect(() => {
		return () => {
			resetLocalExperiences()
		}
	}, [resetLocalExperiences])

	function handleAddSkill() {
		if (!inputSkills.trim() || listSkills.length >= 20) return
		setValue("habilidades", [...listSkills, inputSkills])
		setInputSkills("")
	}

	function handleAddCompetence() {
		if (!inputCompetence.trim() || listCompetence.length >= 20) return
		setValue("competencia", [...listCompetence, inputCompetence])
		setInputCompetence("")
	}

	function handleRemoveSkill(index: number) {
		const list = listSkills.filter((skill, skillIndex) => skillIndex !== index)
		setValue("habilidades", list)
	}

	function handleRemoveCompetence(index: number) {
		const list = listCompetence.filter((competence, competenceIndex) => competenceIndex !== index)
		setValue("competencia", list)
	}

	function handleSendToCvExperience() {
		navigate("MyCVExperience")
	}

	function formatDateToISO(date: string) {
		const [day, month, year] = date.split("/")
		return `${year}-${month}-${day}`
	}

	async function onSubmit(data: MyCvSchemaType) {
		try {
			setIsLoading(true)
			addManyDbExperience(data.experiencia ?? [])
			await createCvUseCase.exec({
				competenciaList: data.competencia,
				experienciaList: (data.experiencia ?? []).map((exp) => ({
					...exp,
					periodoInicio: formatDateToISO(exp.periodoInicio),
					periodoFinal: formatDateToISO(exp.periodoFinal),
				})),
				funcao: data.funcao,
				habilidadeList: data.habilidades,
				setorMercado: data.setoresDesejados,
				tornarPublico: data.tornarPublico,
			})

			toast.success("Seus dados foram atualizados com sucesso!")
			navigate("Work")
		} catch (error: any) {
			toast.error(error.message)
		} finally {
			setIsLoading(false)
		}
	}

	return {
		form: { handleSubmit: handleSubmit(onSubmit), errors, control, watch, setValue, isLoading },
		handleAddCompetence,
		handleAddSkill,
		handleRemoveCompetence,
		handleRemoveSkill,
		handleSendToCvExperience,
		myCv,
		isFetching,
		error,
		habilidadesModal: { list: habilidades ?? [], searchModalHabilidades, onChangeInputSearchModalHabilidades },
		competenciasModal: { list: competencias ?? [], searchModalCompetencia, onChangeInputSearchModalCompetencia },
		funcoes: { list: searchFuncaoList ?? [], searchModalFuncao, onChangeInputSearchModalFuncao },
		setores: { list: searchSetoresList ?? [], searchModalSetores, onChangeInputSearchModalSetores },
		experiencia: {},
		habilidades: { inputSkills, setInputSkills, listSkills },
		competencia: { inputCompetence, setInputCompetence, listCompetence },
	}
}

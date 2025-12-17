import { useNavigation } from "@react-navigation/native"
import { CriarVagaStepOneSchema } from "../schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { CriarVagaStepOneSchemaType } from "../types"
import { useEffect, useMemo, useState } from "react"
import { array } from "zod"
import { useInsertVagaFormStore } from "@/store/forms/insertVaga"
import { editVagaUseCase } from "@/service/vagas/editVagaUseCase"
import { getOneVagaUseCase, getVaga } from "@/service/vagas/getOneVagaUseCase"
import { queryKeys } from "@/lib/react-query"
import { useQuery } from "@tanstack/react-query"
import { getMyCv } from "@/service/cv/getMyCvUseCase"
import { competenciasListUseCase } from "@/service/sugestaoList/competenciaListUseCase"
import { funcoesListUseCase } from "@/service/sugestaoList/funcaoListUseCase"
import { habilidadesListUseCase } from "@/service/sugestaoList/habilidadesListUseCase"
import { setoresListUseCase } from "@/service/sugestaoList/setoresListUseCase"

interface useCreateVacanciesStepOneViewModelProps {
  getOneVagaUseCase: ReturnType<typeof getOneVagaUseCase>
  id?: number
  setoresListUseCase: ReturnType<typeof setoresListUseCase>
  funcoesListUseCase: ReturnType<typeof funcoesListUseCase>
  habilidadesListUseCase: ReturnType<typeof habilidadesListUseCase>
  competenciasListUseCase: ReturnType<typeof competenciasListUseCase>
}

export function useCreateVacanciesStepOneViewModel({
  getOneVagaUseCase,
  id,
  competenciasListUseCase,
  funcoesListUseCase,
  habilidadesListUseCase,
  setoresListUseCase,
}: useCreateVacanciesStepOneViewModelProps) {
  const { navigate, setOptions } = useNavigation()
  const { formData, updateFormData } = useInsertVagaFormStore()

  const [searchModalSetores, setSearchModalSetores] = useState("")
  const [searchModalFuncao, setSearchModalFuncao] = useState("")
  const [searchModalCompetencia, setSearchModalCompetencia] = useState("")
  const [searchModalHabilidades, setSearchModalHabilidades] = useState("")

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CriarVagaStepOneSchemaType>({
    resolver: zodResolver(CriarVagaStepOneSchema),
    defaultValues: {
      company: formData.company,
      competence: formData.competence,
      role: formData.role,
      sector: formData.sector,
      skills: formData.skills,
    },
  })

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

  const {
    data: vaga,
    isFetching,
    error,
  } = useQuery<getVaga>({
    queryKey: [queryKeys.seeVacanciesDetails, id],
    queryFn: async () => {
      return await getOneVagaUseCase.exec(id)
    },
    enabled: !!id, // <- Só executa se houver um ID
  })
  useEffect(() => {
    if (!id) return
    setOptions({ title: "Editar Vaga" })
  }, [id])

  useEffect(() => {
    if (vaga) {
      updateFormData({
        id: id,
        company: vaga.nomeEmpresa,
        role: vaga.funcao,
        competence: vaga.competenciaList,
        experience: vaga.experienciaMin,
        remuneration: vaga.faixaSalarialId,
        sector: vaga.setorMercado,
        skills: vaga.habilidadeList,
        endTime: vaga.horarioFinal,
        startTime: vaga.horarioInicio,
        enderecoCompleto: vaga.enderecoCompleto,
        enderecoId: vaga.enderecoId,
        placeId: vaga.enderecoId.toString(),
      })

      reset({
        company: vaga.nomeEmpresa,
        role: vaga.funcao,
        sector: vaga.setorMercado,
        competence: vaga.competenciaList,
        skills: vaga.habilidadeList,
      })
    } else {
      reset({
        company: "",
        role: "",
        sector: "",
        competence: [],
        skills: [],
      })
    }
  }, [vaga])

  const searchFuncaoList = useMemo(() => {
    const alreadyInList = funcoes.some((item) => item.value === vaga?.funcao)
    return vaga && !alreadyInList ? [...funcoes, { label: vaga?.funcao, value: vaga?.funcao }] : funcoes
  }, [vaga, funcoes])

  const searchSetoresList = useMemo(() => {
    const alreadyInList = setores.some((item) => item.value === vaga?.setorMercado)
    return vaga && !alreadyInList ? [...setores, { label: vaga.setorMercado, value: vaga.setorMercado }] : setores
  }, [vaga, setores])

  useEffect(() => {
    return () => {
      updateFormData({ company: "", competence: [], skills: [], role: "", sector: "" })
    }
  }, [])

  function onSubmit(data: CriarVagaStepOneSchemaType) {
    updateFormData({
      company: data.company,
      competence: data.competence,
      role: data.role,
      sector: data.sector,
      skills: data.skills,
    })
    navigate("CreateVacanciesStepTwo")
  }

  const [inputSkills, setInputSkills] = useState("")

  const listSkills = watch("skills")

  const [inputCompetence, setInputCompetence] = useState("")

  const listCompetence = watch("competence")

  function handleAddSkill() {
    if (!inputSkills.trim() || listSkills.length >= 20) return
    setValue("skills", [...listSkills, inputSkills])
    setInputSkills("")
  }

  function handleAddCompetence() {
    if (!inputCompetence.trim() || listCompetence.length >= 20) return
    setValue("competence", [...listCompetence, inputCompetence])
    setInputCompetence("")
  }

  function handleRemoveSkill(index: number) {
    const list = listSkills.filter((skill, skillIndex) => skillIndex !== index)
    setValue("skills", list)
  }

  function handleRemoveCompetence(index: number) {
    const list = listCompetence.filter((competence, competenceIndex) => competenceIndex !== index)
    setValue("competence", list)
  }

  return {
    form: { handleSubmit: handleSubmit(onSubmit), errors, control, setValue },
    skills: { inputSkills, setInputSkills, listSkills },
    competence: { inputCompetence, setInputCompetence, listCompetence },
    habilidadesModal: { list: habilidades ?? [], searchModalHabilidades, onChangeInputSearchModalHabilidades },
    competenciasModal: { list: competencias ?? [], searchModalCompetencia, onChangeInputSearchModalCompetencia },
    funcoes: { list: searchFuncaoList ?? [], searchModalFuncao, onChangeInputSearchModalFuncao },
    setores: { list: searchSetoresList ?? [], searchModalSetores, onChangeInputSearchModalSetores },
    handleAddCompetence,
    handleAddSkill,
    handleRemoveSkill,
    handleRemoveCompetence,
  }
}

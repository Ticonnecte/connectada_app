import { useNavigation } from "@react-navigation/native"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useState } from "react"
import { CvExperienceSchema, MyCvSchema } from "../schema"
import { CvExperienceSchemaType, MyCvSchemaType } from "../types"
import { useExperienceStore } from "@/store/forms/createCvExperienceStore"

export function useMyCvExperienceViewModel() {
	const { navigate } = useNavigation()
	const { goBack } = useNavigation()
	const { addLocalExperience } = useExperienceStore()
	const {
		control,
		handleSubmit,
		watch,
		setValue,
		formState: { errors },
	} = useForm<CvExperienceSchemaType>({
		resolver: zodResolver(CvExperienceSchema),
		defaultValues: { atividades: "", funcao: "", nomeEmpresa: "", periodoFinal: "", periodoInicio: "" },
	})

	function onSubmit(data: CvExperienceSchemaType) {
		console.log(data)
		addLocalExperience(data)
		goBack()
	}

	return {
		form: { handleSubmit: handleSubmit(onSubmit), errors, control },
	}
}

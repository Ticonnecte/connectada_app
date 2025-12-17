import React from "react"
import { MyCvExperienceView } from "./view"
import { useMyCvExperienceViewModel } from "./viewmodel"
import { useRoute } from "@react-navigation/native"
import { CvExperienceSchemaType } from "../types"

export default function MyCvExperienceScreen() {
  const methods = useMyCvExperienceViewModel()
  return <MyCvExperienceView {...methods} />
}

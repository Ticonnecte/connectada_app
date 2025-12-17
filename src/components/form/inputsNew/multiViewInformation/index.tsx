import React from "react"
import { Container, Label } from "../styles"
import { Tag } from "../../tag"
import { TagConteinar } from "./styles"
import { ExperienciaList } from "@/service/cv/getOneCvUseCase"

interface MultiViewInformationProps {
  label: string
  list?: string[] // | ExperienciaList[]
}

export function MultiViewInformation({ label, list = [] }: MultiViewInformationProps) {
  return (
    <Container>
      <Label>{label}</Label>
      <TagConteinar>
        {list.map((text, index) => (
          <Tag key={text + index} text={text} />
        ))}
      </TagConteinar>
    </Container>
  )
}

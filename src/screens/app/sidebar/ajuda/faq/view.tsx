import FullScreen from "@/components/fullscreen"
import { useFaqViewModel } from "./viewmodel"
import React from "react"
import { DefaultCardNoIcon } from "@/screens/app/secretarias/components/defaultCardNoIcon"
import { Container, Title } from "./styles"

export function FaqView(props: ReturnType<typeof useFaqViewModel>) {
  const {} = props
  return (
    <FullScreen>
      <Container>
        <Title>A espera das informações a serem mostradas aqui...</Title>
      </Container>
    </FullScreen>
  )
}

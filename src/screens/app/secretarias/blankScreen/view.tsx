import FullScreen from "@/components/fullscreen"
import * as LucideIcons from "lucide-react-native"

import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { Container } from "./styles"
import { useBlankViewModel } from "./viewmodel"
import React from "react"

import { SecretariaCardIcon } from "@/components/home/secretariaCardIcon"
import { SecretariatsButton } from "../allSecretarias/components/secretariatsButton"
import { SecretariatsSection, Title, SecretariatsRow } from "../allSecretarias/styles"
import { useNavigation } from "@react-navigation/native"
import { RootStackParamList } from "@/types/navigation"

export function BlankView(props: ReturnType<typeof useBlankViewModel>) {
  const { secretaria, sentToPage, id } = props

  return (
    <FullScreen type="ScrowView">
      <Container>
        {secretaria?.secretariaMenuList.map((s) => (
          <SecretariaCardIcon
            key={s.ordemIdx}
            icon={s.iconeNome as keyof typeof LucideIcons}
            onPress={() => {
              sentToPage(s)
            }}
            title={s.titulo}
          />
        ))}
      </Container>
    </FullScreen>
  )
}

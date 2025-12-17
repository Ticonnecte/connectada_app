import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { FileUser, BookOpenCheck } from "lucide-react-native"
import { Container, Title } from "./styles"
// import { useSeeVacanciesViewModel } from "./viewmodel"
import { useSeeVacanciesDetailsViewModel } from "./viewmodel"
import React from "react"
import { ActivityIndicator, FlatList, Text } from "react-native"
import { Tag } from "@/components/form/tag"
import InputCheckBox from "@/components/form/inputsNew/checkbox"
import { InputText } from "@/components/form/inputsNew/inputText"
import { ErrorContainer, Label } from "@/components/form/inputsNew/styles"
import { timeApplyMask } from "@/utils/format/masks"
import { Controller } from "react-hook-form"
import { SelectInputRow, InputLimiter } from "../../myCV/styles"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import { ContentFooter } from "@/screens/Auth/Login/styles"
import { ButtonForm } from "@/components/form/buttons/Button"
import { LoadingContainer, ErrorMessage } from "@/screens/app/news/NewsDetails/styles"
import ViewInformation from "@/components/form/inputsNew/viewInformation"
import { MultiViewInformation } from "@/components/form/inputsNew/multiViewInformation"

export function SeeVacanciesDetailsView(props: ReturnType<typeof useSeeVacanciesDetailsViewModel>) {
  const { handleSubmit, error, isFetching, vaga } = props

  if (isFetching) {
    return (
      <LoadingContainer>
        <ActivityIndicator size="large" color="#4CAF50" />
      </LoadingContainer>
    )
  }

  if (error) {
    return (
      <ErrorContainer>
        <ErrorMessage>{error.message}</ErrorMessage>
      </ErrorContainer>
    )
  }
  return (
    <FullScreen>
      <ContentBodyForm>
        <Container>
          <ViewInformation label="Empresa" value={vaga?.nomeEmpresa} />

          <ViewInformation label="Setor" value={vaga?.setorMercado} />

          <ViewInformation label="Função" value={vaga?.funcao} />

          <MultiViewInformation label="Habilidades" list={vaga?.habilidadeList} />

          <MultiViewInformation label="Competências" list={vaga?.competenciaList} />

          <ViewInformation
            label="Experiência"
            value={
              vaga?.experienciaMin
                ? `${vaga.experienciaMin} ano(s)`
                : `Não é necessário ter experiência prévia na área.`
            }
          />

          <ViewInformation label="Local" value={vaga?.enderecoCompleto} />

          <ViewInformation label="Horário" value={`${vaga?.horarioInicio} A ${vaga?.horarioFinal}`} />

          <ViewInformation
            label="Faixa Salarial"
            value={`R$ ${vaga?.faixaSalarialValorMin} - R$ ${vaga?.faixaSalarialValorMax}`}
          />
        </Container>
      </ContentBodyForm>
      <ContentFooterForm>
        <ButtonForm
          title="Candidatar"
          onPress={() => {
            //TODO FAZER O MEET DO CANDIDATO
          }}
        />
      </ContentFooterForm>
    </FullScreen>
  )
}

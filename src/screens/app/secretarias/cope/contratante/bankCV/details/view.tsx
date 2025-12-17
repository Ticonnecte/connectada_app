import FullScreen from "@/components/fullscreen"
import { Container, Title, TitleBlack, TitleContainer } from "./styles"
import { useBankCvDetailsViewModel } from "./viewmodel"
import React from "react"
import { Tag } from "@/components/form/tag"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import { ButtonForm } from "@/components/form/buttons/Button"
import ViewInformation from "@/components/form/inputsNew/viewInformation"
import { MultiViewInformation } from "@/components/form/inputsNew/multiViewInformation"

export function BankCvDetailsView(props: ReturnType<typeof useBankCvDetailsViewModel>) {
  const { error, isFetching, cv } = props

  return (
    <FullScreen isLoadingPage={isFetching}>
      <ContentBodyForm>
        <Container>
          <TitleContainer>
            <TitleBlack>{cv?.cidadaoNome}</TitleBlack>
          </TitleContainer>

          <ViewInformation label="Setor Desejado:" value={cv?.setorMercado} />

          <ViewInformation label="Função:" value={cv?.funcao} />

          <MultiViewInformation label="Habilidades" list={cv?.habilidadeList} />

          <MultiViewInformation label="Competências" list={cv?.competenciaList} />
          {cv?.experienciaList.length! > 0 ? (
            <MultiViewInformation
              label="Experiências"
              list={cv?.experienciaList?.map((exp) => `${exp.nomeEmpresa} - ${exp.funcao}`)}
            />
          ) : (
            <ViewInformation label="Experiência" value="Não tem experiências." />
          )}
        </Container>
      </ContentBodyForm>
      <ContentFooterForm>
        <ButtonForm onPress={() => {}} title="Contatar" />
      </ContentFooterForm>
    </FullScreen>
  )
}

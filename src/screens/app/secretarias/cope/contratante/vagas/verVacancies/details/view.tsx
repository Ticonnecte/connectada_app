import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { FileUser, BookOpenCheck } from "lucide-react-native"
import { Container } from "./styles"
import { useMyVacanciesDetailsViewModel } from "./viewmodel"
import React, { useState } from "react"
import { InputText } from "@/components/form/inputsNew/inputText"
import { SelectInputRow, InputLimiter, Label } from "../../insertVagas/styles"
import InputCheckBox from "@/components/form/inputsNew/checkbox"
import { Tag } from "@/components/form/tag"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import { ButtonForm } from "@/components/form/buttons/Button"
import ViewInformation from "@/components/form/inputsNew/viewInformation"
import { MultiViewInformation } from "@/components/form/inputsNew/multiViewInformation"

export function MyVacanciesDetailsView(props: ReturnType<typeof useMyVacanciesDetailsViewModel>) {
  const { error, isFetching, vaga, handleSendToEditVacancie } = props

  const [state, setstate] = useState(false)
  return (
    <FullScreen isLoadingPage={isFetching}>
      <ContentBodyForm>
        <Container>
          <InputCheckBox
            label="Vaga preenchida?"
            onChange={(oldvalue) => {
              setstate(!oldvalue)
            }}
            value={state}
            isSelected={state}
          />

          <ViewInformation label="Empresa" value={vaga?.nomeEmpresa} />

          <ViewInformation label="Setor" value={vaga?.setorMercado} />

          <ViewInformation label="Função" value={vaga?.funcao} />

          <MultiViewInformation label="Habilidades" list={vaga?.habilidadeList} />

          <MultiViewInformation label="Competências" list={vaga?.competenciaList} />

          <ViewInformation
            label="Experiência"
            value={
              vaga?.experienciaMin
                ? `${vaga?.experienciaMin} ano(s)`
                : `Não há necessidade de experiência prévia na área.`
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
        <ButtonForm title="Editar" onPress={handleSendToEditVacancie} />
      </ContentFooterForm>
    </FullScreen>
  )
}

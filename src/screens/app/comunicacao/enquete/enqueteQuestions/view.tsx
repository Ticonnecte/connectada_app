import FullScreen from "@/components/fullscreen"
import React from "react"
import { useEnquetesQuestionsViewModel } from "./viewmodel"
import { Container, FooterContainer, TitleBlack } from "./styles"
import { EnqueteForm } from "../components/enqueteForm"
import { ButtonForm } from "@/components/form/buttons/Button"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"

export function EnquetesQuestionsView(props: ReturnType<typeof useEnquetesQuestionsViewModel>) {
  const { enquete, loading, isSubmiting, selecionados, handleSubmit, setSelecionados } = props
  return (
    <FullScreen type="Form" isLoadingPage={loading}>
      <ContentBodyForm gap style={{ gap: 30 }}>
        {enquete ? (
          <EnqueteForm
            title={enquete.pergunta}
            options={enquete.enqueteOpcaoList}
            isMultiVal={enquete.isMultiVal}
            selecionados={selecionados}
            setSelecionados={setSelecionados}
          />
        ) : (
          <TitleBlack>Enquete não encontrada</TitleBlack>
        )}
      </ContentBodyForm>
      <ContentFooterForm>
        <ButtonForm
          title="Enviar"
          variant="primary"
          onPress={handleSubmit}
          isLoading={isSubmiting}
        />
      </ContentFooterForm>
    </FullScreen>
  )
}

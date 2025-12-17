import {
  ChartBarStacked,
  BookOpenText,
  MessagesSquare,
  TrafficCone,
  HeartPulse,
  MapPin,
  Plus,
} from "lucide-react-native"
import { DigitalDepartments as DD } from "./styles"
import React from "react"
import { HomeComponentsStyles as BS } from "../styles"
import { useNavigation } from "@react-navigation/native"

export function HomeDigitalDepartments() {
  const { navigate } = useNavigation()

  function handleSendToSeeAllSecretariats() {
    navigate("SeeAllSecretariats")
  }
  function handleSendToHealthPage() {
    navigate("Health")
  }
  function handleSendToUrbanizationPage() {
    navigate("Urbanization")
  }
  function handleSendToEducationPage() {
    navigate("Education")
  }
  function handleSendToSocialServicesPage() {
    navigate("SocialServices")
  }
  function handleSendToCopePage() {
    navigate("COPE")
  }

  return (
    <DD.Container>
      <BS.TitleContainer>
        <ChartBarStacked size={26} color="#242325" />
        <BS.Title>Secretarias digitais</BS.Title>
      </BS.TitleContainer>

      <DD.DepartmentsContainer>
        <DD.DepartmentsButton onPress={handleSendToEducationPage}>
          <DD.DepartmentsIMG>
            <BookOpenText size={60} color="#0D4B8C" />
          </DD.DepartmentsIMG>
          <DD.DepartmentsText>Educação</DD.DepartmentsText>
        </DD.DepartmentsButton>

        <DD.DepartmentsButton onPress={handleSendToSocialServicesPage}>
          <DD.DepartmentsIMG>
            <MessagesSquare size={60} color="#0D4B8C" />
          </DD.DepartmentsIMG>
          <DD.DepartmentsText>Serviço Social</DD.DepartmentsText>
        </DD.DepartmentsButton>

        <DD.DepartmentsButton onPress={handleSendToUrbanizationPage}>
          <DD.DepartmentsIMG>
            <TrafficCone size={60} color="#0D4B8C" />
          </DD.DepartmentsIMG>
          <DD.DepartmentsText>Urbanização</DD.DepartmentsText>
        </DD.DepartmentsButton>

        <DD.DepartmentsButton onPress={handleSendToHealthPage}>
          <DD.DepartmentsIMG>
            <HeartPulse size={60} color="#0D4B8C" />
          </DD.DepartmentsIMG>
          <DD.DepartmentsText>Saúde</DD.DepartmentsText>
        </DD.DepartmentsButton>

        <DD.DepartmentsButton onPress={handleSendToCopePage}>
          <DD.DepartmentsIMG>
            <MapPin size={60} color="#0D4B8C" />
          </DD.DepartmentsIMG>
          <DD.DepartmentsText>COPE</DD.DepartmentsText>
        </DD.DepartmentsButton>

        <DD.DepartmentsButton onPress={handleSendToSeeAllSecretariats}>
          <DD.DepartmentsIMG>
            <Plus size={60} color="#0D4B8C" />
          </DD.DepartmentsIMG>
          <DD.DepartmentsText>Ver todas</DD.DepartmentsText>
        </DD.DepartmentsButton>
      </DD.DepartmentsContainer>
    </DD.Container>
  )
}

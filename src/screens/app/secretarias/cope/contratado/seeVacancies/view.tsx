import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { FileUser, BookOpenCheck } from "lucide-react-native"
import { Container, Title } from "./styles"
// import { useSeeVacanciesViewModel } from "./viewmodel"
import { useSeeVacanciesViewModel } from "./viewmodel"
import React from "react"
import { VacanciesCard } from "./components/vacanciesCard"
import { ActivityIndicator, FlatList, Text } from "react-native"
import SearchBar from "@/components/searchBar"

// export function SeeVacanciesView(props: ReturnType<typeof useSeeVacanciesViewModel>) {
//   return (
// <FullScreen>
//   <SearchBarNews />
//   <Container>
//     <Title>Vagas</Title>
//     <VacanciesCard company="Conecta:" job="Programador" experience="2 anos" remuneration="1500" />
//   </Container>
// </FullScreen>
//   )
// }

interface VacanciesViewProps {
  viewModel: ReturnType<typeof useSeeVacanciesViewModel>
}

export function SeeVacanciesView({ viewModel }: VacanciesViewProps) {
  const {
    VacanciesList: vagas,
    isFetching: isLoading,
    error,
    handleSendToVacanciesDetails,
    searchInput,
    setSearchInput,
  } = viewModel

  return (
    <FullScreen isLoadingPage={isLoading}>
      <Container>
        <SearchBar onChangeSearchText={setSearchInput} searchText={searchInput} />
        <Title>Vagas</Title>
        <FlatList
          contentContainerStyle={{ marginBottom: 20, paddingBottom: 200 }}
          data={vagas}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <VacanciesCard
              onPress={() => {
                handleSendToVacanciesDetails(item.id)
              }}
              company={item.nomeEmpresa}
              job={item.funcao}
              experience={item.experienciaMin.toString()}
              remuneration={item.faixaSalarialValorMax}
            />
          )}
        />
      </Container>
    </FullScreen>
  )
}

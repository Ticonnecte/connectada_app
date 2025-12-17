import FullScreen from "@/components/fullscreen"
import { FileUser, BookOpenCheck } from "lucide-react-native"
import { Container, Title } from "./styles"
import { useMyVacanciesViewModel } from "./viewmodel"
import React from "react"
import { MyVacanciesCard } from "./components/myVacanciesCard"
import SearchBar from "@/components/searchBar"
import { FlatList } from "react-native"

export function MyVacanciesView(props: ReturnType<typeof useMyVacanciesViewModel>) {
  const { handleSendToVacanciesDetails, setSearchInput, searchInput, minhasVagas } = props

  return (
    <FullScreen>
      <SearchBar onChangeSearchText={setSearchInput} searchText={searchInput} />
      <Container>
        <FlatList
          contentContainerStyle={{ marginBottom: 20, paddingBottom: 100, gap: 20 }}
          data={minhasVagas}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <MyVacanciesCard
              company={item.nomeEmpresa}
              experience={
                item.experienciaMin !== 0
                  ? `${item.experienciaMin.toString()} ano(s)`
                  : `Não há necessidade de experiência prévia`
              }
              job={item.funcao}
              remuneration={` R$ ${item.faixaSalarialValorMin} - R$ ${item.faixaSalarialValorMax}`}
              onPress={() => {
                handleSendToVacanciesDetails(item.id)
              }}
            />
          )}
        />
      </Container>
    </FullScreen>
  )
}

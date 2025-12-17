import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { FileUser, BookOpenCheck } from "lucide-react-native"
import { Container, Title } from "./styles"
import { useBankCVViewModel } from "./viewmodel"
import React from "react"
import { BankCVCard } from "./components/bankCVCard"
import SearchBar from "@/components/searchBar"
import { FlatList, RefreshControl } from "react-native-gesture-handler"

export function BankCVView(props: ReturnType<typeof useBankCVViewModel>) {
  const { handleSendToCvDetails, setSearchInput, searchInput, cvState, search } = props

  return (
    <FullScreen>
      <SearchBar onChangeSearchText={setSearchInput} searchText={searchInput} />
      <Container>
        {/* {cvs.map((item) => (
          <BankCVCard
            key={item.id}
            person={item.person}
            job={item.job}
            experience={item.experience}
            onPress={() => {
              handleSendToCvDetails(item.id)
            }}
          />
        ))} */}

        <FlatList
          data={cvState.list}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <BankCVCard
              key={item.id}
              person={item.nome}
              experience={item.experiencia == `0 anos 0 meses` ? `Não tem experiência.` : item.experiencia}
              job={item.funcao}
              onPress={() => {
                handleSendToCvDetails(item.id)
              }}
            />
          )}
          contentContainerStyle={{ paddingBottom: 20, gap: 20 }}
          refreshControl={<RefreshControl refreshing={cvState.isPending} onRefresh={cvState.handleRefresh} />}
          onEndReached={cvState.handleEndReached}
          onEndReachedThreshold={0.5}
        />
      </Container>
    </FullScreen>
  )
}

import FullScreen from "@/components/fullscreen"
import { CormecioLojaHomeViewModel } from "./viewmode"
import { ComercioHome as SH } from "./styles"
import React from "react"
import { CardComercio } from "./CardComercio"
import SearchBar from "@/components/searchBar"
import { FlatList } from "react-native"

export function CormecioLojasHomeView(props: ReturnType<typeof CormecioLojaHomeViewModel>) {
  const { commerceState, SendComercioPage, inputSearch } = props

  return (
    <FullScreen isLoadingPage={commerceState.isPending}>
      <SH.Container>
        <SearchBar searchText={inputSearch.value} onChangeSearchText={inputSearch.set} />
        <SH.ListagemText>Listagem {inputSearch.value}</SH.ListagemText>
        <FlatList
          data={commerceState.list ?? []}
          contentContainerStyle={{ gap: 12 }} // opcional: padding nas laterais
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CardComercio
              onPress={() => SendComercioPage(item.id)}
              title={item.nome}
              imageUrl={item.fotoCapa}
            />
          )}
        />
        {/*   <SH.ContainerComercioTipos>
           {comercios.map((comercio) => {
            return (
              <CardComercio
                key={comercio.id}
                categories={comercio.categorias.map((c) => c.nome)}
                onPress={() => {
                  SendComercioPage(comercio.id)
                }}
                title={comercio.nome}
                imageUrl={comercio.fotoCapa}
              />
            )
          })} 
        </SH.ContainerComercioTipos>*/}
      </SH.Container>
    </FullScreen>
  )
}

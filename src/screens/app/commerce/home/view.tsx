import FullScreen from "@/components/fullscreen"
import { CormecioHomeViewModel } from "./viewmode"
import { ComercioHomeItem } from "./components/comercioHomeItem"
import { ComercioHome as SH } from "./styles"
import { FlatList } from "react-native"

export function CormecioHomeView(props: ReturnType<typeof CormecioHomeViewModel>) {
  const { comercioTipos, isLoading, SendComercioPageType } = props
  return (
    <FullScreen isLoadingPage={isLoading}>
      <SH.Container>
        <FlatList
          data={comercioTipos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ComercioHomeItem
              iconName={item.iconeNome}
              text={item.nome}
              onPress={() => SendComercioPageType(item.id, item.nome)}
            />
          )}
          contentContainerStyle={{ gap: 12 }} // opcional: padding nas laterais
        />
      </SH.Container>
    </FullScreen>
  )
}

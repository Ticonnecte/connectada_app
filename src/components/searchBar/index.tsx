import { useDebounced } from "@/hooks/useDebounced"
import { SearchNewsStyles as SN } from "./styles"
import { Search, SlidersHorizontal } from "lucide-react-native"
import { useState } from "react"
import { ActivityIndicator } from "react-native"
import { useTheme } from "styled-components/native"

type SearchBarProps = {
  searchText: string
  onChangeSearchText: (text: string) => void
  onPressFilter?: () => void
}

export default function SearchBar({ searchText, onChangeSearchText, onPressFilter }: SearchBarProps) {
  const { COLORS } = useTheme()
  const [search, setSearch] = useState(searchText)

  const { isPending } = useDebounced({ value: search, callback: handleSearchInputEvent, delay: 800 })

  function handleSearchInputEvent(text: string) {
    onChangeSearchText(text)
  }

  return (
    <SN.Container>
      <SN.InputSearchContainer>
        <SN.SearchInput placeholder="Buscar" value={search} onChangeText={setSearch} />
        {isPending ? <ActivityIndicator color={COLORS.PRIMARY_DARK} size={20} /> : <Search size={20} color="#666" />}
      </SN.InputSearchContainer>

      {onPressFilter && (
        <SN.FilterButton onPress={onPressFilter}>
          <SlidersHorizontal size={24} color="green" />
        </SN.FilterButton>
      )}
    </SN.Container>
  )
}

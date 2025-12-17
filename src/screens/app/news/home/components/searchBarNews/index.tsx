import React from "react"
import { SearchNewsStyles as SN } from "./styles"
import { Search, SlidersHorizontal } from "lucide-react-native"

export default function SearchBarNews() {
  return (
    <SN.Container>
      <SN.InputSearchContainer>
        <SN.SearchInput placeholder="Buscar" />
        <Search size={20} color="#666" />
      </SN.InputSearchContainer>

      <SN.FilterButton>
        <SlidersHorizontal size={24} color="green" />
      </SN.FilterButton>
    </SN.Container>
  )
}

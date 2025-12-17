import { RFValue } from "react-native-responsive-fontsize"
import styled from "styled-components/native"

const Container = styled.View`
  width: 100%;
  flex-direction: row;
  align-items: center;
  gap: 12px;
`

const InputSearchContainer = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: #fff;
  border-radius: 18px;
  border: 2px solid ${({ theme }) => theme.COLORS.INPUT_BODY_BORDER_EMPYT}; /* Borda mais escura */
  padding: 8px;

  flex: 1; /* Faz ocupar o espaço disponível */
`

const SearchInput = styled.TextInput`
  flex: 1;
  font-size: ${RFValue(16)}px;
  padding: 0 8px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`

const FilterButton = styled.TouchableOpacity``

export const SearchNewsStyles = { Container, InputSearchContainer, SearchInput, FilterButton }

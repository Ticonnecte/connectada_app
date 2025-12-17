import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.TouchableOpacity`
  flex-direction: column;
  padding: 12px;
  background-color: ${({ theme }) => theme.COLORS.WHITE};
  border-radius: 12px;
`

const RowHeader = styled.View`
  flex-direction: row;
  /* justify-content: space-between; */
  gap: 12px;
`
const RowFooter = styled.View`
  flex-direction: row;
  justify-content: space-between;
`

const Image = styled.Image`
  flex-direction: column;
  width: 100px;
  aspect-ratio: 12 / 10;
  border-radius: 12px;
  gap: 2px;
`

const TextContent = styled.View`
  flex-direction: column;
  flex: 1;
  gap: 2px;
`

const Title = styled.Text`
  font-size: ${RFValue(16)}px;
  flex-shrink: 1;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

const Category = styled.Text`
  font-size: ${RFValue(12)}px;
  flex-shrink: 1;

  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

const ZapIcon = styled.View`
  border: 2px solid ${({ theme }) => theme.COLORS.PRIMARY_DARK};
  border-radius: 12px;
  padding: 2px;
`

const VerPerfilText = styled.Text`
  font-size: ${RFValue(14)}px;
  padding: 12px 8px 0;
  color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export const comercioHomeItemStyles = {
  Container,
  RowHeader,
  RowFooter,
  Image,
  Title,
  TextContent,
  Category,
  VerPerfilText,
  ZapIcon,
}

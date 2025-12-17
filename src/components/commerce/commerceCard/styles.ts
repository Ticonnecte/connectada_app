import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.View`
  margin-bottom: 10px;
  padding: 10px 20px;
  background-color: #eaeaea;
  border-radius: 10px;
  flex-direction: column;
  gap: 4px;
`

const TopInfo = styled.View`
  gap: 10px;
  flex-direction: row;
  justify-content: center;
  align-items: flex-start;
`

const IMG = styled.Image`
  width: 120px;
  height: 100px;
  border-radius: 10px;
`

const TextColumn = styled.View`
  flex-direction: column;
`

const Title = styled.Text`
  font-size: ${RFValue(14)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`

const Desc = styled.Text`
  font-size: ${RFValue(12)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`

const BottomInfo = styled.View`
  flex-direction: row;
  justify-content: space-between;
`

const ProfileButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
  justify-content: flex-end;
`

const ProfileText = styled.Text`
  font-size: ${RFValue(12)}px;
  color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`

const WhatsappIcon = styled.Image`
  width: 30px;
  height: 30px;
`

const WhatsappButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
  justify-content: center;
  align-items: center;
  height: 40px;
  width: 40px;
  border-radius: 15px;
  border: 1.5px solid ${({ theme }) => theme.COLORS.PRIMARY_DARK};
`

export const CommerceCardStyles = {
  Container,
  TopInfo,
  IMG,
  TextColumn,
  Title,
  Desc,
  BottomInfo,
  ProfileButton,
  ProfileText,
  WhatsappIcon,
  WhatsappButton,
}

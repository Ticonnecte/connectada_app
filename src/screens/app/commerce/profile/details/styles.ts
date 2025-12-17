import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.View`
  flex: 1;
  padding-bottom: 60px;
`

export const TabTriggerTitle = styled.Text`
  font-size: ${RFValue(12)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  color: ${({ theme }) => theme.COLORS.BLACK};
  text-align: center;

`

const Header = styled.View`
  flex-direction: row;
  margin-bottom: 12px;
  align-items: center;
  gap: 12px;
`

const Image = styled.Image`
  width: 100px;
  height: 100px;
  border-radius: 12px;
  background-color: #f0f0f0;
`

const Info = styled.View`
  flex: 1;
`

const Title = styled.Text`
  font-size: ${RFValue(16)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  color: ${({ theme }) => theme.COLORS.BLACK};
`

const Address = styled.Text`
  font-size: ${RFValue(12)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  margin-top: 4px;
`

const Schedule = styled.Text`
  font-size: ${RFValue(12)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  margin-top: 4px;
`

const SectionTitle = styled.Text`
  font-size: ${RFValue(14)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  color: ${({ theme }) => theme.COLORS.BLACK};
  margin-top: 20px;
`

const Description = styled.Text`
  font-size: ${RFValue(12)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_REGULAR};
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  margin-top: 8px;
`

const ActionsRow = styled.View`
  
  align-items: stretch;
  gap: 6px;
  margin-top: 16px;
`

const WhatsAppButton = styled.TouchableOpacity`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  min-height: 50px;
  gap: 8px;
  background-color:rgb(180, 232, 192);
  border-radius: 8px;
`

const WhatsAppText = styled.Text`
  font-size: ${RFValue(12)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  color: #155724;
`

const ShareButton = styled.TouchableOpacity`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  min-height: 50px;
  gap: 8px;
  background-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
  padding: 8px 12px;
  border-radius: 8px;
`

const ShareText = styled.Text`
  font-size: ${RFValue(12)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  color: ${({ theme }) => theme.COLORS.TEXT};
`

const AdminActions = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-top: 16px;
  gap: 8px;
`

const AdminButton = styled.TouchableOpacity<{ danger?: boolean }>`
  flex: 1;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 8px;
  border-radius: 8px;
  background-color: ${({ danger, theme }) =>
    danger ? '#E53935' : theme.COLORS.PRIMARY_DARK};
  box-shadow: 0px 2px 4px rgba(0,0,0,0.08);
  elevation: 2;
`

const AdminText = styled.Text<{ danger?: boolean }>`
  font-size: ${RFValue(10)}px;
  flex: 1;
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
  color: #FFF;
`

const MapContent = styled.View`
  width: 100%;
  margin: 20px auto ;
  border: 2px solid ${({ theme }) => theme.COLORS.PRIMARY_MAIN};
  border-radius: 12px;
  /* aspect-ratio: 1; */

  shadow-color: #000;
  shadow-opacity: 0.1;
  shadow-radius: 6px;
  elevation: 4;
`

export const businessDetailStyles = {
  Container,
  Header,
  Image,
  Info,
  Title,
  Address,
  Schedule,
  SectionTitle,
  Description,
  ActionsRow,
  WhatsAppButton,
  WhatsAppText,
  ShareButton,
  ShareText,
  AdminActions,
  AdminButton,
  AdminText,
  MapContent,
}

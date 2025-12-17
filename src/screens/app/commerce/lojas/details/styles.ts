
import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.View`
  background-color: ${({ theme }) => theme.COLORS.WHITE};
  border-radius: 16px;
  padding: 16px;
  shadow-color: #000;
  shadow-opacity: 0.1;
  shadow-radius: 6px;
  elevation: 4;
  margin-bottom: 16px;
`

const Header = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 12px;
`

const Image = styled.Image`
  width: 80px;
  aspect-ratio: 1;
  border-radius: 12px;
`

const Info = styled.View`
  flex: 1;
`

const Title = styled.Text`
  font-size: ${RFValue(14)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  color: ${({ theme }) => theme.COLORS.BLACK};
`

const Address = styled.Text`
  font-size: ${RFValue(11)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  flex-shrink: 1;

  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

const Schedule = styled.Text`
  font-size: ${RFValue(10)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};

  margin-top: 2px;
`

const SectionTitle = styled.Text`
  font-size: ${RFValue(14)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  margin-top: 12px;
  color: ${({ theme }) => theme.COLORS.BLACK};
`

const Description = styled.Text`
  font-size: ${RFValue(12)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  margin-top: 4px;
`

const Footer = styled.View`
  margin-top: 12px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`

const Phone = styled.Text`
  font-size: ${RFValue(14)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
  color: ${({ theme }) => theme.COLORS.BLACK};
`

const WhatsAppButton = styled.TouchableOpacity`
  border-width: 1px;
  border-style: solid;
  border-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};

  padding: 8px 16px;
  border-radius: 20px;
  flex-direction: row;
  align-items: center;
  gap: 6px;
`

const WhatsAppText = styled.Text`
  color: white;
  font-size: ${RFValue(14)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};

  color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
`

const SharedButton = styled.TouchableOpacity`
  background-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
  padding: 8px 16px;
  border-radius: 16px;
  flex-direction: row;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  margin-bottom: 12px;
  shadow-color: #000;
  shadow-opacity: 0.1;
  shadow-radius: 6px;
  elevation: 4;
`
const SharedButtonText = styled.Text`
  color: white;
  font-size: ${RFValue(15)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
`

const MapContent = styled.View`
  width: 90%;
  margin: auto auto 36px;
  border-radius: 12px;
  border-width: 1px;
  border-style: solid;
  border-color: ${({ theme }) => theme.COLORS.PRIMARY_MAIN}; /* ou sua cor */

  /* aspect-ratio: 1; */

  shadow-color: #000;
  shadow-opacity: 0.1;
  shadow-radius: 6px;
  elevation: 4;
`

export const businessCardStyles = {
  Container,
  MapContent,
  Header,
  Image,
  Info,
  Title,
  Address,
  Schedule,
  SectionTitle,
  Description,
  Footer,
  Phone,
  WhatsAppButton,
  WhatsAppText,
  SharedButton,
  SharedButtonText,
}

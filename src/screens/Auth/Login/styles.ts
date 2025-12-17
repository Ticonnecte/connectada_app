import { Pressable } from "react-native"
import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

export const Container = styled.ScrollView`
  flex: 1;
  padding-top: 20px;
`

export const ContentHeader = styled.View`
  width: 100%;
  height: 35%;
  align-items: center;
  margin-bottom: 10px;
`

export const LogoImage = styled.Image`
  width: ${RFValue(60)}px;
  height: ${RFValue(60)}px;
  margin-top: 50px;
`
export const LogoLarge = styled.Image`
  width: ${RFValue(200)}px;
  height: ${RFValue(60)}px;
  margin-top: 10px;
`

export const Title = styled.Text`
  text-align: center;
  font-size: ${RFValue(18)}px;
  margin-top: ${RFValue(10)}px;

  color: ${({ theme }) => theme.COLORS.WHITE};
  font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
`

export const ContentBody = styled.View`
  height: 35%;
  align-items: center;
`

export const ViewButton = styled.View`
  flex-direction: row;
  gap: 15px;
`

export const Description = styled.Text`
  margin-top: ${RFValue(60)}px;
  font-size: ${RFValue(15)}px;
  margin-bottom: ${RFValue(10)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_LIGHT};
`

export const ContentFooter = styled.View`
  justify-content: flex-end;
  height: 30%;
  padding: 20px 0;
`

export const ButtonSignUp = styled.TouchableOpacity`
  align-items: center;
  flex-direction: row;
  justify-content: center;
`

export const ContentForgotPassword = styled.View`
  width: 100%;
  margin-top: 4px;
  padding: 0 10px;

  align-items: flex-end;
  justify-content: center;
`

export const ContentButtonForgotPassword = styled.TouchableOpacity`
  align-items: center;
  justify-content: flex-end;
`

export const ContentTitleForgotPassword = styled.Text`
  align-items: flex-end;
  font-size: ${RFValue(14)}px;
  color: ${({ theme }) => theme.COLORS.WHITE};
  font-family: ${({ theme }) => theme.FONTS.MAIN_EXTRABOLD};
`

export const ContentRegisterNewAccount = styled.View`
  width: 100%;
  margin: 20px 0;
  align-items: center;
  justify-content: center;
`

export const ContentButtonRegisterNewAccount = styled.TouchableOpacity`
  flex: 1;
  align-items: center;
  justify-content: center;
`

export const ContentTitleRegisterNewAccount = styled.Text`
  text-align: center;
  font-size: ${RFValue(14)}px;
  color: ${({ theme }) => theme.COLORS.WHITE};

  font-family: ${({ theme }) => theme.FONTS.MAIN_EXTRABOLD};
`

export const ContentUnderLineRegisterNewAccount = styled.Text`
  text-align: center;
  font-size: ${RFValue(14)}px;
  color: ${({ theme }) => theme.COLORS.WHITE};
  text-decoration: underline;
  font-family: ${({ theme }) => theme.FONTS.MAIN_EXTRABOLD};
`

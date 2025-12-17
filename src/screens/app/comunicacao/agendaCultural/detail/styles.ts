import { RFValue } from 'react-native-responsive-fontsize';
import styled from 'styled-components/native';

export const Container = styled.View`
  flex: 1;
  padding: 16px;
  background-color: ${({ theme }) => theme.COLORS.BACKGROUND};
`;

export const EventImage = styled.Image`
  width: 100%;
  height: 200px;
  border-radius: 12px;
  margin-bottom: 16px;
`;

export const Title = styled.Text`
  font-size: ${RFValue(20)}px;
  color: ${({ theme }) => theme.COLORS.MAIN};
  font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
`;

export const Description = styled.Text`
  font-size: ${RFValue(12)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_REGULAR};

  margin-bottom: 16px;
`;

export const Row = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const RowText = styled.Text`
  font-size: ${RFValue(12)}px;
  margin-left: 8px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_REGULAR};

`;

export const MoreButton = styled.TouchableOpacity`
  background-color: ${({ theme }) => theme.COLORS.MAIN};
  height: 64px;
  border-radius: 8px;
  align-items: center;
  justify-content: center;
  margin-top: 16px;
`;

export const MoreButtonText = styled.Text`
  font-size: ${RFValue(14)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
  color: ${({ theme }) => theme.COLORS.WHITE};
`;

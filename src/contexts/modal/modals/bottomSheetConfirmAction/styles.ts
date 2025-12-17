import { RFValue } from "react-native-responsive-fontsize";
import styled from "styled-components/native";


export const Container = styled.View`
    flex: 1;
    justify-content: center;
    align-items: center;
`;

export const Title = styled.Text`
    font-size: ${RFValue(14)}px;
    font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
    color: ${({ theme }) => theme.COLORS.BLACK};
    margin-bottom: 16px;
`;

export const Content = styled.View`
    flex: 1;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    margin-bottom: 12px;
    gap: 16px;
`;


export const Button = styled.TouchableOpacity<{ type: 'primary' | 'secondary' }>`
    flex: 1;
    height: 100%;
    background-color: ${({ theme, type }) => type === 'primary'
        ? theme.COLORS.PRIMARY_MAIN
        : theme.COLORS.GRAY_DARK
    };
    border-radius: 8px;
    justify-content: center;
    align-items: center;
`;

export const ButtonText = styled.Text<{ type: 'primary' | 'secondary' }>`
    color: ${({ theme, type }) => type === 'primary'
        ? theme.COLORS.WHITE
        : theme.COLORS.TEXT
    };
    font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
    font-size: ${RFValue(12)}px;
`;
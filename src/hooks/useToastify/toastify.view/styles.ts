import styled from "styled-components/native"

import { Dimensions, ViewProps } from "react-native"
import { RFValue } from "react-native-responsive-fontsize"
import { getStatusBarHeight } from "react-native-iphone-x-helper"
import Animated from "react-native-reanimated"
import { RectButton } from "react-native-gesture-handler"
const window = Dimensions.get("window")

interface ItoastifyProps extends ViewProps {
    color: string
}

export const Container = styled(Animated.View)<ItoastifyProps>`
    position: absolute;
    top: 0px;
    width: ${window.width}px;
    min-height: 100px;
    background-color: ${({ color }) => color};

    justify-content: space-between;
    z-index: 100;
`
export const Body = styled(RectButton)`
    position: relative;
    padding: 10px;
    padding-top: ${getStatusBarHeight() + 10}px;
`

export const Content = styled.View`
    flex: 1;
    flex-direction: row;
    justify-content: space-between;
    width: 100%;
    padding: 0 10px;
`

export const LoadingBar = styled(Animated.View)`
    position: absolute;

    /* top: ${getStatusBarHeight()}px; */
    bottom: 0;
    width: ${window.width}px;
    margin-left: auto;
    background-color: black;
    height: 4px;
    opacity: 0.3;
`

export const IconLeft = styled.View`
    /* position: absolute;
   top: ${getStatusBarHeight() + 80 / 2}px;
   left: ${20}px; */
`

export const Close = styled.TouchableOpacity`
    /* position: absolute;
   top: ${getStatusBarHeight() + 80 / 2}px;
   right: ${20}px; */
`

export const Title = styled.Text`
    font-size: ${RFValue(18)}px;
    font-family: ${({ theme }) => theme.FONTS.MAIN_EXTRABOLD};
    color: ${({ theme }) => theme.COLORS.TOASTIFY_TEXT};
`
export const Message = styled.Text`
    padding: 0 10px;
    margin: 0 auto;
    font-size: ${RFValue(14)}px;
    font-family: ${({ theme }) => theme.FONTS.MAIN_EXTRABOLD};
    color: ${({ theme }) => theme.COLORS.TOASTIFY_TEXT};
`

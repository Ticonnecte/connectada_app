import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

export const Container = styled.View`
  margin-top: 40px;
  padding: 0 10px;
  gap: 20px;
`

export const SelectInputRow = styled.View`
  flex-direction: row;
  width: 100%;
  justify-content: space-between;
  align-items: center;
`

export const InputLimiter = styled.View`
  width: 80%;
`

export const AddButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
  height: 50px;
  aspect-ratio: 1;
  border: 1px solid #888790;
  border-radius: 30px;
  justify-content: center;
  align-items: center;
  margin-right: 10px;
`

export const InputContainer = styled.View`
  gap: 10px;
  width: 100%;
`
export const InputListContainer = styled.View`
  gap: 6px;
`

export const SkillsCompentenceConteinar = styled.View`
  width: 100%;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
`

export const CheckContainer = styled.View`
  width: 100%;
  align-items: flex-start;
`

export const Label = styled.Text`
  font-size: ${RFValue(16)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`

// export const SelectInputRow = styled.View`
//   flex-direction: row;
//   width: 100%;
//   justify-content: space-between;
//   align-items: center;
// `

// export const InputLimiter = styled.View`
//   width: 80%;
// `

// export const AddButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
//   width: 10%;
//   border: 1px solid #888790;
//   border-radius: 30px;
//   justify-content: center;
//   align-items: center;
//   margin-right: 16px;
// `

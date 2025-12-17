import { CheckboxContainer, CheckboxSquare, Label } from "./styles";
import React, { useState } from "react";
import {
   TouchableOpacity,
   View,
   Text,
   StyleSheet,
   StyleProp,
   ViewStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons"; // Biblioteca de ícones para o checkbox
import { useTheme } from "styled-components/native";
import theme from "@/styles/theme";

const variants = {
   white: {
      backgroundColor: theme.COLORS.WHITE,
      iconColor: theme.COLORS.COMPLETA,
      textColor: theme.COLORS.WHITE,
   },
   black: {
      backgroundColor: theme.COLORS.COMPLETA,
      iconColor: theme.COLORS.WHITE,
      textColor: theme.COLORS.BLACK,
   },
   // white: buttonWhite,
   // transparent: buttonTransparent,
};

interface CheckboxProps {
   label?: string;
   checked?: boolean;
   onChange?: (newValue: boolean) => void;
   variant?: keyof typeof variants;
   children?: React.ReactNode;
   style?: StyleProp<ViewStyle>;
}
export default function Checkbox({
   label,
   checked = false,
   variant = "black",
   style,
   onChange,
   children,
}: CheckboxProps) {
   // Estado local para controlar o checkbox se `onChange` não for passado
   const { COLORS } = useTheme();
   const [isChecked, setIsChecked] = useState(checked);

   const handlePress = () => {
      // Alterna o estado e chama a função `onChange` se fornecida
      const newValue = !isChecked;
      setIsChecked(newValue);
      if (onChange) onChange(newValue);
   };

   const checkBoxTheme = variants[variant];

   return (
      <CheckboxContainer onPress={handlePress} style={style}>
         <CheckboxSquare
            checked={isChecked}
            color={checkBoxTheme.backgroundColor}
         >
            {isChecked && (
               <Ionicons
                  name="checkmark"
                  size={20}
                  color={checkBoxTheme.iconColor}
               />
            )}
         </CheckboxSquare>
         {label && <Label color={checkBoxTheme.textColor}>{label}</Label>}
         {children && <Label color={checkBoxTheme.textColor}>{children}</Label>}
      </CheckboxContainer>
   );
}

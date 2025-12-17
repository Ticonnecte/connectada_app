import React from "react";
import { useTheme } from "styled-components/native";

import { useNavigation } from "@react-navigation/native";

import { Container } from "./styles";
import { Text } from "react-native";

export const GoBack = () => {
   const { COLORS } = useTheme();
   const navigation = useNavigation();

   return (
      <Container onPress={() => navigation.goBack()}>
         <Text>voltar</Text>
      </Container>
   );
};

import styled from "styled-components/native";

export const CardContainer = styled.View`
  background-color: #f8f8f8;
  border-radius: 16px; /* Aumentei o raio para um visual mais moderno */
  padding: 20px; /* Aumentei o padding para mais espaço interno */
  margin: 12px; /* Mais espaçamento entre os cards */
  top: 8%;
    /* Sombras para iOS */
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;

  /* Sombras para Android */
  elevation: 3;
  width: 100%; /* Card maior */
  align-self: center;
`;

export const CardDate = styled.Text`
  font-size: 16px; /* Aumentei o tamanho da fonte */
  color: #555;
  font-weight: bold; /* Deixa mais destacado */
  margin-bottom: 10px;
`;

export const CardContent = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const CardTitle = styled.Text`
  font-size: 18px; /* Aumentei a fonte do título */
  font-weight: bold;
  flex: 1;
`;

export const CardImage = styled.Image`
  width: 80px; /* Aumentei o tamanho da imagem */
  height: 80px;
  border-radius: 12px;
  margin-left: 12px; /* Para separar melhor do título */
`;

export const CardCategory = styled.Text`
  font-size: 14px; /* Aumentei a fonte da categoria */
  color: white;
  background-color: #4caf50;
  padding: 6px 12px; /* Botão um pouco maior */
  border-radius: 16px;
  align-self: flex-start;
  margin-top: 10px;
`;


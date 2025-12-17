import { Platform } from "react-native";
import { css } from "styled-components/native";

export const shadowTemplateOne = css`
  /* Sombras para Android */
  elevation: 1;

  /* Sombras para iOS */
  ${Platform.OS === "ios" &&
  css`
    shadow-color: #000;
    shadow-offset: 1px 3px;
    shadow-opacity: 0.2;
    shadow-radius: 3px;
  `}
`;

export const shadowTemplateThree = css`
  /* Sombras para Android */
  elevation: 3;

  /* Sombras para iOS */
  ${Platform.OS === "ios" &&
  css`
    shadow-color: #000;
    shadow-offset: 1px 3px;
    shadow-opacity: 0.2;
    shadow-radius: 3px;
  `}
`;

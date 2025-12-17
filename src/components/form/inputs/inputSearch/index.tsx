import { TextInputProps } from "react-native";
import { Container, IconInput, Input } from "./styles";

interface InputSearchProps extends TextInputProps {}

export default function InputSearch({ ...rest }: InputSearchProps) {
   return (
      <Container>
         <IconInput name="search" />
         <Input {...rest} />
      </Container>
   );
}

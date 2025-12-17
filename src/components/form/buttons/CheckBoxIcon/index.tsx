import { Container, Button, Label, Icon } from "./styles";
import Feather from "@expo/vector-icons/Feather";

import { useCallback, useMemo } from "react";
interface ICheckBoxIconProps<T> {
   id: T;
   label: string;
   iconName: keyof typeof Feather.glyphMap;
   size?: number;
   compare: T;
   onChange: (value: T) => void;
}

export default function CheckBoxIcon<T>({
   iconName,
   label,
   size = 84,
   id,
   compare,
   onChange,
}: ICheckBoxIconProps<T>) {
   const handleOnChange = useCallback(() => {
      onChange(id);
   }, [id]);

   const isSelected = useMemo(() => id == compare, [id, compare]);

   return (
      <Container>
         <Button IsSelected={isSelected} onPress={handleOnChange}>
            <Icon IsSelected={isSelected} size={size} name={iconName} />
         </Button>
         <Label>{label}</Label>
      </Container>
   );
}

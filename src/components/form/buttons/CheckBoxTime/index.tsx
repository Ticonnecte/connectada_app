import { Button, Label } from "./styles";

import { useCallback, useMemo } from "react";
interface ICheckBoxIconProps<T> {
   id: T;
   label: string;
   size?: number;
   compare: T;
   onChange: (value: T) => void;
}

export default function CheckBoxTime<T>({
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
      <Button IsSelected={isSelected} onPress={handleOnChange}>
         <Label>{label}</Label>
      </Button>
   );
}

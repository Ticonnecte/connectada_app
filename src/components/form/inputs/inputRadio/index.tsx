import { View } from "react-native";

interface InputRadioProps {
   selected: boolean;
}

export default function InputRadio({ selected }: InputRadioProps) {
   return (
      <View
         style={{
            height: 24,
            width: 24,
            borderRadius: 12,
            borderWidth: 2,
            borderColor: "#000",
            alignItems: "center",
            justifyContent: "center",
         }}
      >
         {selected ? (
            <View
               style={{
                  height: 12,
                  width: 12,
                  borderRadius: 6,
                  backgroundColor: "#000",
               }}
            />
         ) : null}
      </View>
   );
}

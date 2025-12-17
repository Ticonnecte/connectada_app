import { Platform, Linking } from "react-native";

export async function OpenDefultGps(code: string) {
   // ios: `maps:0,0?q=${code}`, // Para dispositivos iOS
   const url = Platform.select({
      ios: `maps:${code}?q=${code}`, // Para dispositivos iOS
      android: `geo:${code}?q=${code}`, // Para dispositivos Android
   }) as string;

   await Linking.openURL(url);
}

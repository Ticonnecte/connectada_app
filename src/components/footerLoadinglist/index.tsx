import { ActivityIndicator, StyleSheet } from "react-native";

export default function FooterLoadinglist({ loading }: { loading: boolean }) {
   if (!loading) return null;
   return (
      <ActivityIndicator
         color={"#fff"}
         size={32}
         style={styles.loadingIndicator}
      />
   );
}
const styles = StyleSheet.create({
   loadingIndicator: {
      marginVertical: 16,
      color: "white",
   },
});

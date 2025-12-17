import ContentLoader, { Rect } from "react-content-loader/native"
import { View, StyleSheet } from "react-native"

export default function SkeletonImageMap() {
  return (
    <View style={styles.container}>
      <ContentLoader
        width="100%"
        height="100%"
        viewBox="0 0 350 350"
        backgroundColor="#5a5858"
        foregroundColor="#7d7d7d"
      >
        <Rect x="0" y="0" rx="12" ry="12" width="100%" height="100%" />
      </ContentLoader>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%", // Ocupa 100% da largura do pai
    height: "100%", // Ocupa 100% da largura do pai

    position: "absolute",
    top: 0,
  },
})

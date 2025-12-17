import { generateStaticMapUrl } from "@/utils/googlemaps"
import { TouchableOpacity } from "react-native"
import SkeletonImageMap from "../skeleton/imageMap"
import { OpenDefultGps } from "@/utils/LinkToGPs"
import { useState, useEffect, useMemo } from "react"
import { ImageGoogleMaps } from "./styles"
import { StyleSheet } from "react-native"

interface StaticMapProps {
  address: string
}

export default function StaticMap({ address }: StaticMapProps) {
  const [isLoadingMap, setIsLoadingMap] = useState(true)

  const handleClickInMaps = (address: string) => {
    OpenDefultGps(address)
  }

  const staticMapUrl = useMemo(() => {
    return generateStaticMapUrl({
      center: address,
      markers: [{ location: address, label: "L" }],
      size: "500x500",
      zoom: 15,
    })
  }, [])

  return (
    <TouchableOpacity onPress={() => handleClickInMaps(address)} activeOpacity={0.6} style={styles.container}>
      {isLoadingMap && <SkeletonImageMap />}
      <ImageGoogleMaps
        style={{ opacity: isLoadingMap ? 0 : 1 }}
        alt="image-google-maps"
        onLoad={() => setIsLoadingMap(false)}
        source={{ uri: staticMapUrl }}
      />
    </TouchableOpacity>
  )
}
const styles = StyleSheet.create({
  container: {
    position: "relative",
    width: "100%",
    aspectRatio: 1,
  },
})

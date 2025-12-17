import { Text, View } from "react-native"
import { Dimensions, StyleSheet } from "react-native"
import MapView, { Marker, Polygon, Polyline, LocalTile, UrlTile, PROVIDER_GOOGLE, Callout } from "react-native-maps"
import { useHealthMapViewModel } from "./viewmodel"
import CardHealthMap from "./cardHealthMap"
import { verificarStatusUnidade } from "./utils"
const MAP_NAV_DELAY = 250 // em milisegundos...
const { width, height } = Dimensions.get("window")
const SCREEN_HEIGHT = height
const SCREEN_WIDTH = width

export function HealthMapView(props: ReturnType<typeof useHealthMapViewModel>) {
  const { marks, centro, isLoading } = props

  if (isLoading) return <></>
  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        mapType="satellite"
        initialRegion={{
          latitude: centro.lat, // Sua latitude inicial
          longitude: centro.lng, // Sua longitude inicial
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {marks.map((mark) => {
          return (
            <Marker
              key={mark.id}
              coordinate={{ latitude: mark.coordenadas.lat, longitude: mark.coordenadas.lng }}
              style={{ backgroundColor: "blue" }}
              pinColor="grey"
            >
              <Callout
                onPress={() => {
                  console.log("aa")
                }}
              >
                <CardHealthMap
                  imageUri={mark.imagemUrl}
                  isOpen={mark.isOpen}
                  address={mark.enderecoCompleto}
                  InfoText={mark.InfoText}
                  acessibilidade={mark.acessibilidade}
                />
              </Callout>
            </Marker>
          )
        })}
      </MapView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  calloutView: {
    padding: 10,
    backgroundColor: "white",
    borderRadius: 10,
  },
  calloutTitle: {
    fontWeight: "bold",
    fontSize: 16,
  },
})

// const styles = StyleSheet.create({
//   //   container: {
//   //     flex: 1,
//   //     backgroundColor: "#fff",
//   //     alignItems: "center",
//   //     justifyContent: "center",
//   //   },

//   //   label: {
//   //     fontWeight: "bold",
//   //     color: "#444",
//   //     marginBottom: 8,
//   //   },

//   //   form: {
//   //     alignSelf: "stretch",
//   //     paddingHorizontal: 30,
//   //     marginTop: 30,
//   //   },

//   //   input: {
//   //     borderWidth: 1,
//   //     borderColor: "#ddd",
//   //     paddingHorizontal: 20,
//   //     fontSize: 16,
//   //     color: "#444",
//   //     height: 44,
//   //     marginBottom: 20,
//   //     borderRadius: 2,
//   //   },

//   //   button: {
//   //     height: 42,
//   //     backgroundColor: "#b11e39",
//   //     justifyContent: "center",
//   //     alignItems: "center",
//   //     borderRadius: 4,
//   //     marginBottom: 15,
//   //   },
//   map: {
//     ...StyleSheet.absoluteFillObject,
//     width: SCREEN_WIDTH,
//     height: SCREEN_HEIGHT,
//   },
//   //   link: {
//   //     height: 42,
//   //     backgroundColor: "#f05a5b",
//   //     justifyContent: "center",
//   //     alignItems: "center",
//   //     borderRadius: 4,
//   //     marginBottom: 15,
//   //   },
// })

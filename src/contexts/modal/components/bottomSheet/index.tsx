import { View, Text, StyleSheet, StyleProp, ViewStyle } from "react-native"
// import { SHEET_HEADER, SHEET_OVER_DRAG, styles } from "./styles"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { GestureDetector, Gesture } from "react-native-gesture-handler"
import Animated, {
  AnimatedStyle,
  runOnJS,
  SlideInDown,
  SlideOutDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated"
import { Dimensions } from "react-native"
import { ReactNode, useMemo } from "react"

const DIMENSIONS = Dimensions.get("window")
const SCREEN_HEIGHT = DIMENSIONS.height

const SHEET_OVER_DRAG = 20
const SHEET_HEADER = 32
const SHEET_BOTTOM_OFFSET = SHEET_OVER_DRAG * 1.3

const SHEET_COLOR = "#fff"

type Props = {
  onClose: () => void

  height?: number
  containerStyle?: StyleProp<AnimatedStyle<StyleProp<ViewStyle>>>
  headerStyle?: StyleProp<ViewStyle>
  contentStyle?: StyleProp<ViewStyle>
  children?: ReactNode
}
export function Sheet({
  onClose,
  children,
  height = 220,
  containerStyle = {},
  contentStyle = {},
  headerStyle = {},
}: Props) {
  const offset = useSharedValue(0)

  const SHEET_HEIGHT = useMemo(() => {
    const maxHeight = SCREEN_HEIGHT * 0.9
    return Math.min(maxHeight, height)
  }, [height])

  const pan = Gesture.Pan()
    .onChange((event) => {
      const offsetDelta = event.changeY + offset.value
      const clamp = Math.max(-SHEET_OVER_DRAG, offsetDelta)
      offset.value = offsetDelta > 0 ? offsetDelta : withSpring(clamp)
      // console.log(offsetDelta, clamp)
    })
    .onFinalize(() => {
      // console.log("onFinalize", offset.value, SHEET_HEIGHT / 3, offset.value < SHEET_HEIGHT / 3)

      if (offset.value < SHEET_HEIGHT / 3) {
        offset.value = withSpring(0)
      } else {
        offset.value = withTiming(SHEET_HEIGHT, {}, () => {
          runOnJS(close)()
        })
      }
    })

  function close() {
    offset.value = 0
    onClose()
  }

  const translateY = useAnimatedStyle(() => {
    return { transform: [{ translateY: offset.value }] }
  })

  return (
    <GestureDetector gesture={pan}>
      <Animated.View
        style={[
          styles.container,
          containerStyle,
          { height: SHEET_HEIGHT + SHEET_HEADER + SHEET_BOTTOM_OFFSET },
          translateY,
        ]}
        entering={SlideInDown.springify().damping(15)}
        exiting={SlideOutDown}
      >
        <View style={[styles.header, headerStyle]}>
          <View style={[styles.drag, headerStyle]} />
          {/* <MaterialCommunityIcons name="drag-horizontal" color="#999" size={24} /> */}
        </View>
        <View style={[styles.content, contentStyle]}>{children}</View>
      </Animated.View>
    </GestureDetector>
  )
}

export const styles = StyleSheet.create({
  container: {
    width: DIMENSIONS.width,
    backgroundColor: SHEET_COLOR,
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,

    position: "absolute",
    bottom: -SHEET_BOTTOM_OFFSET,

    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 13,
    },
    shadowOpacity: 0.24,
    shadowRadius: 14.86,
    elevation: 18,
  },
  content: {
    flex: 1,
    padding: 12,
    paddingBottom: SHEET_BOTTOM_OFFSET + 12,
  },

  header: {
    height: SHEET_HEADER,

    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderBottomColor: "#fff",
    borderBottomWidth: 1,
    borderStyle: "solid",
  },
  drag: {
    backgroundColor: "#888790",
    borderRadius: 16,
    width: 78,
    height: 7,
  },
})

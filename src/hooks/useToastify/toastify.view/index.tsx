import { useEffect, useRef, useState } from "react"
import { Body, Close, Container, Content, IconLeft, LoadingBar, Message, Title } from "./styles"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "styled-components/native"
import { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated"
import { Dimensions, LayoutChangeEvent } from "react-native"
import { useToastify } from "@/hooks/useToastify/provider"
import { IToastifyContext, IToastifyProps, TOASTIFY_THEME_TYPES } from "@/hooks/useToastify/toastify.constants"

// Propriedades do Componente Toastify
interface IToastifyComponentProps {
  iconSize?: number
  next: () => void
  show: boolean
  history: IToastifyProps[]
}

// Função Auxiliar para Animações
const useToastifyAnimation = (duration: number, height: number) => {
  const DimensionsWidth = Dimensions.get("window").width
  const width = useSharedValue(DimensionsWidth)
  const transformY = useSharedValue(-500)
  const opacity = useSharedValue(0)
  const remainingDuration = useRef(duration)

  const startAnimation = () => {
    width.value = withTiming(0, { duration, easing: Easing.linear })
    transformY.value = withTiming(0, {
      duration: 200,
      easing: Easing.linear,
    })
    opacity.value = withTiming(1, { duration: 200 })
  }

  const pauseAnimation = (callback: () => void) => {
    cancelAnimation(width)
    remainingDuration.current = Math.max(0, (width.value / DimensionsWidth) * duration)
    callback()
  }
  const resumeAnimation = (handleClose: Function, callback: (timer: NodeJS.Timeout) => void) => {
    width.value = withTiming(0, {
      duration: remainingDuration.current,
      easing: Easing.linear,
    })
    const timer = setTimeout(() => {
      handleClose()
    }, remainingDuration.current)
    callback(timer)
  }

  const resetAnimation = (callback: () => void) => {
    opacity.value = withTiming(0, { duration: 200 })
    setTimeout(() => {
      width.value = Dimensions.get("window").width
      transformY.value = -height
      callback()
    }, 210)
  }

  const animatedStyles = {
    container: useAnimatedStyle(() => ({
      transform: [{ translateY: transformY.value }],
      opacity: opacity.value,
    })),
    loadingBar: useAnimatedStyle(() => ({ width: width.value })),
  }

  return {
    startAnimation,
    resetAnimation,
    resumeAnimation,
    pauseAnimation,
    animatedStyles,
  }
}

// Componente Toastify
export default function ToastifyView({ show, history, next, iconSize = 38 }: IToastifyComponentProps) {
  const theme = useTheme()
  const [toastify, setToastify] = useState<IToastifyProps | undefined>(undefined)
  const [isPaused, setIsPaused] = useState(false)
  const [height, setHeight] = useState(0)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const animation = useToastifyAnimation(toastify?.duration || 3000, height)

  function handleClose() {
    setTimeout(() => {
      setIsPaused(false)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      animation.resetAnimation(next)
    }, 0)
  }

  useEffect(() => {
    if (!show || history.length === 0) {
      setToastify(undefined)
      setIsPaused(false)
      return
    }

    const currentToast = history[0]

    if (isPaused || currentToast.id == toastify?.id) return

    animation.startAnimation()

    setToastify(currentToast)
    setIsPaused(false)
    timeoutRef.current = setTimeout(() => {
      handleClose()
    }, currentToast.duration)

    return () => {
      // if (timeoutRef.current) clearTimeout(timeoutRef.current);
    }
  }, [show, history])

  const handleLayout = (event: LayoutChangeEvent) => {
    setHeight(event.nativeEvent.layout.height)
  }

  if (!toastify) return null

  const { title, isClosable, type, message } = toastify
  const toastTheme = TOASTIFY_THEME_TYPES[type]

  function togglePause() {
    if (!isClosable) return

    if (isPaused) {
      // Retomar animação
      animation.resumeAnimation(handleClose, (timer) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        timeoutRef.current = timer
      })
    } else {
      // Pausar animação
      animation.pauseAnimation(() => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
          timeoutRef.current = null
        }
      })
    }

    setIsPaused(!isPaused)
  }

  return (
    <Container color={toastTheme.color} onLayout={handleLayout} style={animation.animatedStyles.container}>
      <Body onLongPress={togglePause} onPress={togglePause}>
        <Content>
          <IconLeft>
            <Ionicons name={toastTheme.iconName} color={theme.COLORS.TOASTIFY_TEXT} size={iconSize} />
          </IconLeft>
          {title && <Title>{title}</Title>}
          {isClosable && (
            <Close onPress={handleClose}>
              <Ionicons name="close-sharp" color={theme.COLORS.TOASTIFY_TEXT} size={iconSize} />
            </Close>
          )}
        </Content>
        <Message>{message}</Message>
        {isClosable && <LoadingBar style={animation.animatedStyles.loadingBar} />}
      </Body>
    </Container>
  )
}

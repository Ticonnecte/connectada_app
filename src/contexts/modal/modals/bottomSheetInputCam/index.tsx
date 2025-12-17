import { useState } from "react"
import { ButtonForm } from "@/components/form/buttons/Button"
import { bottomSheetPropsType, useBottomSheetContext } from "../../BottomSheetContext"
import { Sheet } from "../../components/bottomSheet"
import { ButtonContent, Container, ButtonText, Title, Content } from "./styles"
import { Camera, Image as ImageIcon } from "lucide-react-native"
import { useTheme } from "styled-components/native"
import * as ImagePicker from "expo-image-picker"
import { Image } from "react-native"

export interface ExportImageProps {
  base64: string
  mimeType: string
}

interface bottomSheetInputCamProps extends bottomSheetPropsType {
  exportImage: (data: ExportImageProps) => void
}

export function bottomSheetInputCam({ onClose, exportImage }: bottomSheetInputCamProps) {
  const { closeModal } = useBottomSheetContext()
  const { COLORS } = useTheme()

  // const [imageBase64, setImageBase64] = useState<string | null>(null)

  async function selectImageFromCamera() {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync()
      if (status !== "granted") {
        closeModal()
        console.warn("Permissão para usar a câmera negada")
        return
      }

      const result = await ImagePicker.launchCameraAsync({
        base64: true,
        quality: 1,
      })
      const asset = result.assets?.[0]!
      const uri = asset.uri

      const mimeType =
        asset.mimeType ||
        {
          jpg: "image/jpeg",
          jpeg: "image/jpeg",
          png: "image/png",
          webp: "image/webp",
        }[uri.split(".").pop() ?? ""] ||
        "image/*"

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const base64 = asset.base64
        if (base64) exportImage({ base64: `data:${mimeType};base64,${base64}`, mimeType: mimeType })
        closeModal()
      }
    } catch (error) {
      console.error("Erro ao abrir câmera:", error)
    }
  }

  async function selectImageFromGallery() {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
      if (status !== "granted") {
        closeModal()
        console.warn("Permissão para acessar a galeria negada")
        return
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        base64: true,
        quality: 1,
      })

      const asset = result.assets?.[0]!
      const uri = asset.uri

      const mimeType =
        asset.mimeType ||
        {
          jpg: "image/jpeg",
          jpeg: "image/jpeg",
          png: "image/png",
          webp: "image/webp",
        }[uri.split(".").pop() ?? ""] ||
        "image/*"

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const base64 = asset.base64
        if (base64) exportImage({ base64: `data:${mimeType};base64,${base64}`, mimeType: mimeType })
        closeModal()
      }
    } catch (error) {
      console.error("Erro ao abrir galeria:", error)
    }
  }

  return (
    <Sheet onClose={onClose} height={200}>
      <Container>
        <Title>Selecione uma imagem</Title>
        <Content>
          <ButtonContent activeOpacity={0.6} onPress={selectImageFromCamera}>
            <Camera size={32} color={COLORS.PRIMARY_MAIN} />
            <ButtonText>Câmera</ButtonText>
          </ButtonContent>

          <ButtonContent activeOpacity={0.6} onPress={selectImageFromGallery}>
            <ImageIcon size={32} color={COLORS.PRIMARY_MAIN} />
            <ButtonText>Galeria</ButtonText>
          </ButtonContent>
        </Content>

        {/* <ButtonForm title="Cadastrar" onPress={SentToRegisterPage} /> */}
      </Container>
    </Sheet>
  )
}

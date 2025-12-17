import React, { useState } from "react"

import { Body, Container, ErrorContainer, ErrorText, IconPlus, ImagePreview, Label, PlacholderPreview } from "./styles"

import * as ImagePicker from "expo-image-picker"
import * as FileSystem from "expo-file-system"
import { useToastify } from "@/hooks/useToastify/provider"

interface InputProps {
  label?: string
  onChange: (value: string) => void
  defaultValue?: string
  labelColor?: "INPUT_LABEL_WHITE" | "INPUT_LABEL_BLACK"
  error?: string
}

export default function InputPickImage({
  label,
  labelColor = "INPUT_LABEL_BLACK",
  onChange,
  defaultValue,
  error,
}: InputProps) {
  const { toast } = useToastify()
  const [imageUri, setImageUri] = useState<string | null>(defaultValue ?? null)
  async function handleClick() {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (!permissionResult.granted) {
      toast.error("Permissão necessária, Precisamos de acesso à galeria.")

      return
    }

    // Abre a galeria para seleção
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images, // Apenas imagens
      allowsEditing: true, // Permite edição antes de salvar
      quality: 1, // Qualidade máxima
      aspect: [1, 1],
    })

    if (result.canceled) return

    const uri = result.assets[0].uri

    setImageUri(uri) // Define a URI da imagem selecionada
    try {
      // Lê o arquivo como base64
      const base64Image = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      })

      onChange(base64Image)
    } catch (error) {
      toast.error("Ocorreu um erro ao enviar a imagem.")
      console.error("Erro ao converter ou enviar imagem:", error)
    }
  }

  return (
    <Container>
      <Label color={labelColor}>{label}</Label>

      <Body onPress={handleClick}>
        {imageUri ? (
          <ImagePreview source={{ uri: imageUri }}>
            <IconPlus name="add-circle-outline" size={32} />
          </ImagePreview>
        ) : (
          <PlacholderPreview>
            <IconPlus name="add-circle-outline" size={32} />
          </PlacholderPreview>
        )}
      </Body>
      <ErrorContainer>{error && <ErrorText>{error}</ErrorText>}</ErrorContainer>
    </Container>
  )
}

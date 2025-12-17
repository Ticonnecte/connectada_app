import React, { useState } from "react"

import { Body, IconPlus, ImagePreview, PlacholderPreview } from "./styles"

import * as ImagePicker from "expo-image-picker"
import * as FileSystem from "expo-file-system"
import { useToastify } from "@/hooks/useToastify/provider"
import { Container, Label, ErrorContainer, ErrorText } from "../styles"
import { useBottomSheetContext } from "@/contexts/modal/BottomSheetContext"
import { ExportImageProps } from "@/contexts/modal/modals/bottomSheetInputCam"

interface InputProps {
  label?: string
  onChange: (value: { base64: string; mimeType: string }) => void
  defaultValue?: string
  error?: string
}

const stripDataUriPrefix = (dataUrl: string): string => {
  return dataUrl.replace(/^data:image\/[a-z]+;base64,/, "");
}

export default function InputPickImage({ label, onChange, defaultValue, error }: InputProps) {
  const { toast } = useToastify()
  const { openModal } = useBottomSheetContext()

  const [imageUri, setImageUri] = useState<string | null>(defaultValue ?? null)

  async function handleClick() {
    openModal("inputCam", { exportImage: exportImage })
  }
  function exportImage(data: ExportImageProps) {
    setImageUri(data.base64)
    onChange({ base64: stripDataUriPrefix(data.base64), mimeType: data.mimeType })
  }

  return (
    <Container>
      <Label>{label}</Label>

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

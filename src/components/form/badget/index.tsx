import { BadgeStyles as BS } from "./styles"
export const variants = {
  default: { backgroundColor: "", color: "" },
  yellow: { backgroundColor: "yellow", color: "" },
  green: { backgroundColor: "#0D4B8C", color: "" },
}

interface BadgeProps {
  label: string
  variant?: keyof typeof variants
}

export function Badge({ label, variant = "default" }: BadgeProps) {
  const selectedVariant = variants[variant]

  return (
    <BS.Container {...selectedVariant}>
      <BS.Pin {...selectedVariant}>{label}</BS.Pin>
    </BS.Container>
  )
}

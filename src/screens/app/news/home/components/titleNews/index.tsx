import { Newspaper } from "lucide-react-native"
import { HomeComponentsStyles as HC } from "@/screens/app/home/components/styles"
export function TitleNews() {
  return (
    <HC.TitleContainer style={{ marginTop: 20 }}>
      <Newspaper size={26} color="#242325" />
      <HC.Title>1 Notícia(s)</HC.Title>
    </HC.TitleContainer>
  )
}

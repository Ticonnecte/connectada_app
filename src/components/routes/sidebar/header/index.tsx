import { useNavigation } from "@react-navigation/native"
import { useTheme } from "styled-components/native"
import { MenuButton, Container, Title, HeaderIMG } from "./styles"
import { useCallback } from "react"
import { ChevronLeft, Menu } from "lucide-react-native"
import { DrawerNavigationProp } from "@react-navigation/drawer"
import { RootStackParamList } from "@/types/navigation"
import LogoHeader from "@assets/images/LogoHorizontalHeader.png"

type DrawerNavProp = DrawerNavigationProp<RootStackParamList>
interface IHeaderProps {}

export default function HeaderSideBarRoute({}: IHeaderProps) {
  const { COLORS } = useTheme()
  const navigation = useNavigation<DrawerNavProp>()

  function handleOpenSideBar() {
    navigation.openDrawer()
  }

  return (
    <Container>
      <HeaderIMG source={LogoHeader} />
      <MenuButton onPress={handleOpenSideBar}>
        <Menu size={32} color={COLORS.WHITE} />
      </MenuButton>
    </Container>
  )
}

import { createDrawerNavigator } from "@react-navigation/drawer"
import { HomeScreen } from "@/screens/app/home"
import HeaderSideBarRoute from "@/components/routes/sidebar/header"
import { SideBar } from "@/components/routes/sidebar/sidebar"

const { Navigator, Screen } = createDrawerNavigator()

export default function SideBarRoutes() {
  return (
    <Navigator
      initialRouteName="initial"
      drawerContent={(props) => <SideBar {...props} />}
      screenOptions={{
        headerShown: true,
        header: ({ options }) => {
          return <HeaderSideBarRoute />
        },
      }}
    >
      <Screen name="initial" component={HomeScreen} options={{ title: "teste" }} />
    </Navigator>
  )
}

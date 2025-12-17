import { createNativeStackNavigator } from "@react-navigation/native-stack"
import Login from "../screens/Auth/Login"
import Initial from "@/screens/Auth/Initial"
import { RegisterStepOne } from "@/screens/Auth/Register/RegisterStepOne"
import { RegisterStepTwo } from "@/screens/Auth/Register/RegisterStepTwo"
// import { RegisterStepTwo } from "@/screens/Auth/Register/RegisterStepTwoOld"
import HeaderAuthRoute from "@/components/routes/auth/header"
import { LoginAsGuest } from "@/screens/Auth/LoginAsGuest"
import { RecuperarSenha } from "@/screens/Auth/forgotPassword/codigoSenha"
import { UsernameSenha } from "@/screens/Auth/forgotPassword/usernameSenha"
import { ForgotPassword } from "@/screens/Auth/forgotPassword/trocarSenha"
import { ConfirmIdentityScreen } from "@/screens/Auth/confirmIdentity"

const { Screen, Navigator } = createNativeStackNavigator()

export default function AuthRoutes() {
  return (
    <Navigator
      initialRouteName="Initial"
      screenOptions={{
        headerShown: true,
        animation: "flip",
        keyboardHandlingEnabled: true,
        header: ({ options, back }) => {
          if (back) return <HeaderAuthRoute back={back} title={options.title} />
        },
      }}
    >
      <Screen name="Initial" component={Initial} options={{ headerShown: false }} />
      <Screen name="Login" component={Login} options={{ headerShown: true, title: "Login" }} />

      <Screen
        name="ConfirmIdentity"
        component={ConfirmIdentityScreen}
        options={{ headerShown: true, title: "Confirmar identidade" }}
      />
      <Screen name="LoginAsGuest" component={LoginAsGuest} />
      <Screen
        name="PasswordUsername"
        component={UsernameSenha}
        options={{ headerShown: true, title: "Recuperar Senha" }}
      />
      <Screen
        name="PasswordCode"
        component={RecuperarSenha}
        options={{ headerShown: true, title: "Recuperar Senha" }}
      />
      <Screen
        name="PasswordConfirm"
        component={ForgotPassword}
        options={{ headerShown: true, title: "Recuperar Senha" }}
      />

      <Screen name="RegisterStepOne" component={RegisterStepOne} options={{ title: "Cadastro" }} />
      <Screen name="RegisterStepTwo" component={RegisterStepTwo} options={{ title: "Cadastro" }} />
      {/* <Screen name="RegisterStepThree" component={RegisterStepThree} options={{ title: "Cadastro" }} /> */}
    </Navigator>
  )
}

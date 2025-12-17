import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles";
import FullScreen from "@/components/fullscreen";
import { Controller } from "react-hook-form";
import { useChangePasswordViewmodel } from "./viewmodel";
import { InputText } from "@/components/form/inputsNew/inputText";
import { ButtonForm } from "@/components/form/buttons/Button";
import { Text } from "react-native";
import { Hint } from "./styles";

export function ChangePasswordView(props: ReturnType<typeof useChangePasswordViewmodel>) {
  const {
    loading,
    useFormChangePassword,
    onSubmit
  } = props
  return (
    <FullScreen>
      <ContentBodyForm gap style={{ gap: 30 }}>
        <Hint>
          Sua senha deve ter ≥6 caracteres, incluir número, letra maiúsc./minúsc. e símbolo.
        </Hint>
        <Controller
          control={useFormChangePassword.control}
          name="password"
          render={({ field }) => (
            <InputText
              placeholder="Digite sua senha atual"
              onChangeText={field.onChange}
              secureTextEntry
              error={useFormChangePassword.formState.errors.password?.message}
            />
          )}
        />

        <Controller
          control={useFormChangePassword.control}
          name="newPassword"
          render={({ field }) => (
            <InputText
              placeholder="Digite sua nova senha"
              onChangeText={field.onChange}
              secureTextEntry
              error={useFormChangePassword.formState.errors.newPassword?.message}
            />
          )}
        />

        <Controller
          control={useFormChangePassword.control}
          name="confirmPassword"
          render={({ field }) => (
            <InputText
              placeholder="Confirme sua nova senha"
              onChangeText={field.onChange}
              secureTextEntry
              error={useFormChangePassword.formState.errors.confirmPassword?.message}
            />
          )}
        />
      </ContentBodyForm>

      <ContentFooterForm>
        <ButtonForm title="Salvar" variant="primary" onPress={useFormChangePassword.handleSubmit(onSubmit)} isLoading={loading} />
      </ContentFooterForm>
    </FullScreen>
  )
}
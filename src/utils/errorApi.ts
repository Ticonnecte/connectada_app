const AuthError = {
	User_Or_Password_Incorrect: {
		code: 1,
		slug: "User_Or_Password_Incorrect",
		text: "Usuário ou senha estão incorretos.",
	},
}

export const apiErros = { AuthError }

export enum AuthErrorCode {
	UserOrPasswordIncorrect = "1",
	EmailVerificationRequired = "2",
	PhoneVerificationRequired = "3",
	DeviceIdRequired = "4",
	InvalidGuidInDeviceId = "5",
	DeviceIdMismatch = "6",
	RefreshTokenExpired = "7",
	RefreshTokenNotFound = "8",
	TenantIdRequired = "9",
	TenantIdInvalid = "10",
}

// Função que retorna a mensagem baseada no código de erro
export function getAuthErrorMessage(errorCode: string): string {
	console.log("getAuthErrorMessage", errorCode)

	switch (errorCode) {
		case AuthErrorCode.UserOrPasswordIncorrect:
			return "Usuário ou senha incorretos."
		case AuthErrorCode.EmailVerificationRequired:
			return "Verificação de e-mail necessária."
		case AuthErrorCode.PhoneVerificationRequired:
			return "Verificação de telefone necessária."
		case AuthErrorCode.DeviceIdRequired:
			return "Device ID não informado na requisição."
		case AuthErrorCode.InvalidGuidInDeviceId:
			return "O Device ID informado não está no formato válido de GUID."
		case AuthErrorCode.DeviceIdMismatch:
			return "Tentativa de login com um dispositivo não verificado."
		case AuthErrorCode.RefreshTokenExpired:
			return "Token de atualização expirado."
		case AuthErrorCode.RefreshTokenNotFound:
			return "Token de atualização não encontrado."
		case AuthErrorCode.TenantIdRequired:
			return "Tenant ID não foi informado no header."
		case AuthErrorCode.TenantIdInvalid:
			return "Tenant ID inválido no header."
		default:
			return "Erro desconhecido."
	}
}

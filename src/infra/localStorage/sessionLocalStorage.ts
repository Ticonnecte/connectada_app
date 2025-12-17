import * as Device from "expo-device"
import * as SecureStore from "expo-secure-store"
import * as Crypto from "expo-crypto"
import { User } from "@/types/interfaces/configs"

export const DEVICE_ID_KEY = "device_id"
export const REFRESH_TOKEN_KEY = "refreshToken"

async function getSession() {
    const device = await getDeviceInfo()
    return {
        id: Number(await SecureStore.getItem("id")) || 0,
        userName: (await SecureStore.getItem("userName")) ?? "",
        nome: (await SecureStore.getItem("nome")) ?? "",
        sobrenome: (await SecureStore.getItem("sobrenome")) ?? "",
        email: (await SecureStore.getItem("email")) ?? "",
        telefone: (await SecureStore.getItem("telefone")) ?? "",
        rg: (await SecureStore.getItem("rg")) ?? "",
        cpf: (await SecureStore.getItem("cpf")) ?? "",
        orgaoExpedidor: (await SecureStore.getItem("orgaoExpedidor")) ?? "",
        token: (await SecureStore.getItem("token")) ?? "",
        bairroId: Number(await SecureStore.getItem("bairroId")) || 0,
        bairroNome: (await SecureStore.getItem("bairroNome")) ?? "",
        refreshToken: await getRefreshToken(),
        device,
    }
}
interface ISetSession extends User {
    refreshToken: string
}

async function setSession(user: ISetSession) {
    await SecureStore.setItem("id", user.id?.toString() ?? "")
    await SecureStore.setItem("userName", user.userName ?? "")
    await SecureStore.setItem("nome", user.nome ?? "")
    await SecureStore.setItem("sobrenome", user.sobrenome ?? "")
    await SecureStore.setItem("email", user.email ?? "")
    await SecureStore.setItem("telefone", user.telefone ?? "")
    await SecureStore.setItem("rg", user.rg ?? "")
    await SecureStore.setItem("cpf", user.cpf ?? "")
    await SecureStore.setItem("orgaoExpedidor", user.orgaoExpedidor ?? "")
    await SecureStore.setItem("token", user.token ?? "")
    await SecureStore.setItem("bairroId", user?.bairroId?.toString() ?? "")
    await SecureStore.setItem("bairroNome", user.bairroNome ?? "")
    await SecureStore.setItem(REFRESH_TOKEN_KEY, user.refreshToken ?? "")

    const sa = await getRefreshToken()
}

async function clearSession() {
    await SecureStore.setItem("id", "")
    await SecureStore.setItem("userName", "")
    await SecureStore.setItem("nome", "")
    await SecureStore.setItem("sobrenome", "")
    await SecureStore.setItem("email", "")
    await SecureStore.setItem("telefone", "")
    // await SecureStore.setItem("celular", "")
    // await SecureStore.setItem("aceitaMsgWhastApp", "") // descomente se quiser limpar esse também
    await SecureStore.setItem("rg", "")
    await SecureStore.setItem("cpf", "")
    await SecureStore.setItem("orgaoExpedidor", "")
    await SecureStore.setItem("token", "")
    await SecureStore.setItem("bairroId", "")
    await SecureStore.setItem("bairroNome", "")
    await SecureStore.setItem(REFRESH_TOKEN_KEY, "")

    return
}

async function getRefreshToken() {
    return await SecureStore.getItem(REFRESH_TOKEN_KEY)
}

async function setRefreshToken(RefreshToken: string) {
    return await SecureStore.setItem(REFRESH_TOKEN_KEY, RefreshToken)
}

const getDeviceInfo = async () => {
    try {
        // Recuperar ou gerar o Device ID
        let storedDeviceId = await SecureStore.getItemAsync(DEVICE_ID_KEY)

        if (!storedDeviceId) {
            // const deviceInfo = Device.isDevice
            //    ? `${Device.brand}-${Device.modelId || "unknown"}-${
            //         Device.osBuildId || "unknown"
            //      }`
            //    : "SIMULATOR";

            // const newDeviceId = `${Crypto.randomUUID()}-${deviceInfo}`;
            const newDeviceId = `${Crypto.randomUUID()}`
            await SecureStore.setItemAsync(DEVICE_ID_KEY, newDeviceId)
            storedDeviceId = newDeviceId
        }

        // Determinar o tipo de dispositivo
        const deviceType = await Device.getDeviceTypeAsync()
        let deviceTypeString = "Unknown"

        switch (deviceType) {
            case Device.DeviceType.PHONE:
                deviceTypeString = "Phone"
                break
            case Device.DeviceType.TABLET:
                deviceTypeString = "Tablet"
                break
            case Device.DeviceType.DESKTOP:
                deviceTypeString = "Desktop"
                break
            case Device.DeviceType.TV:
                deviceTypeString = "TV"
                break
            default:
                deviceTypeString = "Unknown"
                break
        }

        return {
            device_id: storedDeviceId,
            device_name: Device.modelName || "unknown",
            device_type: deviceTypeString,
            brand: Device.brand || "unknown",
            os_name: Device.osName || "unknown",
            os_version: Device.osVersion || "unknown",
            is_physical_device: Device.isDevice,
        }
    } catch (error) {
        console.error("Erro ao gerar informações do dispositivo:", error)
        return {
            device_id: "unknown",
            device_name: "unknown",
            device_type: "unknown",
            brand: "unknown",
            os_name: "unknown",
            os_version: "unknown",
            is_physical_device: "unknown",
        }
    }
}

export const sessionLocalStorage = {
    getSession,
    setSession,
    clearSession,
    getRefreshToken,
    setRefreshToken,
}

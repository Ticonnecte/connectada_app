export declare global {
  namespace NodeJS {
    interface ProcessEnv {
      EXPO_PUBLIC_API_URL: string
      API_URL: string
      TENANT_ID: string
      EXPO_PUBLIC_GOOGLE_MAPS_API_KEY: string
      EXPO_PUBLIC_MODE: "PRODUCTION" | "DEVELOPMENT"
    }
  }
}

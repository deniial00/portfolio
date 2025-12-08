interface ImportMetaEnv {
  readonly VITE_APP_MAPTILER_API_KEY: string

  readonly MODE?: string
  readonly BASE_URL?: string
  readonly PROD?: boolean
  readonly DEV?: boolean
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
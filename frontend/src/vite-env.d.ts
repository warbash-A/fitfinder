/// <reference types="vite/client" />

/**
 * Type definitions for Vite environment variables
 * Extend this interface to add custom environment variables
 */
interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string;
  // Add more environment variables as needed
  // readonly VITE_API_URL: string;
  // readonly VITE_API_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

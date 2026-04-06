import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'https://wild-swim-southwest.vercel.app',
    headless: true,
  },
  timeout: 30000,
});

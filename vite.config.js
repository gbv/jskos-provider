import { defineConfig } from "vite"

export default defineConfig({
  plugins: [],
  test: {
    coverage: {
      provider: "v8",
    },
  },
})

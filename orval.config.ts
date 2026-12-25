import { defineConfig } from 'orval'

export default defineConfig({
  blog: {
    input: {
      target: './openapi.yaml',
    },
    output: {
      mode: 'tags-split',
      target: './src/api/generated/endpoints.ts',
      schemas: './src/api/generated/model',
      client: 'react-query',
      httpClient: 'axios',
      baseUrl: 'http://localhost:3000',
      clean: true,
    },
  },
})

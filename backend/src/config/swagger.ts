import swaggerJsdoc, { Options } from "swagger-jsdoc"

const options: Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "VibeVault API",
      version: "1.0.0",
      description: "API documentation for VibeVault backend"
    },
    servers: [
      {
        url: "http://localhost:3000/api/v1"
      }
    ]
  },
  apis: ["./src/modules/**/*.ts"]
}

const swaggerSpec = swaggerJsdoc(options)

export default swaggerSpec
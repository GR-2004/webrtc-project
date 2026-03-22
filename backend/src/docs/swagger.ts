import swaggerJsdoc from "swagger-jsdoc"
import { userSchema } from "./schemas/user.schema"
import { authSchemas } from "./schemas/auth.schema"

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "VibeVault API",
      version: "1.0.0",
      description: "API documentation for VibeVault backend"
    },

    servers: [
      {
        url: "http://localhost:3000/api/v1/"
      }
    ],

    components: {

      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      },

      schemas: {
        ...userSchema,
        ...authSchemas
      }
    },

    security: [
      {
        BearerAuth: []
      }
    ]
  },

  apis: ["./src/modules/**/*.ts"]
})

export default swaggerSpec
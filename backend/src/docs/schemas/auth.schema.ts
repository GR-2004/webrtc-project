export const authSchemas = {

    RegisterRequest: {
      type: "object",
      required: ["first_name", "last_name", "username", "email", "password"],
      properties: {
        first_name: { type: "string" },
        last_name: { type: "string" },
        username: { type: "string" },
        email: { type: "string" },
        password: { type: "string" }
      }
    },
  
    LoginRequest: {
      type: "object",
      required: ["email", "password"],
      properties: {
        email: { type: "string" },
        password: { type: "string" }
      }
    },
  
    AuthResponse: {
      type: "object",
      properties: {
        token: {
          type: "string"
        },
        user: {
          $ref: "#/components/schemas/User"
        }
      }
    }
  }
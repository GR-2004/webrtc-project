export const userSchema = {
    User: {
        type: "object",
        properties: {
            id: {
                type: "string",
                format: "uuid"
            },
            first_name: {
                type: "string"
            },
            last_name: {
                type: "string"
            },
            username: {
                type: "string"
            },
            email: {
                type: "string"
            },
            avatar_url: {
                type: "string",
                nullable: true
            },
            created_at: {
                type: "string",
                format: "date-time"
            }
        }
    }
}
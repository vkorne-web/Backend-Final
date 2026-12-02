/**
 * Definiciones OpenAPI/Swagger del modulo de Users.
 * Se importan desde swagger.config.js
 */
export default {
  paths: {
    "/users": {
      get: {
        tags: ["Users"],
        summary: "Obtener todos los usuarios",
        description: "Devuelve un listado con todos los usuarios registrados.",
        responses: {
          200: {
            description: "Listado de usuarios",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "success" },
                    payload: {
                      type: "array",
                      items: { $ref: "#/components/schemas/User" },
                    },
                  },
                },
              },
            },
          },
          500: {
            description: "Error interno del servidor",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
        },
      },
    },
    "/users/{uid}": {
      get: {
        tags: ["Users"],
        summary: "Obtener un usuario por ID",
        parameters: [
          {
            name: "uid",
            in: "path",
            required: true,
            description: "ObjectId del usuario",
            schema: { type: "string", example: "60d0fe4f5311236168a109ca" },
          },
        ],
        responses: {
          200: {
            description: "Usuario encontrado",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "success" },
                    payload: { $ref: "#/components/schemas/User" },
                  },
                },
              },
            },
          },
          404: {
            description: "Usuario no encontrado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
          500: {
            description: "Error interno del servidor",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      User: {
        type: "object",
        properties: {
          id: { type: "string", example: "60d0fe4f5311236168a109ca" },
          first_name: { type: "string", example: "Juan" },
          last_name: { type: "string", example: "Perez" },
          email: { type: "string", example: "juan.perez@coder.com" },
          role: { type: "string", enum: ["user", "admin"], example: "user" },
          pets: {
            type: "array",
            items: { type: "string" },
            example: [],
          },
        },
      },
      Error: {
        type: "object",
        properties: {
          status: { type: "string", example: "error" },
          message: { type: "string", example: "Mensaje de error" },
        },
      },
    },
  },
};

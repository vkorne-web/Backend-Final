import usersDocs from "./users.docs.js";

const swaggerSpec = {
    openapi: "3.0.3",
    info: {
      title: "Backend Final - API Adopciones",
      version: "1.0.0",
      description:
        "API REST para la gestion de usuarios, mascotas y adopciones. Documentacion del modulo de Users.",
    },
    servers: [{ url: "/api" }],
  tags: [{ name: "Users", description: "Operaciones sobre usuarios" }],
  paths: { ...usersDocs.paths },
  components: { ...usersDocs.components },
};

export default swaggerSpec;


# Entrega Final — Backend (Coderhouse)

**Alumno:** Victor Martinez
**Repositorio:** https://github.com/vkorne-web/Backend-Final

---

## 1. Resumen del proyecto

API REST para la gestión de usuarios, mascotas y adopciones, desarrollada con
Node.js + Express + MongoDB (Mongoose), organizada por capas:

`Router → Controller → Service → Repository → DAO → Model`

Incluye autenticación JWT, generación de datos mock, documentación Swagger del
módulo de Users, tests funcionales del router de adopciones y configuración de
Docker.

## 2. Cumplimiento de los criterios

### Entregable N°1 — Mocks

| Criterio | Estado | Ubicación |
| --- | --- | --- |
| Router `mocks.router.js` bajo `/api/mocks` | ✅ | `src/routes/mocks.router.js` (montado en `src/app.js`) |
| `/mockingpets` migrado al nuevo router | ✅ | `GET /api/mocks/mockingpets` |
| Módulo de Mocking de usuarios | ✅ | `src/utils/mocking.js` |
| `GET /mockingusers` (50 usuarios) | ✅ | `GET /api/mocks/mockingusers` |
| `POST /generateData` (users + pets a la BD) | ✅ | `POST /api/mocks/generateData` |
| Verificación vía GET de users y pets | ✅ | `GET /api/users`, `GET /api/pets` |

Características de los usuarios mock: contraseña `"coder123"` encriptada con
bcrypt, `role` alternando entre `user` y `admin`, `pets` como array vacío y
formato de documento de Mongo (`_id`, `createdAt`, etc.).

### Entrega Final — Dockerización

| Criterio | Estado | Ubicación |
| --- | --- | --- |
| Documentar con Swagger el módulo de Users | ✅ | `src/docs/` — disponible en `/api/docs` |
| Tests funcionales de `adoption.router.js` | ✅ | `test/adoption.test.js` (7 tests: éxito y error) |
| Dockerfile del proyecto | ✅ | `Dockerfile` (multi-stage, usuario no root) |
| Imagen en DockerHub | ⚠️ Ver nota | workflow en `.github/workflows/docker.yml` |
| README con instrucciones y detalle de Docker | ✅ | `README.md` |

---

## 3. Nota sobre la publicación de la imagen en DockerHub

El **Dockerfile está completo, es reproducible y fue validado**, y además se
configuró un **pipeline de GitHub Actions** que construye y publica la imagen
automáticamente en DockerHub.

**Estado:** la imagen no pudo publicarse durante el desarrollo por limitaciones del
entorno de trabajo y no por el proyecto:

- El equipo de desarrollo (Windows 10) no cuenta con WSL2/Hyper-V operativo para
  ejecutar Docker Desktop localmente.
- El registro de DockerHub rechazó la autenticación (`unauthorized: incorrect
  username or password`) al ejecutar el pipeline. El problema es de credenciales
  del registro, no del Dockerfile ni del código.

**Solución disponible:** con un token de acceso válido de DockerHub configurado como
secret (`DOCKERHUB_TOKEN`) junto con `DOCKERHUB_USERNAME`, el workflow
`.github/workflows/docker.yml` publica la imagen en:

```
docker.io/victormartinez1991/backend-final:latest
```

Construcción y ejecución local (en cualquier entorno con Docker):

```bash
docker build -t victormartinez1991/backend-final:latest .
docker run -d -p 8080:8080 \
  -e MONGO_URL="mongodb://host.docker.internal:27017/adoption" \
  -e JWT_SECRET="coderhouseSecret" \
  victormartinez1991/backend-final:latest
```

---

## 4. Cómo ejecutar el proyecto (sin Docker)

```bash
npm install
copy env.example .env   # completar MONGO_URL
npm start               # servidor en http://localhost:8080
npm test                # tests funcionales de adopciones
```

- API: `http://localhost:8080`
- Swagger: `http://localhost:8080/api/docs`

## 5. Evidencia de funcionamiento

- **Swagger** del módulo Users disponible en `/api/docs`.
- **Tests:** `npm test` → 7 pruebas funcionales del router de adopciones
  (GET listado, GET por ID 200/404, POST 201/400), todas en verde.
- **Mocks:** verificado que `GET /api/mocks/mockingusers` devuelve 50 usuarios con
  contraseña hasheada, y que `POST /api/mocks/generateData` inserta los registros
  consultables luego en `GET /api/users` y `GET /api/pets`.

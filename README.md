# Backend Final - API de Adopciones

Proyecto Final de Backend (Coderhouse). API REST para la gestión de **usuarios**, **mascotas** y **adopciones**, con autenticación JWT, mock de datos, documentación Swagger y despliegue vía Docker.

## 🚀 Características

- **Node.js + Express** (ES Modules).
- **MongoDB + Mongoose** (patrón DAO / Repository / Service / Controller).
- **Autenticación** con JWT + Passport (register / login / current).
- **Mocking** de usuarios y mascotas con `@faker-js/faker` y contraseñas encriptadas con `bcrypt`.
- **Documentación Swagger** del módulo de Users en `/api/docs`.
- **Tests funcionales** (Mocha + Chai + Supertest) para el router de adopciones.
- **Docker** (imagen multi-stage) publicada en DockerHub.

## 📦 Imagen de Docker

Imagen pública en DockerHub:

> **https://hub.docker.com/r/TU_USUARIO/backend-final**

Reemplaza `TU_USUARIO` por tu usuario real de DockerHub una vez que subas la imagen (ver instrucciones más abajo).

Descargar la imagen:

```bash
docker pull TU_USUARIO/backend-final:latest
```

Ejecutar el contenedor (pasando la cadena de conexión a MongoDB):

```bash
docker run -d -p 8080:8080 \
  -e MONGO_URL="mongodb+srv://usuario:password@cluster.mongodb.net/adoption" \
  -e JWT_SECRET="coderhouseSecret" \
  --name backend-final \
  TU_USUARIO/backend-final:latest
```

Acceder a la API: `http://localhost:8080`
Acceder a Swagger: `http://localhost:8080/api/docs`

## 🐳 Construir la imagen localmente

```bash
# Construir
docker build -t TU_USUARIO/backend-final:latest .

# Ejecutar
docker run -d -p 8080:8080 \
  -e MONGO_URL="mongodb://host.docker.internal:27017/adoption" \
  --name backend-final \
  TU_USUARIO/backend-final:latest
```

> En Windows/macOS, `host.docker.internal` apunta a tu MongoDB local.

## ⬆️ Subir la imagen a DockerHub

```bash
docker login
docker tag TU_USUARIO/backend-final:latest TU_USUARIO/backend-final:latest
docker push TU_USUARIO/backend-final:latest
```

## 💻 Ejecución local (sin Docker)

1. Instalar dependencias:

```bash
npm install
```

2. Crear el archivo `.env` a partir del ejemplo y completar `MONGO_URL`:

```bash
copy env.example .env   # Windows
cp env.example .env     # Linux/macOS
```

3. Iniciar el servidor:

```bash
npm start          # producción
npm run dev        # desarrollo (watch)
```

Servidor en `http://localhost:8080`.

## 🧪 Tests funcionales

Los tests cubren los endpoints del router `adoption.router.js` (casos de éxito y error) y usan una base de datos de testing (`MONGO_TEST_URL`).

```bash
npm test
```

## 📚 Endpoints principales

### Sessions

| Método | Ruta                  | Descripción                       |
| ------ | --------------------- | --------------------------------- |
| POST   | `/api/sessions/register` | Registro de usuario            |
| POST   | `/api/sessions/login`    | Login (devuelve token JWT)     |
| GET    | `/api/sessions/current`  | Datos del usuario autenticado  |

### Users

| Método | Ruta               | Descripción            |
| ------ | ------------------ | ---------------------- |
| GET    | `/api/users`       | Listar usuarios        |
| GET    | `/api/users/:uid`  | Obtener usuario por ID |

> Documentados con **Swagger** en `/api/docs`.

### Pets

| Método | Ruta               | Descripción            |
| ------ | ------------------ | ---------------------- |
| GET    | `/api/pets`        | Listar mascotas        |
| GET    | `/api/pets/:pid`   | Obtener mascota por ID |
| POST   | `/api/pets`        | Crear mascota          |

### Adoptions

| Método | Ruta                   | Descripción             |
| ------ | ---------------------- | ----------------------- |
| GET    | `/api/adoptions`       | Listar adopciones       |
| GET    | `/api/adoptions/:aid`  | Obtener adopción por ID |
| POST   | `/api/adoptions`       | Crear adopción          |

Cuerpo del POST:

```json
{ "owner": "<idUsuario>", "pet": "<idMascota>" }
```

### Mocks

| Método | Ruta                       | Descripción                                                                 |
| ------ | -------------------------- | --------------------------------------------------------------------------- |
| GET    | `/api/mocks/mockingpets`   | Genera 100 mascotas mock                                                     |
| GET    | `/api/mocks/mockingusers`  | Genera 50 usuarios mock (password encriptada, roles variados, pets vacíos)   |
| POST   | `/api/mocks/generateData`  | Genera e inserta en BD la cantidad indicada: `{ "users": 10, "pets": 5 }`    |

Verificar los registros insertados:

```bash
curl http://localhost:8080/api/users
curl http://localhost:8080/api/pets
```

## 🗂️ Estructura del proyecto

```
src/
  config/        # config, db, passport
  controllers/   # lógica de request/response
  dao/           # acceso a MongoDB
  docs/          # Swagger
  dto/           # objetos de transferencia
  models/        # esquemas Mongoose
  repositories/  # capa de repositorio
  routes/        # routers de Express
  services/      # lógica de negocio
  utils/         # mocking, hashing
  app.js         # configuración de Express
  server.js      # arranque del servidor
test/            # tests funcionales (Mocha + Chai + Supertest)
Dockerfile
.dockerignore
env.example
```

## 🔐 Variables de entorno

| Variable         | Descripción                          |
| ---------------- | ------------------------------------ |
| `PORT`           | Puerto del servidor (default 8080)   |
| `MONGO_URL`      | Cadena de conexión MongoDB           |
| `MONGO_TEST_URL` | Cadena de conexión para tests        |
| `JWT_SECRET`     | Secreto para firmar JWT              |
| `JWT_EXPIRES`    | Expiración del token                 |

## 👤 Autor

Proyecto Final - Backend Coderhouse.

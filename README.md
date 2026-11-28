# Backend III – Entrega Final

Proyecto desarrollado para la entrega final del curso **Backend III**.

Implementación de una API REST con Node.js, Express y MongoDB que permite gestionar usuarios, mascotas, generar datos ficticios (mocks) y registrar adopciones.

El proyecto incluye documentación Swagger, tests funcionales automatizados y una imagen Docker publicada en Docker Hub.

## Tecnologías utilizadas

- Node.js 24
- Express 5
- MongoDB y Mongoose
- Faker.js
- bcryptjs
- Swagger / OpenAPI
- Mocha, Chai y Supertest
- MongoDB Memory Server
- Docker y Docker Compose

## Funcionalidades

- Generación de 50 usuarios ficticios.
- Generación de 100 mascotas ficticias.
- Inserción de usuarios y mascotas en MongoDB.
- Consulta de usuarios y mascotas almacenados.
- Registro y consulta de adopciones.
- Validaciones para evitar adopciones duplicadas.
- Documentación Swagger del módulo Users.
- Tests funcionales para el módulo Adoptions.

## Instalación local

Clonar el repositorio desde GitHub y acceder a su carpeta.

Instalar las dependencias:

```bash
npm install
```

Crear un archivo `.env` utilizando `.env.example`:

```env
PORT=8080
MONGO_URI=mongodb://127.0.0.1:27017/backend3
NODE_ENV=development
```

Iniciar MongoDB y ejecutar:

```bash
npm run dev
```

La API estará disponible en:

http://localhost:8080

## Endpoints de la API

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/users` | Consultar usuarios |
| GET | `/api/pets` | Consultar mascotas |
| GET | `/api/mocks/mockingusers` | Generar 50 usuarios |
| GET | `/api/mocks/mockingpets` | Generar 100 mascotas |
| POST | `/api/mocks/generateData` | Insertar datos ficticios |
| GET | `/api/adoptions` | Consultar adopciones |
| POST | `/api/adoptions/:uid/:pid` | Registrar una adopción |

### Ejemplo de generación de datos

**POST** `/api/mocks/generateData`

Body:

```json
{
  "users": 50,
  "pets": 100
}
```

Los usuarios generados tienen la contraseña `coder123` encriptada con bcrypt, roles `user` o `admin` y el array `pets` inicialmente vacío.

## Documentación Swagger

La documentación interactiva del módulo Users se encuentra disponible en:

http://localhost:8080/api/docs

Desde Swagger UI se pueden consultar los endpoints documentados, sus respuestas y los esquemas de datos.

## Tests funcionales

Se implementaron tests para el router de adopciones, incluyendo casos de éxito y error:

- Consulta de adopciones.
- Registro exitoso de adopciones.
- Verificación de la actualización del usuario y la mascota.
- Identificadores inválidos.
- Usuarios o mascotas inexistentes.
- Mascotas previamente adoptadas.
- Prevención de adopciones duplicadas.
- Manejo de errores internos.

Para ejecutar los tests:

```bash
npm test
```

Los tests utilizan una base de datos MongoDB temporal mediante MongoDB Memory Server.

## Docker

El proyecto incluye un `Dockerfile` para construir una imagen de la API y un archivo `compose.yaml` para iniciar la aplicación junto con MongoDB.

### Construir la imagen

```bash
docker build -t backend-iii:1.0 .
```

### Ejecutar con Docker Compose

Desde la raíz del proyecto:

```bash
docker compose up --build -d
```

Comprobar el estado de los contenedores:

```bash
docker compose ps
```

Consultar los logs:

```bash
docker compose logs api
```

Detener los contenedores:

```bash
docker compose down
```

La aplicación estará disponible en:

http://localhost:8080

### Imagen en Docker Hub

**Repositorio público:**

https://hub.docker.com/r/jlumaca/backend-iii

**Descargar la imagen:**

```bash
docker pull jlumaca/backend-iii:1.0
```

La imagen requiere una instancia MongoDB accesible mediante la variable de entorno `MONGO_URI`.

Para ejecutar la aplicación junto con MongoDB, se recomienda utilizar el archivo `compose.yaml` del repositorio.

## Autor

Juan Manuel Lumaca Colombo

**Curso:** Backend III

**Proyecto:** Entrega Final – Dockerizando nuestro Proyecto

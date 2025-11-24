
# Backend Veterinaria "DogTor"

¡Bienvenido al backend de la veterinaria "DogTor"! Este es un proyecto diseñado para gestionar citas y usuarios en una clínica veterinaria, permitiendo a los usuarios solicitar, editar y cancelar turnos, así como registrarse en el sistema.

## Características Principales

- **Gestión de Usuarios:**
  - Registro de nuevos usuarios.
  - Inicio de sesión con autenticación mediante `JWT`.
  - Creación de un usuario administrador con permisos especiales.

- **Gestión de Turnos:**
  - Creación de nuevos turnos para atención veterinaria.
  - Listado de todos los turnos existentes.
  - Edición y eliminación de turnos.
  - Paginación para un manejo eficiente de grandes volúmenes de datos.

- **Seguridad:**
  - Contraseñas hasheadas con `bcrypt` para mayor seguridad.
  - Rutas protegidas que requieren un token de autenticación.
  - Validaciones en el backend para garantizar la integridad de los datos.

## Tecnologías y Dependencias

Este proyecto se ha desarrollado utilizando las siguientes tecnologías y dependencias:

- **Node.js**: Entorno de ejecución para JavaScript.
- **Express**: Framework para la creación de la API REST.
- **MongoDB**: Base de datos NoSQL para el almacenamiento de datos.
- **Mongoose**: Librería para modelar datos de MongoDB.
- **JSON Web Token (JWT)**: Para la generación de tokens de autenticación.
- **Bcrypt**: Para el hasheo de contraseñas.
- **Cors**: Para habilitar el Cross-Origin Resource Sharing.
- **Morgan**: Para el logging de las peticiones HTTP.
- **Express-validator**: Para la validación de los datos de entrada.

## Endpoints de la API

A continuación se detallan los endpoints disponibles en la API:

### Usuarios

- `POST /api/usuarios/`: Crea un nuevo usuario.
- `GET /api/usuarios/`: Lista todos los usuarios (requiere autenticación).
- `POST /api/usuarios/login`: Inicia sesión y devuelve un token `JWT`.

### Turnos

- `POST /api/productos/`: Crea un nuevo turno (requiere autenticación).
- `GET /api/productos/`: Obtiene todos los turnos.
- `GET /api/productos/paginacion`: Obtiene los turnos paginados (requiere autenticación).
- `GET /api/productos/:id`: Obtiene un turno por su ID.
- `PUT /api/productos/:id`: Edita un turno existente (requiere autenticación).
- `DELETE /api/productos/:id`: Elimina un turno (requiere autenticación).


### Instalación

1. **Clona el repositorio:**
   ```bash
   git clone https://URL-DEL-REPOSITORIO
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Configura las variables de entorno:**
   Crea un archivo `.env` en la raíz del proyecto y añade las siguientes variables:
   ```
   PORT=3001
   DB_URI=mongodb://localhost:27017/veterinaria
   JWT_SECRET=tu_secreto_jwt
   ```

### Ejecución

- **Para iniciar en modo de desarrollo (con recarga automática):**
  ```bash
  npm run dev
  ```

- **Para iniciar en modo de producción:**
  ```bash
  npm start
  ```

El servidor se ejecutará en `http://localhost:3001`.

## Autor

- **Ordoñez Maximiliano Exequiel**


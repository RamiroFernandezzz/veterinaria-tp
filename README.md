# 🐾 Sistema de Gestión — Clínica Veterinaria

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma_ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

Aplicación web **Full-Stack** desarrollada como **Trabajo Práctico Final** para la materia **Programación Web**.

El sistema digitaliza la operatoria diaria de una clínica veterinaria: permite a los dueños de mascotas consultar prestaciones, registrar a sus mascotas, reservar turnos online y recibir indicaciones clínicas, mientras que brinda al equipo veterinario un panel administrativo para gestionar la agenda de atención y cargar diagnósticos post-consulta.

---

## 📋 Tabla de Contenidos

- [Características Principales](#-características-principales)
- [Stack Tecnológico](#-stack-tecnológico)
- [Arquitectura y Modelo de Datos](#-arquitectura-y-modelo-de-datos)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Documentación de la API REST](#-documentación-de-la-api-rest)
- [Rutas del Frontend (SPA)](#-rutas-del-frontend-spa)
- [Instalación y Puesta en Marcha](#-instalación-y-puesta-en-marcha)
- [Datos Iniciales y Credenciales de Prueba](#-datos-iniciales-y-credenciales-de-prueba)
- [Scripts Disponibles](#-scripts-disponibles)

---

## ✨ Características Principales

### 👤 Visitantes (Acceso Público)
- **Catálogo de servicios veterinarios:** visualización de prestaciones disponibles con descripción detallada, precio estimado en pesos argentinos (`ARS`) y duración aproximada en minutos.
- **Registro e inicio de sesión:** creación de cuentas de cliente con validación de email único y encriptación de contraseñas.

### 🐶 Clientes (`Rol: CLIENTE`)
- **Gestión de mascotas:** alta, listado, edición y baja de fichas clínicas básicas (nombre, especie, raza, edad, peso y observaciones).
- **Reserva de turnos online:** solicitud de turnos asociando una mascota propia, el servicio requerido, fecha/hora y motivo o síntomas.
- **Seguimiento de turnos:** consulta del estado actual de cada turno (`PENDIENTE`, `CONFIRMADO`, `COMPLETADO`, `CANCELADO`), lectura de **notas veterinarias / diagnósticos** cargados por el profesional y posibilidad de cancelar turnos pendientes o confirmados.

### 🩺 Panel Veterinario (`Rol: ADMIN`)
- **Agenda centralizada de turnos:** listado completo de todos los turnos del sistema ordenados cronológicamente, con información de la mascota, servicio solicitado y datos de contacto del dueño.
- **Gestión clínica del turno:** cambio de estado (`Confirmar`, `Completar`, `Cancelar`) y registro de **observaciones clínicas / diagnóstico post-consulta** visibles para el cliente.
- **Administración de servicios (API):** creación, actualización y eliminación del catálogo de servicios veterinarios.

---

## 🛠 Stack Tecnológico

| Capa | Tecnologías |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite, React Router DOM v7, Axios, CSS moderno con variables personalizadas |
| **Backend** | Node.js, Express 4, TypeScript (`tsx` en desarrollo, `tsc` para build), CORS, Dotenv |
| **Base de Datos & ORM** | PostgreSQL, Prisma ORM v6 (esquema declarativo, migraciones SQL y `seed` automatizado) |
| **Seguridad & Auth** | Autenticación stateless con **JWT** (`jsonwebtoken`, expiración de 7 días), hashing con **bcryptjs** y middlewares de autorización por rol |

---

## 🏗 Arquitectura y Modelo de Datos

El proyecto sigue una arquitectura cliente-servidor desacoplada: el **Frontend (SPA)** se comunica mediante peticiones HTTP/JSON con la **API REST** del Backend, adjuntando automáticamente el token `Bearer` mediante un interceptor de Axios.

```mermaid
flowchart LR
    subgraph Cliente ["Frontend (React + Vite :5173)"]
        UI["Páginas & Componentes"]
        CTX["AuthContext (Sesión JWT)"]
        AX["Cliente Axios (Interceptor)"]
        UI --> CTX
        UI --> AX
    end

    subgraph Servidor ["Backend (Express + TS :3000)"]
        MW["Middlewares (CORS / verificarToken / soloAdmin)"]
        RT["Rutas REST (/api/*)"]
        PR["Prisma Client"]
        MW --> RT --> PR
    end

    DB[("PostgreSQL")]

    AX <-->|"HTTP / JSON"| MW
    PR <-->|"Consultas SQL"| DB
```

### Diagrama Entidad-Relación (`schema.prisma`)

```mermaid
erDiagram
    USUARIO ||--o{ MASCOTA : "es dueño de"
    USUARIO ||--o{ TURNO : "solicita"
    MASCOTA ||--o{ TURNO : "recibe atención en"
    SERVICIO ||--o{ TURNO : "se brinda en"

    USUARIO {
        Int id PK
        String nombre
        String email UK
        String password
        String telefono
        Rol rol "CLIENTE | ADMIN"
        DateTime creadoEn
    }

    MASCOTA {
        Int id PK
        String nombre
        String especie
        String raza
        Int edad
        Float peso
        String observaciones
        Int duenoId FK
        DateTime creadoEn
    }

    SERVICIO {
        Int id PK
        String nombre
        String descripcion
        Float precio
        Int duracionMin
    }

    TURNO {
        Int id PK
        DateTime fechaHora
        String motivo
        EstadoTurno estado "PENDIENTE | CONFIRMADO | COMPLETADO | CANCELADO"
        String notasVet
        Int usuarioId FK
        Int mascotaId FK
        Int servicioId FK
        DateTime creadoEn
    }
```

> **Integridad referencial:** La eliminación de un `Usuario` elimina en cascada sus `Mascota`s, y la eliminación de una `Mascota` elimina en cascada sus `Turno`s asociados (`onDelete: Cascade`).

---

## 📂 Estructura del Proyecto

```text
veterinaria-tp/
├── backend/
│   ├── prisma/
│   │   ├── migrations/           # Historial de migraciones SQL de PostgreSQL
│   │   └── schema.prisma         # Definición de modelos, relaciones y enums
│   ├── src/
│   │   ├── middleware/
│   │   │   └── auth.ts           # Verificación de JWT (verificarToken) y control de rol (soloAdmin)
│   │   ├── routes/
│   │   │   ├── auth.routes.ts    # Registro, login y obtención de perfil
│   │   │   ├── mascotas.routes.ts# ABM de mascotas filtradas por dueño o rol ADMIN
│   │   │   ├── servicios.routes.ts# Catálogo público y ABM protegido para ADMIN
│   │   │   └── turnos.routes.ts  # Reserva, listado y gestión de estados/notas clínicas
│   │   ├── index.ts              # Punto de entrada del servidor Express y configuración CORS
│   │   ├── prisma.ts             # Instancia singleton de PrismaClient
│   │   └── seed.ts               # Carga inicial de usuario ADMIN y servicios base
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── public/                   # Recursos estáticos e íconos
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.tsx        # Barra de navegación adaptable según sesión y rol
    │   │   └── RutaProtegida.tsx # Guard de rutas autenticadas y validación de rol ADMIN
    │   ├── context/
    │   │   ├── auth.ts           # Tipos y hook personalizado useAuth()
    │   │   └── AuthContext.tsx   # Proveedor global de sesión y persistencia en localStorage
    │   ├── pages/
    │   │   ├── HomePage.tsx      # Landing page y grilla pública de servicios
    │   │   ├── LoginPage.tsx     # Formulario de inicio de sesión
    │   │   ├── RegistroPage.tsx  # Formulario de alta de clientes
    │   │   ├── MascotasPage.tsx  # Gestión de mascotas del usuario autenticado
    │   │   ├── TurnosPage.tsx    # Reserva, visualización y cancelación de turnos
    │   │   └── AdminPage.tsx     # Panel veterinario para gestionar agenda y diagnósticos
    │   ├── api.ts                # Instancia de Axios con inyección automática del Bearer token
    │   ├── types.ts              # Interfaces TypeScript compartidas en el cliente
    │   ├── App.tsx               # Definición de rutas con React Router
    │   └── main.tsx              # Punto de montaje de React
    ├── index.html
    ├── package.json
    └── vite.config.ts
```

---

## 🔌 Documentación de la API REST

URL base por defecto en desarrollo: `http://localhost:3000/api`

### Estado del Servidor
| Método | Endpoint | Acceso | Descripción |
| :---: | :--- | :---: | :--- |
| `GET` | `/api/health` | Público | Verifica que la API esté activa y respondiendo. |

### Autenticación (`/api/auth`)
| Método | Endpoint | Acceso | Descripción |
| :---: | :--- | :---: | :--- |
| `POST` | `/api/auth/registro` | Público | Registra un nuevo usuario (`CLIENTE`) y devuelve `{ usuario, token }`. |
| `POST` | `/api/auth/login` | Público | Valida credenciales y devuelve `{ usuario, token }` con vigencia de 7 días. |
| `GET` | `/api/auth/perfil` | Autenticado | Devuelve los datos del usuario asociado al token JWT actual. |

### Servicios Veterinarios (`/api/servicios`)
| Método | Endpoint | Acceso | Descripción |
| :---: | :--- | :---: | :--- |
| `GET` | `/api/servicios` | Público | Lista todos los servicios disponibles ordenados por ID. |
| `POST` | `/api/servicios` | `ADMIN` | Crea un nuevo servicio (`nombre`, `descripcion`, `precio`, `duracionMin`). |
| `PUT` | `/api/servicios/:id` | `ADMIN` | Actualiza los datos de un servicio existente. |
| `DELETE` | `/api/servicios/:id` | `ADMIN` | Elimina un servicio del catálogo. |

### Mascotas (`/api/mascotas`)
| Método | Endpoint | Acceso | Descripción |
| :---: | :--- | :---: | :--- |
| `GET` | `/api/mascotas` | Autenticado | Lista las mascotas propias del cliente (o todas las mascotas si es `ADMIN`). |
| `POST` | `/api/mascotas` | Autenticado | Registra una nueva mascota vinculada al usuario autenticado. |
| `PUT` | `/api/mascotas/:id` | Dueño / `ADMIN` | Modifica la ficha de una mascota verificando propiedad o rol administrador. |
| `DELETE` | `/api/mascotas/:id` | Dueño / `ADMIN` | Elimina una mascota y sus turnos asociados. |

### Turnos (`/api/turnos`)
| Método | Endpoint | Acceso | Descripción |
| :---: | :--- | :---: | :--- |
| `GET` | `/api/turnos` | Autenticado | Lista los turnos del cliente ordenados por fecha/hora (o la agenda completa si es `ADMIN`). |
| `POST` | `/api/turnos` | Autenticado | Crea un turno en estado `PENDIENTE` validando que la mascota pertenezca al usuario. |
| `PATCH` | `/api/turnos/:id` | Dueño / `ADMIN` | Permite al cliente **cancelar** su turno, o al `ADMIN` cambiar a cualquier estado y guardar `notasVet`. |

---

## 🧭 Rutas del Frontend (SPA)

| Ruta | Vista | Nivel de Acceso | Función Principal |
| :--- | :--- | :--- | :--- |
| `/` | `HomePage` | Público | Presentación de la clínica y catálogo de servicios con precios y duración. |
| `/login` | `LoginPage` | Público | Inicio de sesión mediante email y contraseña. |
| `/registro` | `RegistroPage` | Público | Alta de nuevos clientes en la plataforma. |
| `/mascotas` | `MascotasPage` | Protegida (`JWT`) | Alta, consulta y baja de mascotas del usuario. |
| `/turnos` | `TurnosPage` | Protegida (`JWT`) | Solicitud de nuevos turnos, visualización de notas clínicas y cancelación. |
| `/admin` | `AdminPage` | Protegida (`ADMIN`) | Panel veterinario para confirmar, completar o cancelar turnos y cargar diagnósticos. |

---

## 🚀 Instalación y Puesta en Marcha

### Requisitos Previos
- **Node.js** `v18` o superior y **npm**.
- Una instancia de **PostgreSQL** activa (local o en la nube, como [Neon](https://neon.tech) o [Supabase](https://supabase.com)).

### 1. Clonar el repositorio
```bash
git clone https://github.com/RamiroFernandezzz/veterinaria-tp.git
cd veterinaria-tp
```

### 2. Configurar y levantar el Backend
```bash
cd backend
npm install
```

Crear un archivo `.env` dentro de la carpeta `backend/` con las siguientes variables de entorno:

```env
DATABASE_URL="postgresql://USUARIO:PASSWORD@localhost:5432/veterinaria?schema=public"
JWT_SECRET="clave_secreta_segura_para_firmar_tokens"
PORT=3000
FRONTEND_URL="http://localhost:5173"
```

Aplicar las migraciones de Prisma, poblar los datos iniciales e iniciar el servidor en modo desarrollo:

```bash
npx prisma migrate deploy
npm run seed
npm run dev
```
> El servidor backend quedará escuchando en `http://localhost:3000`.

### 3. Configurar y levantar el Frontend
Abrir una **nueva terminal** en la carpeta `frontend/`:

```bash
cd frontend
npm install
npm run dev
```

*(Opcional)* Si el backend corre en otra dirección o puerto, crear un archivo `frontend/.env` definiendo:
```env
VITE_API_URL="http://localhost:3000/api"
```

Abrir en el navegador **`http://localhost:5173`**.

---

## 🧪 Datos Iniciales y Credenciales de Prueba

Al ejecutar `npm run seed` en el backend se cargan automáticamente **4 servicios veterinarios iniciales** (*Consulta Clínica General*, *Vacunación y Desparasitación*, *Baño y Peluquería Canina/Felina* y *Análisis Clínicos y Laboratorio*) junto con una cuenta de **Veterinario Administrador**:

| Campo | Valor |
| :--- | :--- |
| **Nombre** | Dr. Fernandez Ramiro |
| **Email** | `vet@clinica.com` |
| **Contraseña** | `123456` |
| **Rol** | `ADMIN` |

---

## 📜 Scripts Disponibles

### Backend (`backend/package.json`)
| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor en modo desarrollo con recarga automática (`tsx watch src/index.ts`). |
| `npm run seed` | Ejecuta `src/seed.ts` para crear el usuario administrador y los servicios iniciales. |
| `npm run build` | Compila el código TypeScript a JavaScript en la carpeta `dist/`. |
| `npm start` | Ejecuta la versión compilada de producción (`node dist/index.js`). |

### Frontend (`frontend/package.json`)
| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo de Vite con HMR en `http://localhost:5173`. |
| `npm run build` | Verifica tipos con TypeScript y genera el bundle optimizado de producción en `dist/`. |
| `npm run preview` | Sirve localmente el build de producción para verificación previa al despliegue. |
| `npm run lint` | Analiza el código fuente con `oxlint`. |

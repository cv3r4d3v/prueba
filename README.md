# 🛍️ Sistema de Gestión de Productos

Una aplicación web completa para gestión de productos con autenticación JWT, desarrollada con **Angular 17** (frontend) y **Java Spring Boot** (backend).

## 📋 Descripción del Proyecto

Este sistema permite:
- ✅ **Registro e inicio de sesión** de usuarios
- ✅ **Gestión completa de productos** (crear, leer, actualizar, eliminar)
- ✅ **Autenticación segura** con tokens JWT
- ✅ **Interfaz moderna** y responsive
- ✅ **API REST** bien estructurada

## 🏗️ Arquitectura del Proyecto

```
prueba/
├── backend/          # API REST con Spring Boot
│   ├── src/
│   ├── pom.xml
│   └── README.md
├── frontend/         # Aplicación web Angular
│   ├── src/
│   ├── package.json
│   └── README.md
└── README.md        # Este archivo
```

## 🚀 Inicio Rápido (5 minutos)

### ⚡ Opción Rápida: Ejecutar Todo

Si ya tienes los requisitos instalados:

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/prueba.git
cd prueba

# 2. Iniciar backend (Terminal 1)
cd backend
mvn spring-boot:run

# 3. Iniciar frontend (Terminal 2 - nueva ventana)
cd frontend
npm install
npm start
```

**¡Listo!** Abre tu navegador en `http://localhost:4200`

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

### Para el Backend (Java)
- ☑️ **Java 17** o superior
- ☑️ **Maven 3.6** o superior

### Para el Frontend (Angular)
- ☑️ **Node.js 16** o superior
- ☑️ **npm** (incluido con Node.js)
- ☑️ **Google Chrome** o **Brave Browser**

### ✅ Verificar Instalación

```bash
# Verificar Java
java -version
# Debe mostrar: openjdk version "17.x.x" o superior

# Verificar Maven
mvn -version
# Debe mostrar: Apache Maven 3.x.x

# Verificar Node.js
node -v
# Debe mostrar: v16.x.x o superior

# Verificar npm
npm -v
# Debe mostrar: 8.x.x o superior
```

## 🔧 Instalación Paso a Paso

### 1️⃣ Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/prueba.git
cd prueba
```

### 2️⃣ Configurar el Backend

```bash
# Ir a la carpeta del backend
cd backend

# Compilar el proyecto
mvn clean compile

# Ejecutar tests (opcional)
mvn test

# Iniciar la aplicación
mvn spring-boot:run
```

**✅ El backend estará corriendo en:** `http://localhost:8080`

### 3️⃣ Configurar el Frontend

**Abrir una nueva terminal** y ejecutar:

```bash
# Ir a la carpeta del frontend (desde la raíz del proyecto)
cd frontend

# Instalar dependencias
npm install

# Iniciar la aplicación
npm start
```

**✅ El frontend estará corriendo en:** `http://localhost:4200`

## 🌐 Usar la Aplicación

### 1. Acceder a la Aplicación
- Abre tu navegador en: `http://localhost:4200`

### 2. Registrarse
- Haz clic en "Registrarse"
- Ingresa un nombre de usuario y contraseña
- Haz clic en "Registrar"

### 3. Iniciar Sesión
- Ingresa tus credenciales
- O usa el usuario de prueba: `admin` / `admin123`

### 4. Gestionar Productos
- **Ver productos**: Se muestran automáticamente
- **Crear producto**: Botón "Nuevo Producto"
- **Editar producto**: Ícono de edición en cada producto
- **Eliminar producto**: Ícono de papelera (con confirmación)

## 🧪 Ejecutar Tests

### Tests del Backend

```bash
cd backend
mvn test
```
**Resultado esperado:** `28 tests passing ✅`

### Tests del Frontend

```bash
cd frontend

# Con Brave Browser (recomendado)
npm run test:brave

# Con Chrome (alternativo)
npm test
```
**Resultado esperado:** `Cobertura 100% ✅`

## 🛠️ Configuración Avanzada

### Cambiar Puerto del Backend

Por defecto corre en puerto `8080`. Para cambiarlo:

1. Editar `backend/src/main/resources/application.properties`
2. Agregar: `server.port=9090`
3. Actualizar URLs en el frontend (`src/app/services/*.service.ts`)

### Cambiar Puerto del Frontend

```bash
# Iniciar en puerto específico
ng serve --port 4300
```

## 🗄️ Base de Datos

El backend usa **H2** (base de datos en memoria):

- **Consola H2**: `http://localhost:8080/h2-console`
- **JDBC URL**: `jdbc:h2:mem:testdb`
- **Usuario**: `sa`
- **Contraseña**: `password`

### Usuario de Prueba Incluido
- **Usuario**: `admin`
- **Contraseña**: `admin123`

## 📊 Endpoints de la API

### Autenticación
```http
POST /api/auth/register  # Registrar usuario
POST /api/auth/login     # Iniciar sesión
```

### Productos (requiere JWT)
```http
GET    /api/products     # Listar productos
GET    /api/products/{id} # Obtener producto
POST   /api/products     # Crear producto
PUT    /api/products/{id} # Actualizar producto
DELETE /api/products/{id} # Eliminar producto
```

## ❓ Solución de Problemas

### ❌ Error: "Puerto 8080 ya está en uso"

```bash
# Encontrar proceso usando el puerto
lsof -i :8080

# Terminar proceso (reemplazar PID)
kill -9 [PID]
```

### ❌ Error: "Cannot connect to backend"

1. Verificar que el backend esté corriendo: `http://localhost:8080`
2. Verificar consola del navegador para errores CORS
3. Reiniciar ambos servicios

### ❌ Error: "npm install fails"

```bash
# Limpiar cache y reinstalar
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### ❌ Tests fallan

```bash
# Backend
mvn clean test

# Frontend - verificar navegador
npm run check-brave
# Si no tienes Brave:
npm test
```

## 🚀 Despliegue en Producción

### Backend (JAR)
```bash
cd backend
mvn clean package
java -jar target/product-api-0.0.1-SNAPSHOT.jar
```

### Frontend (Build)
```bash
cd frontend
npm run build
# Los archivos están en dist/
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crear una rama: `git checkout -b feature/nueva-funcionalidad`
3. Commit cambios: `git commit -m 'Agregar nueva funcionalidad'`
4. Push a la rama: `git push origin feature/nueva-funcionalidad`
5. Abrir un Pull Request

## 📝 Tecnologías Utilizadas

### Backend
- **Java 17**
- **Spring Boot 3.1.5**
- **Spring Security** (JWT)
- **H2 Database**
- **Maven**

### Frontend
- **Angular 17**
- **TypeScript**
- **Bootstrap 5**
- **RxJS**
- **Font Awesome**



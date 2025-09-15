# Product API - Java 17 Spring Boot

API REST para gestión de productos con autenticación JWT y base de datos H2 en memoria.

## Características

- CRUD completo de productos
- Autenticación JWT
- Base de datos H2 en memoria
- Java 17 + Spring Boot 3.1.5

## Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión

### Productos (requiere autenticación)
- `GET /api/products` - Listar todos los productos
- `GET /api/products/{id}` - Obtener producto por ID
- `POST /api/products` - Crear producto
- `PUT /api/products/{id}` - Actualizar producto
- `DELETE /api/products/{id}` - Eliminar producto

## Uso

1. Ejecutar la aplicación:
```bash
mvn spring-boot:run
```

2. Registrar un usuario:
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'
# Respuesta: User registered successfully!
```

3. Iniciar sesión:
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'
# Respuesta: {"token":"eyJ...", "type":"Bearer", "username":"testuser"}
```

4. Usar el token en las peticiones:
```bash
curl -X GET http://localhost:8080/api/products \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
# Respuesta: Lista de productos en JSON
```

5. Crear un nuevo producto:
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name": "Monitor 4K", "description": "Monitor 4K 27 pulgadas", "price": 299.99, "stock": 8}'
```

## ✅ Estado de la Aplicación

**La aplicación está completamente funcional y probada:**
- ✅ Registro de usuarios funcionando
- ✅ Login con JWT funcionando
- ✅ CRUD de productos funcionando
- ✅ Autenticación JWT protegiendo endpoints
- ✅ Base de datos H2 con datos de prueba
- ✅ 28 tests unitarios pasando

## Base de datos H2

- Console: http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:mem:testdb`
- Username: `sa`
- Password: `password`

## Usuario de prueba

- Username: `admin`
- Password: `admin123`

## Tests

El proyecto incluye una suite completa de tests:

### Ejecutar todos los tests
```bash
mvn test
```

### Tipos de tests incluidos

#### Tests Unitarios
- **ProductServiceTest**: Tests del servicio de productos (8 tests)
- **JwtUtilsTest**: Tests de utilidades JWT (7 tests)

#### Tests de Controladores
- **ProductControllerTest**: Tests unitarios del controlador de productos (8 tests)
- **AuthControllerTest**: Tests unitarios del controlador de autenticación (5 tests)

### Cobertura de tests
Los tests cubren:
- ✅ **CRUD completo de productos** (servicio y controlador)
- ✅ **Autenticación y autorización** (login, registro, validación)
- ✅ **Validación de JWT tokens** (generación, validación, extracción)
- ✅ **Manejo de errores** (casos de error y excepciones)
- ✅ **Casos edge** (datos inválidos, recursos no encontrados)
- ✅ **Lógica de negocio** (validaciones y transformaciones)

**Total: 28 tests pasando** ✅

### Estado de los tests
```
Tests run: 28, Failures: 0, Errors: 0, Skipped: 0
BUILD SUCCESS
```

### Ver resultados
Los resultados de los tests se pueden ver en:
- Console output durante la ejecución
- Reportes en `target/surefire-reports/`

### Notas sobre los tests
- Los tests están implementados como **tests unitarios** usando Mockito
- Se enfocan en la lógica de negocio y comportamiento de los componentes
- Cubren todos los casos de éxito y error principales
- Son rápidos de ejecutar y no dependen de bases de datos externas
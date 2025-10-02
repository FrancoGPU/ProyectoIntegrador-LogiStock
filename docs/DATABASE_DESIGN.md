# Diseño de Base de Datos - LogiStock Solutions

## Tabla de Contenidos
1. [Resumen Ejecutivo](#resumen-ejecutivo)
2. [Diagrama Lógico](#diagrama-lógico)
3. [Diagrama de Arquitectura Física](#diagrama-de-arquitectura-física)
4. [Especificaciones de Colecciones](#especificaciones-de-colecciones)
5. [Índices y Optimización](#índices-y-optimización)
6. [Configuración Docker](#configuración-docker)

---

## Resumen Ejecutivo

LogiStock Solutions utiliza **MongoDB 7.0** como base de datos NoSQL para gestionar toda la información del sistema de logística. La base de datos está containerizada con Docker y configurada para alta disponibilidad y rendimiento.

### Características Principales:
- **Motor**: MongoDB 7.0 (NoSQL Document Database)
- **Autenticación**: Usuario/contraseña con roles específicos
- **Persistencia**: Volúmenes Docker para datos permanentes
- **Inicialización**: Scripts automáticos con datos de prueba
- **Puerto**: 27017 (estándar MongoDB)

---

## Diagrama Lógico

### Estructura de Colecciones y Relaciones

```
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│    CLIENTES     │       │    PRODUCTOS    │       │   PROVEEDORES   │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ • _id (PK)      │       │ • _id (PK)      │       │ • _id (PK)      │
│ • codigo (UK)   │◄──────┤ • codigo (UK)   │──────►│ • codigo (UK)   │
│ • nombre        │       │ • nombre        │       │ • nombre        │
│ • email         │       │ • descripcion   │       │ • email         │
│ • telefono      │       │ • categoria     │       │ • telefono      │
│ • direccion     │       │ • marca         │       │ • direccion     │
│ • ciudad        │       │ • modelo        │       │ • ciudad        │
│ • contacto      │       │ • precio        │       │ • contacto      │
│ • tipoCliente   │       │ • stock         │       │ • tipoProveedor │
│ • estado        │       │ • stockMinimo   │       │ • estado        │
│ • limiteCredito │       │ • stockMaximo   │       │ • categorias[]  │
│ • saldoActual   │       │ • estado        │       │ • calificacion  │
│ • isActive      │       │ • peso          │       │ • tiempoEntrega │
│ • createdAt     │       │ • dimensiones   │       │ • isActive      │
│ • updatedAt     │       │ • isActive      │       │ • createdAt     │
└─────────────────┘       │ • createdAt     │       │ • updatedAt     │
         │                │ • updatedAt     │       └─────────────────┘
         │                └─────────────────┘                │
         │                                                   │
         │                ┌─────────────────┐                │
         │                │     RUTAS       │                │
         │                ├─────────────────┤                │
         └────────────────┤ • _id (PK)      │────────────────┘
                          │ • codigo (UK)   │
                          │ • nombre        │
                          │ • descripcion   │
                          │ • origen        │
                          │ • destino       │
                          │ • paradas[]     │ ──┐
                          │ • distanciaKm   │   │
                          │ • tiempoEstim.  │   │
                          │ • estado        │   │
                          │ • prioridad     │   │
                          │ • vehiculo      │   │
                          │ • conductor     │   │
                          │ • costos        │   │
                          │ • fechas        │   │
                          │ • isActive      │   │
                          │ • createdAt     │   │
                          │ • updatedAt     │   │
                          └─────────────────┘   │
                                               │
                          ┌─────────────────┐   │
                          │   PARADAS       │◄──┘
                          │ (Embedded Doc)  │
                          ├─────────────────┤
                          │ • direccion     │
                          │ • cliente       │
                          │ • tiempoEstim.  │
                          │ • notas         │
                          │ • completada    │
                          │ • horaLlegada   │
                          │ • horaSalida    │
                          └─────────────────┘
```

### Tipos de Datos y Validaciones

| Campo | Tipo | Validación | Descripción |
|-------|------|------------|-------------|
| **CLIENTES** |
| codigo | String | Único, max 20 chars | Código identificador |
| tipoCliente | String | Enum: "Individual"\|"Empresa" | Tipo de cliente |
| estado | String | Enum: "Activo"\|"Inactivo"\|"Suspendido" | Estado actual |
| limiteCredito | Decimal | >= 0 | Límite de crédito |
| **PRODUCTOS** |
| codigo | String | Único, max 30 chars | Código de producto |
| unidadMedida | String | Enum: "kg"\|"litros"\|"unidades"\|"m2"\|"m3" | Unidad |
| estado | String | Enum: "Disponible"\|"Agotado"\|"Descontinuado" | Estado |
| stock | Integer | >= 0 | Cantidad disponible |
| **PROVEEDORES** |
| codigo | String | Único, max 20 chars | Código de proveedor |
| tipoProveedor | String | Enum: "Nacional"\|"Internacional" | Tipo |
| estado | String | Enum: "Activo"\|"Inactivo"\|"Bloqueado" | Estado |
| calificacion | Decimal | 0.0 - 5.0 | Calificación |
| **RUTAS** |
| codigo | String | Único, max 20 chars | Código de ruta |
| estado | String | Enum: "Planificada"\|"En Proceso"\|"Completada"\|"Suspendida"\|"Cancelada" | Estado |
| prioridad | String | Enum: "Baja"\|"Media"\|"Alta"\|"Urgente" | Prioridad |
| distanciaKm | Decimal | >= 0.1 | Distancia en km |

---

## Diagrama de Arquitectura Física

### Arquitectura de Contenedores Docker

```
                    ┌─────────────────────────────────────────────────┐
                    │              DOCKER HOST                        │
                    │                                                 │
┌──────────────────┬┴┬────────────────────────────────────────────────┴┬──────────────────┐
│   HOST SYSTEM    │ │              DOCKER ENVIRONMENT                 │   VOLUMES        │
│                  │ │                                                 │                  │
│  ┌─────────────┐ │ │  ┌───────────────┐  ┌──────────────────────┐   │  ┌─────────────┐ │
│  │   Docker    │ │ │  │   NGINX       │  │     ANGULAR 19       │   │  │ mongodb_data│ │
│  │   Engine    │ │ │  │  Proxy:80     │◄─┤   Frontend:4200      │   │  │   (Persist) │ │
│  │             │ │ │  │               │  │                      │   │  │             │ │
│  └─────────────┘ │ │  └───────┬───────┘  └──────────────────────┘   │  └─────────────┘ │
│                  │ │          │                    │                 │                  │
│  ┌─────────────┐ │ │          │ ┌──────────────────▼──────────────┐  │  ┌─────────────┐ │
│  │   Network   │ │ │          │ │      SPRING BOOT 3.2            │  │  │backend_data │ │
│  │ logistock-  │ │ │          └─┤       Backend:8080              │  │  │  (Persist)  │ │
│  │  network    │ │ │            │        Java 17                  │  │  │             │ │
│  │             │ │ │            └─────────────┬───────────────────┘  │  └─────────────┘ │
│  └─────────────┘ │ │                          │                      │                  │
└──────────────────┴─┴──────────────────────────┼──────────────────────┴──────────────────┘
                                                 │
                    ┌────────────────────────────▼────────────────────────────┐
                    │                MONGODB 7.0                             │
                    │               Container:27017                           │
                    │                                                         │
                    │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐     │
                    │  │  clientes   │  │  productos  │  │ proveedores │     │
                    │  │ Collection  │  │ Collection  │  │ Collection  │     │
                    │  │             │  │             │  │             │     │
                    │  │ Indexes:    │  │ Indexes:    │  │ Indexes:    │     │
                    │  │ • codigo    │  │ • codigo    │  │ • codigo    │     │
                    │  │ • estado    │  │ • categoria │  │ • estado    │     │
                    │  └─────────────┘  │ • estado    │  │ • tipo      │     │
                    │                   └─────────────┘  └─────────────┘     │
                    │  ┌─────────────┐                                       │
                    │  │    rutas    │  ┌─────────────────────────────────┐  │
                    │  │ Collection  │  │      AUTHENTICATION             │  │
                    │  │             │  │                                 │  │
                    │  │ Indexes:    │  │ Username: admin                 │  │
                    │  │ • codigo    │  │ Password: logistock123          │  │
                    │  │ • estado    │  │ Database: admin                 │  │
                    │  │ • prioridad │  │ Roles: readWrite, dbAdmin       │  │
                    │  └─────────────┘  └─────────────────────────────────┘  │
                    └─────────────────────────────────────────────────────────┘
```

### Flujo de Datos

```
┌─────────────┐    HTTP     ┌─────────────┐    HTTP     ┌─────────────┐    MongoDB   ┌─────────────┐
│   Browser   │ ────────►   │    Nginx    │ ────────►   │ Spring Boot │ ──────────► │   MongoDB   │
│             │    :80      │   Proxy     │    :8080    │   Backend   │    :27017   │  Database   │
│   Angular   │ ◄──────────  │             │ ◄──────────  │             │ ◄────────── │             │
│  Frontend   │   Static    │             │   REST API  │             │   Queries   │             │
└─────────────┘   Content   └─────────────┘   Response  └─────────────┘   Results   └─────────────┘
```

### Configuración de Red

| Servicio | Puerto Interno | Puerto Externo | Protocolo |
|----------|----------------|----------------|-----------|
| Nginx Proxy | 80 | 80 | HTTP |
| Angular Frontend | 4200 | 4200 | HTTP |
| Spring Boot Backend | 8080 | 8080 | HTTP |
| MongoDB Database | 27017 | 27017 | TCP |

### Volúmenes de Persistencia

| Volumen | Tipo | Propósito | Ubicación |
|---------|------|-----------|-----------|
| mongodb_data | Named Volume | Datos de MongoDB | /data/db |
| backend_data | Named Volume | Logs y archivos temporales | /app/data |

---

## Especificaciones de Colecciones

### 1. Colección: `clientes`

```javascript
{
  "_id": ObjectId("..."),
  "codigo": "CLI001",
  "nombre": "Empresa ABC S.A.",
  "email": "contacto@empresaabc.com",
  "telefono": "+54 11 1234-5678",
  "direccion": "Av. Corrientes 1234",
  "ciudad": "Buenos Aires",
  "codigoPostal": "C1043AAZ",
  "contacto": "Juan Pérez",
  "tipoCliente": "Empresa",
  "estado": "Activo",
  "limiteCredito": 50000.00,
  "saldoActual": 15000.00,
  "isActive": true,
  "createdAt": ISODate("2024-01-15T10:30:00Z"),
  "updatedAt": ISODate("2024-01-15T10:30:00Z")
}
```

**Validaciones:**
- `codigo`: Único, máximo 20 caracteres, obligatorio
- `nombre`: Máximo 100 caracteres, obligatorio
- `email`: Formato de email válido
- `tipoCliente`: Enum ["Individual", "Empresa"]
- `estado`: Enum ["Activo", "Inactivo", "Suspendido"]

### 2. Colección: `productos`

```javascript
{
  "_id": ObjectId("..."),
  "codigo": "PROD001",
  "nombre": "Producto Premium",
  "descripcion": "Descripción detallada del producto",
  "categoria": "Electrónicos",
  "marca": "TechBrand",
  "modelo": "Model-X1",
  "unidadMedida": "unidades",
  "precio": 299.99,
  "stock": 150,
  "stockMinimo": 20,
  "stockMaximo": 500,
  "ubicacionAlmacen": "A-01-15",
  "estado": "Disponible",
  "codigoBarras": "1234567890123",
  "peso": 0.5,
  "dimensiones": {
    "alto": 10.5,
    "ancho": 15.2,
    "largo": 20.0
  },
  "isActive": true,
  "createdAt": ISODate("2024-01-15T10:30:00Z"),
  "updatedAt": ISODate("2024-01-15T10:30:00Z")
}
```

**Validaciones:**
- `codigo`: Único, máximo 30 caracteres, obligatorio
- `precio`: Decimal positivo, obligatorio
- `stock`: Entero no negativo
- `unidadMedida`: Enum ["kg", "litros", "unidades", "m2", "m3"]
- `estado`: Enum ["Disponible", "Agotado", "Descontinuado"]

### 3. Colección: `proveedores`

```javascript
{
  "_id": ObjectId("..."),
  "codigo": "PROV001",
  "nombre": "Proveedor Confiable S.R.L.",
  "email": "ventas@proveedorconfiable.com",
  "telefono": "+54 11 9876-5432",
  "direccion": "Calle Industrial 456",
  "ciudad": "Córdoba",
  "codigoPostal": "X5000ABC",
  "contacto": "María González",
  "tipoProveedor": "Nacional",
  "estado": "Activo",
  "categorias": ["Electrónicos", "Herramientas"],
  "calificacion": 4.5,
  "tiempoEntregaDias": 7,
  "condicionesPago": "30 días",
  "isActive": true,
  "createdAt": ISODate("2024-01-15T10:30:00Z"),
  "updatedAt": ISODate("2024-01-15T10:30:00Z")
}
```

**Validaciones:**
- `codigo`: Único, máximo 20 caracteres, obligatorio
- `tipoProveedor`: Enum ["Nacional", "Internacional"]
- `estado`: Enum ["Activo", "Inactivo", "Bloqueado"]
- `calificacion`: Decimal entre 0.0 y 5.0

### 4. Colección: `rutas`

```javascript
{
  "_id": ObjectId("..."),
  "codigo": "RUTA001",
  "nombre": "Ruta Centro - Norte",
  "descripcion": "Ruta de distribución zona norte",
  "origen": "Depósito Central - Av. Industrial 123",
  "destino": "Centro de Distribución Norte - Ruta 9 Km 45",
  "paradas": [
    {
      "direccion": "Cliente ABC - Av. Libertador 567",
      "cliente": "Cliente ABC",
      "tiempoEstimadoMinutos": 30,
      "notas": "Entrega en horario de oficina",
      "completada": false,
      "horaLlegada": null,
      "horaSalida": null
    }
  ],
  "distanciaKm": 125.5,
  "tiempoEstimadoMinutos": 180,
  "estado": "Planificada",
  "prioridad": "Alta",
  "vehiculoAsignado": "Camión ABC-123",
  "conductorAsignado": "Carlos Rodriguez",
  "costoCombustible": 2500.00,
  "costoPeajes": 450.00,
  "otrosCostos": 200.00,
  "fechaPlanificada": ISODate("2024-01-16T08:00:00Z"),
  "fechaInicio": null,
  "fechaFinalizacion": null,
  "isActive": true,
  "observaciones": "Ruta prioritaria para cliente VIP",
  "createdAt": ISODate("2024-01-15T10:30:00Z"),
  "updatedAt": ISODate("2024-01-15T10:30:00Z")
}
```

**Validaciones:**
- `codigo`: Único, máximo 20 caracteres, obligatorio
- `estado`: Enum ["Planificada", "En Proceso", "Completada", "Suspendida", "Cancelada"]
- `prioridad`: Enum ["Baja", "Media", "Alta", "Urgente"]
- `distanciaKm`: Decimal positivo, mínimo 0.1

---

## Índices y Optimización

### Índices Definidos

```javascript
// Colección clientes
db.clientes.createIndex({ "codigo": 1 }, { unique: true })
db.clientes.createIndex({ "estado": 1 })
db.clientes.createIndex({ "tipoCliente": 1 })
db.clientes.createIndex({ "ciudad": 1 })

// Colección productos
db.productos.createIndex({ "codigo": 1 }, { unique: true })
db.productos.createIndex({ "categoria": 1 })
db.productos.createIndex({ "estado": 1 })
db.productos.createIndex({ "stock": 1 })

// Colección proveedores
db.proveedores.createIndex({ "codigo": 1 }, { unique: true })
db.proveedores.createIndex({ "estado": 1 })
db.proveedores.createIndex({ "tipoProveedor": 1 })
db.proveedores.createIndex({ "categorias": 1 })

// Colección rutas
db.rutas.createIndex({ "codigo": 1 }, { unique: true })
db.rutas.createIndex({ "estado": 1 })
db.rutas.createIndex({ "prioridad": 1 })
db.rutas.createIndex({ "fechaPlanificada": 1 })
```

### Optimizaciones Adicionales

1. **Índices Compuestos**:
   ```javascript
   db.productos.createIndex({ "categoria": 1, "estado": 1 })
   db.rutas.createIndex({ "estado": 1, "prioridad": 1, "fechaPlanificada": 1 })
   ```

2. **Índices de Texto**:
   ```javascript
   db.productos.createIndex({ 
     "nombre": "text", 
     "descripcion": "text" 
   })
   ```

3. **TTL para Logs** (si se implementan):
   ```javascript
   db.logs.createIndex(
     { "createdAt": 1 }, 
     { expireAfterSeconds: 2592000 } // 30 días
   )
   ```

---

## Configuración Docker

### docker-compose.yml (MongoDB)

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:7.0
    container_name: logistock-mongo
    restart: unless-stopped
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: logistock123
      MONGO_INITDB_DATABASE: logistock
    volumes:
      - mongodb_data:/data/db
      - ./.devcontainer/mongo-init.js:/docker-entrypoint-initdb.d/mongo-init.js:ro
    networks:
      - logistock-network

volumes:
  mongodb_data:
    driver: local

networks:
  logistock-network:
    driver: bridge
```

### Configuración de Conectividad

**Backend (application.properties)**:
```properties
# MongoDB Configuration
spring.data.mongodb.host=mongodb
spring.data.mongodb.port=27017
spring.data.mongodb.database=logistock
spring.data.mongodb.username=admin
spring.data.mongodb.password=logistock123
spring.data.mongodb.authentication-database=admin
```

**Frontend (environment.ts)**:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  useMockData: true,
  mongodbUrl: 'mongodb://admin:logistock123@localhost:27017/logistock'
};
```

### Consideraciones de Seguridad

1. **Autenticación**: Usuario y contraseña obligatorios
2. **Red Interna**: Comunicación entre contenedores por red Docker
3. **Volúmenes Persistentes**: Datos protegidos contra pérdida de contenedores
4. **Variables de Entorno**: Credenciales gestionadas por Docker Compose

### Escalabilidad

1. **Replica Set**: Configuración para alta disponibilidad
2. **Sharding**: Para distribución horizontal de datos
3. **Índices**: Optimización de consultas frecuentes
4. **Conexión Pool**: Gestión eficiente de conexiones desde Spring Boot

---

## Conclusiones

La arquitectura de base de datos de LogiStock Solutions está diseñada para:

- **Flexibilidad**: MongoDB permite esquemas dinámicos
- **Rendimiento**: Índices optimizados para consultas frecuentes
- **Escalabilidad**: Preparado para crecimiento horizontal
- **Mantenibilidad**: Estructura clara y documentada
- **Seguridad**: Autenticación y red interna protegida

Esta configuración proporciona una base sólida para el sistema de gestión logística, permitiendo operaciones eficientes en todas las áreas del negocio.
# 🎭 Sistema de Mockups - LogiStock Solutions

## Descripción

Este documento explica cómo funciona el sistema de mockups implementado para conectar el frontend Angular con el backend Java a través de datos simulados.

## ¿Qué son los Mockups?

Los mockups son datos y respuestas simuladas que imitan el comportamiento del backend real. Esto permite:

- ✅ **Desarrollo independiente** del frontend sin necesidad del backend
- ✅ **Testing rápido** de la interfaz de usuario
- ✅ **Prototipado ágil** de funcionalidades
- ✅ **Demostración** del sistema sin infraestructura completa

## Arquitectura del Sistema Mock

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND ANGULAR                        │
├─────────────────────────────────────────────────────────────┤
│  Componentes → Servicios Adapter → ApiService → HTTP       │
├─────────────────────────────────────────────────────────────┤
│                   MOCK INTERCEPTOR                         │
│              (Intercepta requests HTTP)                    │
├─────────────────────────────────────────────────────────────┤
│                     MOCK DATA                              │
│              (Datos simulados en TS)                       │
└─────────────────────────────────────────────────────────────┘
```

## Componentes del Sistema

### 1. **Mock Data** (`mock-data.ts`)
Contiene todos los datos simulados:
- 📊 **5 Clientes** con datos realistas
- 📦 **5 Productos** de inventario
- 🏪 **5 Proveedores** con calificaciones
- 🚚 **2 Rutas** de entrega activas
- 📈 **Dashboard** con métricas

### 2. **Mock Interceptor** (`mock.interceptor.ts`)
Intercepta las peticiones HTTP y devuelve datos mock:
- ✅ **GET /clientes** - Lista de clientes
- ✅ **GET /clientes/:id** - Cliente específico
- ✅ **POST /clientes** - Crear cliente
- ✅ **PUT /clientes/:id** - Actualizar cliente
- ✅ **DELETE /clientes/:id** - Eliminar cliente
- ✅ **GET /inventario** - Lista de productos
- ✅ **GET /proveedores** - Lista de proveedores
- ✅ **GET /rutas** - Lista de rutas
- ✅ **GET /dashboard** - Métricas del dashboard

### 3. **Servicios Adapter** (`*-adapter.service.ts`)
Adaptan las interfaces entre mock y backend real:
- 🔄 **Transformación de datos** entre formatos
- 🎯 **API unificada** para componentes
- 🛡️ **Validación** de datos
- 📊 **Cálculos** y estadísticas

## Configuración

### Habilitar/Deshabilitar Mocks

En `environment.ts`:
```typescript
export const environment = {
  features: {
    useMockData: true // ← Cambiar a false para usar backend real
  }
};
```

### Registro del Interceptor

En `app.config.ts`:
```typescript
// 🎭 Registrar interceptor mock solo en desarrollo
...(environment.features.useMockData ? [
  {
    provide: HTTP_INTERCEPTORS,
    useClass: MockInterceptor,
    multi: true
  }
] : [])
```

## Funcionalidades Implementadas

### 📋 **Gestión de Clientes**
- ✅ **Listar** todos los clientes
- ✅ **Crear** nuevo cliente
- ✅ **Editar** cliente existente
- ✅ **Eliminar** cliente
- ✅ **Estadísticas** en tiempo real
- ✅ **Validación** de formularios
- ✅ **Indicadores** de carga

### 📦 **Inventario** (Preparado)
- ✅ **Estructura** de datos
- ✅ **Endpoints** mock
- ⏳ **Componente** (pendiente)

### 🏪 **Proveedores** (Preparado)
- ✅ **Estructura** de datos
- ✅ **Endpoints** mock
- ⏳ **Componente** (pendiente)

### 🚚 **Rutas** (Preparado)
- ✅ **Estructura** de datos
- ✅ **Endpoints** mock
- ⏳ **Componente** (pendiente)

### 📊 **Dashboard** (Preparado)
- ✅ **Estructura** de datos
- ✅ **Endpoints** mock
- ⏳ **Componente** (pendiente)

## Datos Mock Incluidos

### Clientes
- **Corporación ABC S.A.C.** (VIP) - S/ 125,450 ventas anuales
- **Distribuidora XYZ EIRL** (Premium) - S/ 75,200 ventas anuales
- **Comercial DEF S.R.L.** (Estándar) - S/ 35,800 ventas anuales
- **Empresa GHI S.A.** (Premium) - S/ 89,300 ventas anuales
- **Negocio JKL EIRL** (Estándar) - S/ 22,100 ventas anuales

### Productos
- **Laptop Dell XPS 13** - Stock: 25 unidades
- **Monitor Samsung 24"** - Stock: 5 unidades (Bajo)
- **Teclado Logitech MX Keys** - Stock: 45 unidades
- **Impresora HP LaserJet** - Stock: 12 unidades
- **iPad Air 64GB** - Stock: 8 unidades

### Rutas Activas
- **Ruta Lima Norte** - En curso (José Quispe)
- **Ruta Lima Sur** - Planificada (María López)

## Testing del Sistema

### Cómo Probar

1. **Iniciar el servidor de desarrollo:**
   ```bash
   ng serve
   ```

2. **Navegar a Clientes:**
   ```
   http://localhost:4200/clientes
   ```

3. **Verificar en Console:**
   - Abrir DevTools (F12)
   - Ver mensajes del interceptor: `🎭 Mock Interceptor`
   - Ver datos cargados: `✅ Clientes cargados desde mock`

4. **Probar Funcionalidades:**
   - ✅ **Crear** nuevo cliente
   - ✅ **Editar** cliente existente
   - ✅ **Eliminar** cliente
   - ✅ **Ver estadísticas** actualizarse

### Indicadores Visuales

- 🎭 **Título de página** indica "Mock Data"
- ⏳ **Indicador de carga** simula latencia de red
- ✅ **Mensajes de éxito** confirman operaciones
- ❌ **Mensajes de error** para validaciones

## Migración a Backend Real

### Pasos para Conectar Backend Real

1. **Configurar environment:**
   ```typescript
   useMockData: false
   ```

2. **Verificar URLs del backend:**
   ```typescript
   apiUrl: 'http://localhost:8080/api'
   ```

3. **Ajustar servicios adapter** si es necesario

4. **Probar endpoints** del backend Java

### Compatibilidad

Los servicios adapter están diseñados para trabajar tanto con mocks como con el backend real, facilitando la transición.

## Beneficios del Enfoque

1. **🚀 Desarrollo Ágil:** Frontend independiente del backend
2. **🧪 Testing Fácil:** Datos consistentes para pruebas
3. **👥 Demostración:** Mostrar funcionalidad sin infraestructura
4. **🔄 Flexibilidad:** Cambio fácil entre mock y real
5. **📈 Prototipado:** Validar UX antes del backend

## Próximos Pasos

1. ✅ **Conectar Dashboard** con datos mock
2. ✅ **Implementar Inventario** con mock
3. ✅ **Implementar Proveedores** con mock
4. ✅ **Implementar Rutas** con mock
5. 🔄 **Migrar a backend real** cuando esté listo

---

*Documento generado para el Proyecto Integrador - Sistemas Software*  
*Sistema Mock implementado: Octubre 2025*
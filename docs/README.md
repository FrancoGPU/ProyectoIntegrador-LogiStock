# 📚 Documentación - LogiStock Solutions

Bienvenido a la documentación completa del proyecto LogiStock Solutions. Aquí encontrarás toda la información técnica, guías de implementación y documentación del sistema.

## 📋 Índice de Documentos

### 🏗️ **Arquitectura y Desarrollo**

- **[Sistema de Mockups](MOCKUPS_SYSTEM.md)** 🎭  
  Guía completa del sistema de datos simulados para desarrollo frontend

- **[Plan de Backend](BACKEND_PLAN.md)** ⚙️  
  Especificación técnica y arquitectura del backend Java Spring Boot

- **[Resumen de Migración](MIGRATION_SUMMARY.md)** 🔄  
  Documentación del proceso de migración y actualizaciones del sistema

### 🗺️ **Funcionalidades Específicas**

- **[Guía de Mapas Híbridos](HYBRID_MAPS_GUIDE.md)** 🗺️  
  Implementación de mapas con OpenStreetMap y Google Maps

- **[Plan de Optimización de Rutas](ROUTE_OPTIMIZATION_PLAN.md)** 🚚  
  Algoritmos y estrategias para optimización de rutas de entrega

### 🎨 **Diseño y Alternativas**

- **[Alternativas de Solución](alternativas-solucion/)** 🔀  
  Documentación de las 3 alternativas de implementación desarrolladas

---

## 🚀 Inicio Rápido

### Para Desarrolladores

1. **Configurar el entorno:**
   ```bash
   npm install
   cd backend-java && mvn install
   ```

2. **Ejecutar con mockups:**
   ```bash
   npm start
   ```

3. **Conectar backend real:**
   - Cambiar `useMockData: false` en `environment.ts`
   - Iniciar backend: `cd backend-java && mvn spring-boot:run`

### Para Evaluadores

1. **Ver demostración con mockups:**
   - Ejecutar `npm start`
   - Navegar a `http://localhost:4200/clientes`
   - Probar funcionalidades CRUD

2. **Revisar documentación:**
   - Leer [Sistema de Mockups](MOCKUPS_SYSTEM.md) para entender la implementación
   - Revisar [Alternativas de Solución](alternativas-solucion/) para las 3 opciones

---

## 📊 Estado del Proyecto

### ✅ Completado
- 🎭 **Sistema de mockups** funcional
- 📱 **Frontend Angular** con componente de clientes
- ⚙️ **Backend Spring Boot** estructurado
- 📋 **Gestión de clientes** CRUD completo
- 📚 **Documentación** técnica

### 🚧 En Desarrollo
- 📦 **Módulo de inventario**
- 🏪 **Gestión de proveedores**
- 🚚 **Sistema de rutas**
- 📊 **Dashboard principal**

### 📅 Por Implementar
- 🔐 **Sistema de autenticación**
- 📈 **Reportes avanzados**
- 🔔 **Sistema de notificaciones**
- 📱 **App móvil**

---

## 🔧 Tecnologías Utilizadas

### Frontend
- **Angular 19** - Framework principal
- **TypeScript** - Lenguaje de desarrollo
- **RxJS** - Manejo de observables
- **CSS3** - Estilos y diseño

### Backend
- **Java 17** - Lenguaje de programación
- **Spring Boot 3.2** - Framework de aplicación
- **MongoDB** - Base de datos
- **Maven** - Gestión de dependencias

### Herramientas
- **Docker** - Containerización
- **Git** - Control de versiones
- **VS Code** - Editor de código
- **Postman** - Testing de API

---

## 🤝 Contribuir

### Estructura de Archivos
```
docs/
├── MOCKUPS_SYSTEM.md         # Sistema de datos simulados
├── BACKEND_PLAN.md           # Arquitectura del backend
├── HYBRID_MAPS_GUIDE.md      # Implementación de mapas
├── ROUTE_OPTIMIZATION_PLAN.md # Optimización de rutas
├── MIGRATION_SUMMARY.md      # Historial de cambios
└── alternativas-solucion/    # Alternativas de implementación
```

### Convenciones
- 📝 **Documentos en Markdown** con emojis para claridad
- 🏷️ **Títulos descriptivos** y estructura clara
- 💡 **Ejemplos de código** en bloques de código
- 🔗 **Enlaces internos** entre documentos relacionados

---

## 📞 Soporte

Para preguntas sobre la documentación o el proyecto:

- **Revisar** la documentación específica del módulo
- **Consultar** el [Sistema de Mockups](MOCKUPS_SYSTEM.md) para desarrollo
- **Verificar** las [Alternativas de Solución](alternativas-solucion/) para opciones

---

*Documentación actualizada: Octubre 2025*  
*Proyecto Integrador - Sistemas Software*  
*Universidad: Facultad de Ingeniería - Sistemas e Informática*
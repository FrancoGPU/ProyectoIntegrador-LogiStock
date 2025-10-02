import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { 
  MOCK_CLIENTES, 
  MOCK_PRODUCTOS, 
  MOCK_PROVEEDORES, 
  MOCK_RUTAS, 
  MOCK_DASHBOARD,
  Cliente,
  Producto,
  Proveedor,
  Ruta,
  DashboardData
} from './mock-data';

@Injectable()
export class MockInterceptor implements HttpInterceptor {
  private readonly baseUrl = 'http://localhost:8080/api';

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<any> {
    // Solo interceptar si estamos en modo desarrollo y la URL es del API
    if (!req.url.startsWith(this.baseUrl)) {
      return next.handle(req);
    }

    console.log('🎭 Mock Interceptor - Interceptando:', req.method, req.url);

    // Extraer la ruta sin el baseUrl
    const apiPath = req.url.replace(this.baseUrl, '');
    
    // Simular delay de red
    const simulateDelay = Math.random() * 1000 + 500; // 500-1500ms

    // Rutear según el endpoint
    return this.handleMockRequest(req, apiPath).pipe(
      delay(simulateDelay)
    );
  }

  private handleMockRequest(req: HttpRequest<any>, path: string): Observable<any> {
    console.log('🔍 Procesando ruta mock:', path);

    try {
      // === DASHBOARD ===
      if (path === '/dashboard' && req.method === 'GET') {
        return this.createSuccessResponse(MOCK_DASHBOARD);
      }

      // === CLIENTES ===
      if (path.startsWith('/clientes')) {
        return this.handleClientesRequests(req, path);
      }

      // === PRODUCTOS/INVENTARIO ===
      if (path.startsWith('/inventario') || path.startsWith('/productos')) {
        return this.handleProductosRequests(req, path);
      }

      // === PROVEEDORES ===
      if (path.startsWith('/proveedores')) {
        return this.handleProveedoresRequests(req, path);
      }

      // === RUTAS ===
      if (path.startsWith('/rutas')) {
        return this.handleRutasRequests(req, path);
      }

      // Endpoint no encontrado
      console.warn('⚠️ Endpoint mock no implementado:', path);
      return this.createErrorResponse(404, `Endpoint no encontrado: ${path}`);

    } catch (error) {
      console.error('❌ Error en mock interceptor:', error);
      return this.createErrorResponse(500, 'Error interno del servidor mock');
    }
  }

  // === HANDLERS ESPECÍFICOS ===

  private handleClientesRequests(req: HttpRequest<any>, path: string): Observable<any> {
    const segments = path.split('/').filter(s => s);
    
    switch (req.method) {
      case 'GET':
        if (segments.length === 1) {
          // GET /clientes - Listar todos
          return this.createSuccessResponse(MOCK_CLIENTES, {
            current: 1,
            pages: 1,
            total: MOCK_CLIENTES.length,
            hasNext: false,
            hasPrev: false
          });
        } else if (segments.length === 2) {
          // GET /clientes/:id - Obtener por ID
          const id = segments[1];
          const cliente = MOCK_CLIENTES.find(c => c.id === id);
          return cliente 
            ? this.createSuccessResponse(cliente)
            : this.createErrorResponse(404, 'Cliente no encontrado');
        }
        break;

      case 'POST':
        // POST /clientes - Crear nuevo
        const nuevoCliente: Cliente = {
          id: Date.now().toString(),
          ...req.body,
          fechaRegistro: new Date().toISOString().split('T')[0],
          ventasAnuales: 0,
          pedidosTotal: 0,
          ultimaCompra: '',
          estado: 'Activo'
        };
        MOCK_CLIENTES.push(nuevoCliente);
        return this.createSuccessResponse(nuevoCliente, undefined, 'Cliente creado exitosamente');

      case 'PUT':
        // PUT /clientes/:id - Actualizar
        const idToUpdate = segments[1];
        const index = MOCK_CLIENTES.findIndex(c => c.id === idToUpdate);
        if (index >= 0) {
          MOCK_CLIENTES[index] = { ...MOCK_CLIENTES[index], ...req.body };
          return this.createSuccessResponse(MOCK_CLIENTES[index], undefined, 'Cliente actualizado exitosamente');
        }
        return this.createErrorResponse(404, 'Cliente no encontrado');

      case 'DELETE':
        // DELETE /clientes/:id - Eliminar
        const idToDelete = segments[1];
        const deleteIndex = MOCK_CLIENTES.findIndex(c => c.id === idToDelete);
        if (deleteIndex >= 0) {
          MOCK_CLIENTES.splice(deleteIndex, 1);
          return this.createSuccessResponse(null, undefined, 'Cliente eliminado exitosamente');
        }
        return this.createErrorResponse(404, 'Cliente no encontrado');
    }

    return this.createErrorResponse(405, 'Método no permitido');
  }

  private handleProductosRequests(req: HttpRequest<any>, path: string): Observable<any> {
    const segments = path.split('/').filter(s => s);
    
    switch (req.method) {
      case 'GET':
        if (segments.length === 1) {
          // GET /inventario o /productos - Listar todos
          return this.createSuccessResponse(MOCK_PRODUCTOS, {
            current: 1,
            pages: 1,
            total: MOCK_PRODUCTOS.length,
            hasNext: false,
            hasPrev: false
          });
        } else if (segments.length === 2) {
          // GET /inventario/:id - Obtener por ID
          const id = segments[1];
          const producto = MOCK_PRODUCTOS.find(p => p.id === id);
          return producto 
            ? this.createSuccessResponse(producto)
            : this.createErrorResponse(404, 'Producto no encontrado');
        }
        break;

      case 'POST':
        // POST /inventario - Crear nuevo producto
        const nuevoProducto: Producto = {
          id: `prod-${Date.now()}`,
          ...req.body,
          fechaCreacion: new Date().toISOString().split('T')[0],
          estado: 'Disponible'
        };
        MOCK_PRODUCTOS.push(nuevoProducto);
        return this.createSuccessResponse(nuevoProducto, undefined, 'Producto creado exitosamente');

      case 'PUT':
        // PUT /inventario/:id - Actualizar producto
        const idToUpdate = segments[1];
        const index = MOCK_PRODUCTOS.findIndex(p => p.id === idToUpdate);
        if (index >= 0) {
          MOCK_PRODUCTOS[index] = { ...MOCK_PRODUCTOS[index], ...req.body };
          return this.createSuccessResponse(MOCK_PRODUCTOS[index], undefined, 'Producto actualizado exitosamente');
        }
        return this.createErrorResponse(404, 'Producto no encontrado');
    }

    return this.createErrorResponse(405, 'Método no permitido');
  }

  private handleProveedoresRequests(req: HttpRequest<any>, path: string): Observable<any> {
    const segments = path.split('/').filter(s => s);
    
    switch (req.method) {
      case 'GET':
        if (segments.length === 1) {
          return this.createSuccessResponse(MOCK_PROVEEDORES, {
            current: 1,
            pages: 1,
            total: MOCK_PROVEEDORES.length,
            hasNext: false,
            hasPrev: false
          });
        } else if (segments.length === 2) {
          const id = segments[1];
          const proveedor = MOCK_PROVEEDORES.find(p => p.id === id);
          return proveedor 
            ? this.createSuccessResponse(proveedor)
            : this.createErrorResponse(404, 'Proveedor no encontrado');
        }
        break;

      case 'POST':
        const nuevoProveedor: Proveedor = {
          id: `prov-${Date.now()}`,
          ...req.body,
          fechaRegistro: new Date().toISOString().split('T')[0],
          calificacion: 0,
          productos: [],
          estado: 'Activo'
        };
        MOCK_PROVEEDORES.push(nuevoProveedor);
        return this.createSuccessResponse(nuevoProveedor, undefined, 'Proveedor creado exitosamente');
    }

    return this.createErrorResponse(405, 'Método no permitido');
  }

  private handleRutasRequests(req: HttpRequest<any>, path: string): Observable<any> {
    const segments = path.split('/').filter(s => s);
    
    switch (req.method) {
      case 'GET':
        if (segments.length === 1) {
          return this.createSuccessResponse(MOCK_RUTAS, {
            current: 1,
            pages: 1,
            total: MOCK_RUTAS.length,
            hasNext: false,
            hasPrev: false
          });
        } else if (segments.length === 2) {
          const id = segments[1];
          const ruta = MOCK_RUTAS.find(r => r.id === id);
          return ruta 
            ? this.createSuccessResponse(ruta)
            : this.createErrorResponse(404, 'Ruta no encontrada');
        } else if (segments[1] === 'optimizar') {
          // GET /rutas/optimizar - Optimizar rutas
          return this.createSuccessResponse({
            rutasOptimizadas: MOCK_RUTAS.length,
            tiempoAhorrado: 45,
            costoAhorrado: 125.50,
            eficiencia: 92.5
          }, undefined, 'Rutas optimizadas exitosamente');
        }
        break;

      case 'POST':
        if (segments[1] === 'crear') {
          // POST /rutas/crear - Crear nueva ruta
          const nuevaRuta: Ruta = {
            id: `ruta-${Date.now()}`,
            ...req.body,
            fechaCreacion: new Date().toISOString().split('T')[0],
            estado: 'Planificada'
          };
          MOCK_RUTAS.push(nuevaRuta);
          return this.createSuccessResponse(nuevaRuta, undefined, 'Ruta creada exitosamente');
        }
        break;
    }

    return this.createErrorResponse(405, 'Método no permitido');
  }

  // === MÉTODOS AUXILIARES ===

  private createSuccessResponse(data: any, pagination?: any, message?: string): Observable<HttpResponse<any>> {
    const response = {
      success: true,
      data: data,
      message: message || 'Operación exitosa',
      ...(pagination && { pagination })
    };
    
    console.log('✅ Mock Response:', response);
    
    return of(new HttpResponse({
      status: 200,
      body: response
    }));
  }

  private createErrorResponse(status: number, message: string): Observable<never> {
    console.error('❌ Mock Error:', status, message);
    
    return throwError(() => new HttpErrorResponse({
      status: status,
      error: {
        success: false,
        error: message
      }
    }));
  }
}
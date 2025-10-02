import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from './api.service';
import { Cliente as ClienteMock } from '../mocks/mock-data';

// Interfaz unificada de Cliente compatible con mock y backend
export interface ClienteUnificado {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  tipoCliente: 'VIP' | 'Premium' | 'Estándar';
  fechaRegistro: string;
  ventasAnuales: number;
  pedidosTotal: number;
  ultimaCompra: string;
  estado: 'Activo' | 'Inactivo';
  // Campos adicionales opcionales
  apellido?: string;
  empresa?: string;
  codigoPostal?: string;
  pais?: string;
  creditoDisponible?: number;
  descuentoAplicable?: number;
  notas?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClientesAdapterService {

  constructor(private apiService: ApiService) {}

  /**
   * Obtener todos los clientes (compatible con mocks)
   */
  getClientes(): Observable<ClienteUnificado[]> {
    return this.apiService.get<any>('clientes').pipe(
      map(response => {
        // Si viene de mock interceptor
        if (response.success && response.data) {
          return this.adaptClientesFromMock(response.data);
        }
        // Si viene directamente del backend
        return this.adaptClientesFromBackend(response);
      })
    );
  }

  /**
   * Obtener cliente por ID
   */
  getClienteById(id: string): Observable<ClienteUnificado> {
    return this.apiService.get<any>(`clientes/${id}`).pipe(
      map(response => {
        if (response.success && response.data) {
          return this.adaptClienteFromMock(response.data);
        }
        return this.adaptClienteFromBackend(response);
      })
    );
  }

  /**
   * Crear nuevo cliente
   */
  createCliente(cliente: Partial<ClienteUnificado>): Observable<ClienteUnificado> {
    const clienteForApi = this.prepareClienteForApi(cliente);
    return this.apiService.post<any>('clientes', clienteForApi).pipe(
      map(response => {
        if (response.success && response.data) {
          return this.adaptClienteFromMock(response.data);
        }
        return this.adaptClienteFromBackend(response);
      })
    );
  }

  /**
   * Actualizar cliente
   */
  updateCliente(id: string, cliente: Partial<ClienteUnificado>): Observable<ClienteUnificado> {
    const clienteForApi = this.prepareClienteForApi(cliente);
    return this.apiService.put<any>(`clientes/${id}`, clienteForApi).pipe(
      map(response => {
        if (response.success && response.data) {
          return this.adaptClienteFromMock(response.data);
        }
        return this.adaptClienteFromBackend(response);
      })
    );
  }

  /**
   * Eliminar cliente
   */
  deleteCliente(id: string): Observable<{ success: boolean; message: string }> {
    return this.apiService.delete<any>(`clientes/${id}`).pipe(
      map(response => {
        if (response.success) {
          return { success: true, message: response.message };
        }
        return { success: false, message: 'Error al eliminar cliente' };
      })
    );
  }

  // === MÉTODOS DE ADAPTACIÓN ===

  /**
   * Adaptar array de clientes desde mock
   */
  private adaptClientesFromMock(clientes: ClienteMock[]): ClienteUnificado[] {
    return clientes.map(cliente => this.adaptClienteFromMock(cliente));
  }

  /**
   * Adaptar cliente individual desde mock
   */
  private adaptClienteFromMock(cliente: ClienteMock): ClienteUnificado {
    return {
      id: cliente.id,
      nombre: cliente.nombre,
      email: cliente.email,
      telefono: cliente.telefono,
      direccion: cliente.direccion,
      ciudad: cliente.ciudad,
      tipoCliente: cliente.tipoCliente,
      fechaRegistro: cliente.fechaRegistro,
      ventasAnuales: cliente.ventasAnuales,
      pedidosTotal: cliente.pedidosTotal,
      ultimaCompra: cliente.ultimaCompra,
      estado: cliente.estado
    };
  }

  /**
   * Adaptar clientes desde backend real
   */
  private adaptClientesFromBackend(clientes: any[]): ClienteUnificado[] {
    return clientes.map(cliente => this.adaptClienteFromBackend(cliente));
  }

  /**
   * Adaptar cliente individual desde backend real
   */
  private adaptClienteFromBackend(cliente: any): ClienteUnificado {
    return {
      id: cliente._id || cliente.id,
      nombre: `${cliente.nombre} ${cliente.apellido || ''}`.trim(),
      email: cliente.email,
      telefono: cliente.telefono,
      direccion: cliente.direccion,
      ciudad: cliente.ciudad,
      tipoCliente: this.mapTipoCliente(cliente.tipoCliente),
      fechaRegistro: cliente.fechaRegistro,
      ventasAnuales: cliente.totalCompras || 0,
      pedidosTotal: cliente.pedidosTotal || 0,
      ultimaCompra: cliente.ultimaCompra || '',
      estado: cliente.estado === 'activo' ? 'Activo' : 'Inactivo',
      // Campos adicionales
      apellido: cliente.apellido,
      empresa: cliente.empresa,
      codigoPostal: cliente.codigoPostal,
      pais: cliente.pais,
      creditoDisponible: cliente.creditoDisponible,
      descuentoAplicable: cliente.descuentoAplicable,
      notas: cliente.notas
    };
  }

  /**
   * Preparar cliente para envío al API
   */
  private prepareClienteForApi(cliente: Partial<ClienteUnificado>): any {
    return {
      nombre: cliente.nombre,
      apellido: cliente.apellido || '',
      email: cliente.email,
      telefono: cliente.telefono,
      empresa: cliente.empresa || '',
      direccion: cliente.direccion,
      ciudad: cliente.ciudad,
      codigoPostal: cliente.codigoPostal || '',
      pais: cliente.pais || 'Perú',
      tipoCliente: this.mapTipoClienteToBackend(cliente.tipoCliente || 'Estándar'),
      estado: cliente.estado === 'Activo' ? 'activo' : 'inactivo',
      creditoDisponible: cliente.creditoDisponible || 0,
      descuentoAplicable: cliente.descuentoAplicable || 0,
      notas: cliente.notas || '',
      metodoPagoPreferido: 'efectivo'
    };
  }

  /**
   * Mapear tipo de cliente desde backend
   */
  private mapTipoCliente(tipoBackend: string): 'VIP' | 'Premium' | 'Estándar' {
    const mapping: { [key: string]: 'VIP' | 'Premium' | 'Estándar' } = {
      'corporativo': 'VIP',
      'premium': 'Premium',
      'regular': 'Estándar'
    };
    return mapping[tipoBackend] || 'Estándar';
  }

  /**
   * Mapear tipo de cliente hacia backend
   */
  private mapTipoClienteToBackend(tipoFrontend: string): string {
    const mapping: { [key: string]: string } = {
      'VIP': 'corporativo',
      'Premium': 'premium',
      'Estándar': 'regular'
    };
    return mapping[tipoFrontend] || 'regular';
  }

  // === MÉTODOS AUXILIARES ===

  /**
   * Obtener estadísticas básicas de clientes
   */
  getEstadisticas(): Observable<{
    total: number;
    activos: number;
    vip: number;
    premium: number;
    estandar: number;
  }> {
    return this.getClientes().pipe(
      map(clientes => ({
        total: clientes.length,
        activos: clientes.filter(c => c.estado === 'Activo').length,
        vip: clientes.filter(c => c.tipoCliente === 'VIP').length,
        premium: clientes.filter(c => c.tipoCliente === 'Premium').length,
        estandar: clientes.filter(c => c.tipoCliente === 'Estándar').length
      }))
    );
  }

  /**
   * Buscar clientes por texto
   */
  buscarClientes(termino: string): Observable<ClienteUnificado[]> {
    return this.getClientes().pipe(
      map(clientes => 
        clientes.filter(cliente =>
          cliente.nombre.toLowerCase().includes(termino.toLowerCase()) ||
          cliente.email.toLowerCase().includes(termino.toLowerCase()) ||
          cliente.telefono.includes(termino)
        )
      )
    );
  }

  /**
   * Filtrar clientes por tipo
   */
  filtrarPorTipo(tipo: 'VIP' | 'Premium' | 'Estándar' | 'Todos'): Observable<ClienteUnificado[]> {
    return this.getClientes().pipe(
      map(clientes => {
        if (tipo === 'Todos') return clientes;
        return clientes.filter(cliente => cliente.tipoCliente === tipo);
      })
    );
  }

  /**
   * Formatear cliente para mostrar
   */
  formatearClienteParaMostrar(cliente: ClienteUnificado): string {
    return `${cliente.nombre} (${cliente.tipoCliente}) - ${cliente.ciudad}`;
  }

  /**
   * Obtener color para tipo de cliente
   */
  obtenerColorTipo(tipo: string): string {
    const colores: { [key: string]: string } = {
      'VIP': '#dc3545', // Rojo
      'Premium': '#ffc107', // Amarillo
      'Estándar': '#6c757d' // Gris
    };
    return colores[tipo] || '#6c757d';
  }

  /**
   * Obtener icono para tipo de cliente
   */
  obtenerIconoTipo(tipo: string): string {
    const iconos: { [key: string]: string } = {
      'VIP': '👑',
      'Premium': '⭐',
      'Estándar': '👤'
    };
    return iconos[tipo] || '👤';
  }
}
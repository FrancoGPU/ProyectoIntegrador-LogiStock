import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ClientesAdapterService, ClienteUnificado } from '../services/clientes-adapter.service';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes.component.html',
  styleUrl: './clientes.component.css'
})
export class ClientesComponent implements OnInit {
  // Estado del componente
  mostrarFormulario = false;
  clienteEditando: ClienteUnificado | null = null;
  cargando = false;
  error = '';
  
  // Cliente temporal para el formulario
  clienteTemp: Partial<ClienteUnificado> = {
    nombre: '',
    email: '',
    telefono: '',
    direccion: '',
    ciudad: '',
    tipoCliente: 'Estándar',
    estado: 'Activo'
  };

  // Datos
  clientes: ClienteUnificado[] = [];
  estadisticas = {
    total: 0,
    activos: 0,
    vip: 0,
    premium: 0,
    estandar: 0
  };

  constructor(private clientesService: ClientesAdapterService) {}

  ngOnInit() {
    this.cargarClientes();
    this.cargarEstadisticas();
  }

  // === MÉTODOS DE CARGA ===

  cargarClientes() {
    this.cargando = true;
    this.error = '';
    
    this.clientesService.getClientes().subscribe({
      next: (clientes) => {
        this.clientes = clientes;
        this.cargando = false;
        console.log('✅ Clientes cargados desde mock:', clientes);
      },
      error: (error) => {
        this.error = 'Error al cargar clientes: ' + error.message;
        this.cargando = false;
        console.error('❌ Error cargando clientes:', error);
      }
    });
  }

  cargarEstadisticas() {
    this.clientesService.getEstadisticas().subscribe({
      next: (stats) => {
        this.estadisticas = stats;
        console.log('📊 Estadísticas cargadas:', stats);
      },
      error: (error) => {
        console.error('❌ Error cargando estadísticas:', error);
      }
    });
  }

  // === MÉTODOS DEL FORMULARIO ===

  toggleFormulario() {
    this.mostrarFormulario = !this.mostrarFormulario;
    if (!this.mostrarFormulario) {
      this.cancelarEdicion();
    }
  }

  guardarCliente() {
    if (!this.validarCliente()) {
      return;
    }

    this.cargando = true;

    if (this.clienteEditando) {
      // Actualizar cliente existente
      this.clientesService.updateCliente(this.clienteEditando.id, this.clienteTemp).subscribe({
        next: (clienteActualizado) => {
          const index = this.clientes.findIndex(c => c.id === this.clienteEditando!.id);
          if (index !== -1) {
            this.clientes[index] = clienteActualizado;
          }
          this.completarGuardado();
          console.log('✅ Cliente actualizado:', clienteActualizado);
        },
        error: (error) => {
          this.error = 'Error al actualizar cliente: ' + error.message;
          this.cargando = false;
        }
      });
    } else {
      // Crear nuevo cliente
      this.clientesService.createCliente(this.clienteTemp).subscribe({
        next: (nuevoCliente) => {
          this.clientes.unshift(nuevoCliente); // Agregar al inicio
          this.completarGuardado();
          this.cargarEstadisticas(); // Actualizar estadísticas
          console.log('✅ Cliente creado:', nuevoCliente);
        },
        error: (error) => {
          this.error = 'Error al crear cliente: ' + error.message;
          this.cargando = false;
        }
      });
    }
  }

  editarCliente(cliente: ClienteUnificado) {
    this.clienteEditando = cliente;
    this.clienteTemp = { ...cliente };
    this.mostrarFormulario = true;
  }

  eliminarCliente(cliente: ClienteUnificado) {
    if (confirm(`¿Está seguro de eliminar al cliente "${cliente.nombre}"?`)) {
      this.cargando = true;
      
      this.clientesService.deleteCliente(cliente.id).subscribe({
        next: (response) => {
          this.clientes = this.clientes.filter(c => c.id !== cliente.id);
          this.cargarEstadisticas(); // Actualizar estadísticas
          this.cargando = false;
          console.log('✅ Cliente eliminado:', response.message);
        },
        error: (error) => {
          this.error = 'Error al eliminar cliente: ' + error.message;
          this.cargando = false;
        }
      });
    }
  }

  cancelarEdicion() {
    this.clienteEditando = null;
    this.clienteTemp = {
      nombre: '',
      email: '',
      telefono: '',
      direccion: '',
      ciudad: '',
      tipoCliente: 'Estándar',
      estado: 'Activo'
    };
    this.error = '';
  }

  // === MÉTODOS AUXILIARES ===

  private validarCliente(): boolean {
    if (!this.clienteTemp.nombre?.trim()) {
      this.error = 'El nombre es requerido';
      return false;
    }
    if (!this.clienteTemp.email?.trim()) {
      this.error = 'El email es requerido';
      return false;
    }
    if (!this.clienteTemp.telefono?.trim()) {
      this.error = 'El teléfono es requerido';
      return false;
    }
    if (!this.clienteTemp.direccion?.trim()) {
      this.error = 'La dirección es requerida';
      return false;
    }
    if (!this.clienteTemp.ciudad?.trim()) {
      this.error = 'La ciudad es requerida';
      return false;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.clienteTemp.email)) {
      this.error = 'El formato del email no es válido';
      return false;
    }

    this.error = '';
    return true;
  }

  private completarGuardado() {
    this.cancelarEdicion();
    this.mostrarFormulario = false;
    this.cargando = false;
  }

  // === MÉTODOS DE UTILIDAD ===

  obtenerColorTipo(tipo: string): string {
    return this.clientesService.obtenerColorTipo(tipo);
  }

  obtenerIconoTipo(tipo: string): string {
    return this.clientesService.obtenerIconoTipo(tipo);
  }

  contarPorCategoria(categoria: 'VIP' | 'Premium' | 'Estándar'): number {
    return this.clientes.filter(c => c.tipoCliente === categoria).length;
  }

  formatearVentas(cantidad: number): string {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN'
    }).format(cantidad);
  }

  formatearFecha(fecha: string): string {
    return new Date(fecha).toLocaleDateString('es-PE');
  }

  esFechaReciente(fecha: string): boolean {
    const fechaCliente = new Date(fecha);
    const hoy = new Date();
    const diferenciaDias = Math.floor((hoy.getTime() - fechaCliente.getTime()) / (1000 * 3600 * 24));
    return diferenciaDias <= 30; // Último mes
  }

  // === MÉTODO PARA TESTING ===
  
  recargarDatos() {
    this.cargarClientes();
    this.cargarEstadisticas();
  }

  // === MÉTODO TRACKBY PARA PERFORMANCE ===
  
  trackByClienteId(index: number, cliente: ClienteUnificado): string {
    return cliente.id;
  }
}

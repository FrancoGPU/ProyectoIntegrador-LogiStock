// Datos mock para el sistema LogiStock
export interface Cliente {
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
}

export interface Producto {
  id: string;
  sku: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  precio: number;
  stockActual: number;
  stockMinimo: number;
  proveedor: string;
  ubicacion: string;
  fechaCreacion: string;
  estado: 'Disponible' | 'Agotado' | 'Descontinuado';
}

export interface Proveedor {
  id: string;
  nombre: string;
  contacto: string;
  email: string;
  telefono: string;
  direccion: string;
  calificacion: number;
  productos: string[];
  fechaRegistro: string;
  estado: 'Activo' | 'Inactivo';
}

export interface Ruta {
  id: string;
  nombre: string;
  conductor: string;
  vehiculo: string;
  fechaCreacion: string;
  estado: 'Planificada' | 'En Curso' | 'Completada' | 'Cancelada';
  paradas: Parada[];
  distanciaTotal: number;
  tiempoEstimado: number;
  costoEstimado: number;
}

export interface Parada {
  id: string;
  clienteId: string;
  cliente: string;
  direccion: string;
  coordenadas: { lat: number; lng: number };
  horaEstimada: string;
  horaReal?: string;
  productos: ProductoPedido[];
  estado: 'Pendiente' | 'En Camino' | 'Entregado' | 'Fallido';
}

export interface ProductoPedido {
  productoId: string;
  nombre: string;
  cantidad: number;
  precio: number;
}

export interface DashboardData {
  ventasHoy: number;
  pedidosPendientes: number;
  rutasActivas: number;
  inventarioBajo: number;
  ventasMes: number;
  clientesActivos: number;
  eficienciaEntrega: number;
  satisfaccionCliente: number;
}

export const MOCK_CLIENTES: Cliente[] = [
  {
    id: '1',
    nombre: 'Corporación ABC S.A.C.',
    email: 'contacto@abc.com.pe',
    telefono: '+51 1 234-5678',
    direccion: 'Av. Javier Prado Este 123',
    ciudad: 'Lima',
    tipoCliente: 'VIP',
    fechaRegistro: '2023-01-15',
    ventasAnuales: 125450,
    pedidosTotal: 47,
    ultimaCompra: '2024-09-28',
    estado: 'Activo'
  },
  {
    id: '2',
    nombre: 'Distribuidora XYZ EIRL',
    email: 'ventas@xyz.com.pe',
    telefono: '+51 1 987-6543',
    direccion: 'Jr. Lampa 456',
    ciudad: 'Lima',
    tipoCliente: 'Premium',
    fechaRegistro: '2023-03-22',
    ventasAnuales: 75200,
    pedidosTotal: 32,
    ultimaCompra: '2024-09-25',
    estado: 'Activo'
  },
  {
    id: '3',
    nombre: 'Comercial DEF S.R.L.',
    email: 'info@def.com.pe',
    telefono: '+51 1 555-0123',
    direccion: 'Av. Brasil 789',
    ciudad: 'Lima',
    tipoCliente: 'Estándar',
    fechaRegistro: '2023-06-10',
    ventasAnuales: 35800,
    pedidosTotal: 18,
    ultimaCompra: '2024-09-20',
    estado: 'Activo'
  },
  {
    id: '4',
    nombre: 'Empresa GHI S.A.',
    email: 'compras@ghi.com.pe',
    telefono: '+51 1 444-9876',
    direccion: 'Ca. Los Olivos 321',
    ciudad: 'Lima',
    tipoCliente: 'Premium',
    fechaRegistro: '2023-08-05',
    ventasAnuales: 89300,
    pedidosTotal: 28,
    ultimaCompra: '2024-09-30',
    estado: 'Activo'
  },
  {
    id: '5',
    nombre: 'Negocio JKL EIRL',
    email: 'gerencia@jkl.com.pe',
    telefono: '+51 1 333-7890',
    direccion: 'Av. Arequipa 654',
    ciudad: 'Lima',
    tipoCliente: 'Estándar',
    fechaRegistro: '2023-09-18',
    ventasAnuales: 22100,
    pedidosTotal: 12,
    ultimaCompra: '2024-09-15',
    estado: 'Inactivo'
  }
];

export const MOCK_PRODUCTOS: Producto[] = [
  {
    id: 'prod-001',
    sku: 'LAP-DELL-XPS13',
    nombre: 'Laptop Dell XPS 13',
    descripcion: 'Laptop ultrabook Dell XPS 13 con procesador Intel i7',
    categoria: 'Electrónicos',
    precio: 4500.00,
    stockActual: 25,
    stockMinimo: 10,
    proveedor: 'Dell Technologies',
    ubicacion: 'A-01-05',
    fechaCreacion: '2024-01-15',
    estado: 'Disponible'
  },
  {
    id: 'prod-002',
    sku: 'MON-SAM-24',
    nombre: 'Monitor Samsung 24"',
    descripcion: 'Monitor Samsung 24 pulgadas Full HD',
    categoria: 'Electrónicos',
    precio: 890.00,
    stockActual: 5,
    stockMinimo: 15,
    proveedor: 'Samsung',
    ubicacion: 'B-02-10',
    fechaCreacion: '2024-02-20',
    estado: 'Agotado'
  },
  {
    id: 'prod-003',
    sku: 'TEC-LOG-MX',
    nombre: 'Teclado Logitech MX Keys',
    descripcion: 'Teclado inalámbrico Logitech MX Keys',
    categoria: 'Accesorios',
    precio: 320.00,
    stockActual: 45,
    stockMinimo: 20,
    proveedor: 'Logitech',
    ubicacion: 'C-03-15',
    fechaCreacion: '2024-03-10',
    estado: 'Disponible'
  },
  {
    id: 'prod-004',
    sku: 'IMP-HP-LASER',
    nombre: 'Impresora HP LaserJet',
    descripcion: 'Impresora láser HP LaserJet Pro M404n',
    categoria: 'Impresoras',
    precio: 1250.00,
    stockActual: 12,
    stockMinimo: 8,
    proveedor: 'HP Inc.',
    ubicacion: 'D-04-20',
    fechaCreacion: '2024-04-05',
    estado: 'Disponible'
  },
  {
    id: 'prod-005',
    sku: 'TAB-IPAD-AIR',
    nombre: 'iPad Air 64GB',
    descripcion: 'Tablet Apple iPad Air 64GB WiFi',
    categoria: 'Tablets',
    precio: 2200.00,
    stockActual: 8,
    stockMinimo: 12,
    proveedor: 'Apple',
    ubicacion: 'A-05-25',
    fechaCreacion: '2024-05-12',
    estado: 'Disponible'
  }
];

export const MOCK_PROVEEDORES: Proveedor[] = [
  {
    id: 'prov-001',
    nombre: 'Dell Technologies Perú',
    contacto: 'Juan Carlos Mendoza',
    email: 'ventas.pe@dell.com',
    telefono: '+51 1 610-7000',
    direccion: 'Av. El Derby 254, Santiago de Surco',
    calificacion: 4.8,
    productos: ['prod-001'],
    fechaRegistro: '2023-01-10',
    estado: 'Activo'
  },
  {
    id: 'prov-002',
    nombre: 'Samsung Electronics',
    contacto: 'María Elena Vargas',
    email: 'b2b@samsung.com.pe',
    telefono: '+51 1 411-1000',
    direccion: 'Av. Caminos del Inca 257, Santiago de Surco',
    calificacion: 4.6,
    productos: ['prod-002'],
    fechaRegistro: '2023-02-15',
    estado: 'Activo'
  },
  {
    id: 'prov-003',
    nombre: 'Logitech Perú',
    contacto: 'Carlos Alberto Ríos',
    email: 'distribuidores@logitech.com',
    telefono: '+51 1 700-5000',
    direccion: 'Av. Javier Prado Este 492, San Isidro',
    calificacion: 4.7,
    productos: ['prod-003'],
    fechaRegistro: '2023-03-05',
    estado: 'Activo'
  },
  {
    id: 'prov-004',
    nombre: 'HP Inc. Perú',
    contacto: 'Ana Patricia Silva',
    email: 'canal.peru@hp.com',
    telefono: '+51 1 513-8000',
    direccion: 'Av. República de Panamá 3591, San Isidro',
    calificacion: 4.5,
    productos: ['prod-004'],
    fechaRegistro: '2023-04-01',
    estado: 'Activo'
  },
  {
    id: 'prov-005',
    nombre: 'Apple Perú Distribuidor',
    contacto: 'Roberto Martín Flores',
    email: 'business@apple.com.pe',
    telefono: '+51 1 620-3000',
    direccion: 'Av. Larco 1301, Miraflores',
    calificacion: 4.9,
    productos: ['prod-005'],
    fechaRegistro: '2023-05-08',
    estado: 'Activo'
  }
];

export const MOCK_RUTAS: Ruta[] = [
  {
    id: 'ruta-001',
    nombre: 'Ruta Lima Norte - Mañana',
    conductor: 'José Manuel Quispe',
    vehiculo: 'VOLVO-001 (ABC-123)',
    fechaCreacion: '2024-10-02',
    estado: 'En Curso',
    distanciaTotal: 45.2,
    tiempoEstimado: 180, // minutos
    costoEstimado: 180.50,
    paradas: [
      {
        id: 'parada-001',
        clienteId: '1',
        cliente: 'Corporación ABC S.A.C.',
        direccion: 'Av. Javier Prado Este 123',
        coordenadas: { lat: -12.0864, lng: -77.0364 },
        horaEstimada: '09:30',
        horaReal: '09:35',
        estado: 'Entregado',
        productos: [
          { productoId: 'prod-001', nombre: 'Laptop Dell XPS 13', cantidad: 2, precio: 4500.00 },
          { productoId: 'prod-003', nombre: 'Teclado Logitech MX Keys', cantidad: 2, precio: 320.00 }
        ]
      },
      {
        id: 'parada-002',
        clienteId: '2',
        cliente: 'Distribuidora XYZ EIRL',
        direccion: 'Jr. Lampa 456',
        coordenadas: { lat: -12.0464, lng: -77.0428 },
        horaEstimada: '10:45',
        estado: 'En Camino',
        productos: [
          { productoId: 'prod-004', nombre: 'Impresora HP LaserJet', cantidad: 1, precio: 1250.00 }
        ]
      }
    ]
  },
  {
    id: 'ruta-002',
    nombre: 'Ruta Lima Sur - Tarde',
    conductor: 'María Carmen López',
    vehiculo: 'ISUZU-002 (DEF-456)',
    fechaCreacion: '2024-10-02',
    estado: 'Planificada',
    distanciaTotal: 38.7,
    tiempoEstimado: 150,
    costoEstimado: 155.20,
    paradas: [
      {
        id: 'parada-003',
        clienteId: '3',
        cliente: 'Comercial DEF S.R.L.',
        direccion: 'Av. Brasil 789',
        coordenadas: { lat: -12.0731, lng: -77.0609 },
        horaEstimada: '14:00',
        estado: 'Pendiente',
        productos: [
          { productoId: 'prod-002', nombre: 'Monitor Samsung 24"', cantidad: 3, precio: 890.00 },
          { productoId: 'prod-005', nombre: 'iPad Air 64GB', cantidad: 1, precio: 2200.00 }
        ]
      }
    ]
  }
];

export const MOCK_DASHBOARD: DashboardData = {
  ventasHoy: 18750.00,
  pedidosPendientes: 12,
  rutasActivas: 3,
  inventarioBajo: 5,
  ventasMes: 425600.00,
  clientesActivos: 47,
  eficienciaEntrega: 94.5,
  satisfaccionCliente: 4.7
};
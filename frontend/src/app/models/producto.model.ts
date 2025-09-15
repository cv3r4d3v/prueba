export interface Producto {
  id?: number;
  name: string;
  description: string;
  price: number;
  stock: number;
}

// Interfaz para el frontend (mapeo)
export interface ProductoUI {
  id?: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria?: string;
  stock: number;
  fechaCreacion?: Date;
  activo?: boolean;
}
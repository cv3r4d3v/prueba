import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Producto, ProductoUI } from '../models/producto.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private apiUrl = 'http://localhost:8080/api/products';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // Mapear de API a UI
  private mapToUI(producto: Producto): ProductoUI {
    return {
      id: producto.id,
      nombre: producto.name,
      descripcion: producto.description,
      precio: producto.price,
      stock: producto.stock,
      categoria: 'General', // Valor por defecto ya que la API no tiene categoría
      activo: true
    };
  }

  // Mapear de UI a API
  private mapToAPI(productoUI: ProductoUI): Producto {
    return {
      id: productoUI.id,
      name: productoUI.nombre,
      description: productoUI.descripcion,
      price: productoUI.precio,
      stock: productoUI.stock
    };
  }

  // Obtener todos los productos
  getProductos(): Observable<ProductoUI[]> {
    return this.http.get<Producto[]>(this.apiUrl, { headers: this.getHeaders() })
      .pipe(
        map(productos => productos.map(p => this.mapToUI(p)))
      );
  }

  // Obtener producto por ID
  getProducto(id: number): Observable<ProductoUI> {
    return this.http.get<Producto>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() })
      .pipe(
        map(producto => this.mapToUI(producto))
      );
  }

  // Crear nuevo producto
  createProducto(productoUI: ProductoUI): Observable<ProductoUI> {
    const producto = this.mapToAPI(productoUI);
    return this.http.post<Producto>(this.apiUrl, producto, { headers: this.getHeaders() })
      .pipe(
        map(p => this.mapToUI(p))
      );
  }

  // Actualizar producto
  updateProducto(id: number, productoUI: ProductoUI): Observable<ProductoUI> {
    const producto = this.mapToAPI(productoUI);
    return this.http.put<Producto>(`${this.apiUrl}/${id}`, producto, { headers: this.getHeaders() })
      .pipe(
        map(p => this.mapToUI(p))
      );
  }

  // Eliminar producto
  deleteProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}
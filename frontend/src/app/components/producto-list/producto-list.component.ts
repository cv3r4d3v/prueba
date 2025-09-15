import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { ProductoUI } from '../../models/producto.model';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-producto-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2>Lista de Productos</h2>
        <a routerLink="/productos/nuevo" class="btn btn-primary">
          Nuevo Producto
        </a>
      </div>

      <div class="row" *ngIf="productos.length > 0; else noProductos">
        <div class="col-md-4 mb-3" *ngFor="let producto of productos">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">{{ producto.nombre }}</h5>
              <p class="card-text">{{ producto.descripcion }}</p>
              <p class="card-text">
                <small class="text-muted">Categoría: {{ producto.categoria }}</small>
              </p>
              <p class="card-text">
                <strong>Precio: {{ producto.precio | currency }}</strong>
              </p>
              <p class="card-text">
                <span class="badge" [ngClass]="producto.stock > 0 ? 'bg-success' : 'bg-danger'">
                  Stock: {{ producto.stock }}
                </span>
              </p>
              <div class="btn-group" role="group">
                <a [routerLink]="['/productos', producto.id]" class="btn btn-info btn-sm">Ver</a>
                <a [routerLink]="['/productos', producto.id, 'editar']" class="btn btn-warning btn-sm">Editar</a>
                <button (click)="mostrarConfirmacionEliminar(producto)" class="btn btn-danger btn-sm">Eliminar</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ng-template #noProductos>
        <div class="alert alert-info text-center">
          <h4>No hay productos disponibles</h4>
          <p>Comienza agregando tu primer producto.</p>
          <a routerLink="/productos/nuevo" class="btn btn-primary">Agregar Producto</a>
        </div>
      </ng-template>
    </div>

    <!-- Modal de confirmación para eliminar -->
    <div class="modal fade" id="deleteModal" tabindex="-1" *ngIf="productoAEliminar">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Confirmar eliminación</h5>
            <button type="button" class="btn-close" (click)="cancelarEliminacion()"></button>
          </div>
          <div class="modal-body">
            <p>¿Estás seguro de que quieres eliminar el producto <strong>{{ productoAEliminar.nombre }}</strong>?</p>
            <p class="text-muted">Esta acción no se puede deshacer.</p>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" (click)="cancelarEliminacion()">Cancelar</button>
            <button type="button" class="btn btn-danger" (click)="confirmarEliminacion()" [disabled]="eliminando">
              <span *ngIf="eliminando" class="spinner-border spinner-border-sm me-2"></span>
              {{ eliminando ? 'Eliminando...' : 'Eliminar' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProductoListComponent implements OnInit {
  productos: ProductoUI[] = [];
  productoAEliminar: ProductoUI | null = null;
  eliminando = false;

  constructor(
    private productoService: ProductoService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productoService.getProductos().subscribe({
      next: (productos) => {
        this.productos = productos;
      },
      error: (error) => {
        console.error('Error al cargar productos:', error);
        this.notificationService.error('Error al cargar los productos. Verifica tu conexión.');
      }
    });
  }

  mostrarConfirmacionEliminar(producto: ProductoUI): void {
    this.productoAEliminar = producto;
    // Mostrar modal usando Bootstrap
    const modal = document.getElementById('deleteModal');
    if (modal) {
      modal.classList.add('show');
      modal.style.display = 'block';
      document.body.classList.add('modal-open');
    }
  }

  cancelarEliminacion(): void {
    this.productoAEliminar = null;
    this.eliminando = false;
    // Ocultar modal
    const modal = document.getElementById('deleteModal');
    if (modal) {
      modal.classList.remove('show');
      modal.style.display = 'none';
      document.body.classList.remove('modal-open');
    }
  }

  confirmarEliminacion(): void {
    if (this.productoAEliminar && this.productoAEliminar.id) {
      this.eliminando = true;
      this.productoService.deleteProducto(this.productoAEliminar.id).subscribe({
        next: () => {
          this.notificationService.success('Producto eliminado exitosamente');
          this.cargarProductos();
          this.cancelarEliminacion();
        },
        error: (error) => {
          console.error('Error al eliminar producto:', error);
          this.notificationService.error('Error al eliminar el producto');
          this.eliminando = false;
        }
      });
    }
  }
}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { ProductoUI } from '../../models/producto.model';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-producto-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="row justify-content-center" *ngIf="producto; else loading">
        <div class="col-md-8">
          <div class="card">
            <div class="card-header d-flex justify-content-between align-items-center">
              <h3>{{ producto.nombre }}</h3>
              <span class="badge" [class]="producto.activo ? 'bg-success' : 'bg-secondary'">
                {{ producto.activo ? 'Activo' : 'Inactivo' }}
              </span>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-6">
                  <h5>Información General</h5>
                  <p><strong>Descripción:</strong></p>
                  <p class="text-muted">{{ producto.descripcion }}</p>
                  
                  <p><strong>Categoría:</strong> 
                    <span class="badge bg-info">{{ producto.categoria }}</span>
                  </p>
                  
                  <p><strong>Precio:</strong> 
                    <span class="h4 text-success">\${{ producto.precio }}</span>
                  </p>
                </div>
                
                <div class="col-md-6">
                  <h5>Inventario</h5>
                  <p><strong>Stock disponible:</strong></p>
                  <div class="mb-3">
                    <span class="badge fs-6" [class]="getStockBadgeClass()">
                      {{ producto.stock }} unidades
                    </span>
                  </div>
                  
                  <p *ngIf="producto.fechaCreacion">
                    <strong>Fecha de creación:</strong><br>
                    <small class="text-muted">{{ producto.fechaCreacion | date:'dd/MM/yyyy HH:mm' }}</small>
                  </p>
                </div>
              </div>
              
              <hr>
              
              <div class="d-flex justify-content-between">
                <button class="btn btn-secondary" (click)="volver()">
                  <i class="fas fa-arrow-left"></i> Volver
                </button>
                <div>
                  <a [routerLink]="['/productos', producto.id, 'editar']" class="btn btn-warning me-2">
                    <i class="fas fa-edit"></i> Editar
                  </a>
                  <button class="btn btn-danger" (click)="mostrarConfirmacionEliminar()">
                    <i class="fas fa-trash"></i> Eliminar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ng-template #loading>
        <div class="text-center">
          <div class="spinner-border" role="status">
            <span class="visually-hidden">Cargando...</span>
          </div>
          <p class="mt-2">Cargando producto...</p>
        </div>
      </ng-template>

      <!-- Modal de confirmación para eliminar -->
      <div class="modal fade" id="deleteModal" tabindex="-1" *ngIf="mostrarModal">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Confirmar eliminación</h5>
              <button type="button" class="btn-close" (click)="cancelarEliminacion()"></button>
            </div>
            <div class="modal-body">
              <p>¿Estás seguro de que quieres eliminar el producto <strong>{{ producto?.nombre }}</strong>?</p>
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
    </div>
  `
})
export class ProductoDetailComponent implements OnInit {
  producto?: ProductoUI;
  mostrarModal = false;
  eliminando = false;

  constructor(
    private productoService: ProductoService,
    private route: ActivatedRoute,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.cargarProducto(+id);
    }
  }

  cargarProducto(id: number): void {
    this.productoService.getProducto(id).subscribe({
      next: (producto) => {
        this.producto = producto;
      },
      error: (error) => {
        console.error('Error al cargar producto:', error);
        this.notificationService.error('Error al cargar el producto');
        this.volver();
      }
    });
  }

  getStockBadgeClass(): string {
    if (!this.producto) return 'bg-secondary';
    
    if (this.producto.stock === 0) return 'bg-danger';
    if (this.producto.stock < 10) return 'bg-warning';
    return 'bg-success';
  }

  mostrarConfirmacionEliminar(): void {
    this.mostrarModal = true;
    // Mostrar modal usando Bootstrap
    const modal = document.getElementById('deleteModal');
    if (modal) {
      modal.classList.add('show');
      modal.style.display = 'block';
      document.body.classList.add('modal-open');
    }
  }

  cancelarEliminacion(): void {
    this.mostrarModal = false;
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
    if (this.producto && this.producto.id) {
      this.eliminando = true;
      this.productoService.deleteProducto(this.producto.id).subscribe({
        next: () => {
          this.notificationService.success('Producto eliminado exitosamente');
          this.cancelarEliminacion();
          this.volver();
        },
        error: (error) => {
          console.error('Error al eliminar producto:', error);
          this.notificationService.error('Error al eliminar el producto');
          this.eliminando = false;
        }
      });
    }
  }

  volver(): void {
    window.history.back();
  }
}
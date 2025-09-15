import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { ProductoUI } from '../../models/producto.model';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container mt-4">
      <div class="row justify-content-center">
        <div class="col-md-8">
          <div class="card">
            <div class="card-header">
              <h3>{{ isEditMode ? 'Editar Producto' : 'Nuevo Producto' }}</h3>
            </div>
            <div class="card-body">
              <form [formGroup]="productoForm" (ngSubmit)="onSubmit()">
                <div class="mb-3">
                  <label for="nombre" class="form-label">Nombre *</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    id="nombre" 
                    formControlName="nombre"
                    [class.is-invalid]="productoForm.get('nombre')?.invalid && productoForm.get('nombre')?.touched">
                  <div class="invalid-feedback" *ngIf="productoForm.get('nombre')?.invalid && productoForm.get('nombre')?.touched">
                    El nombre es requerido
                  </div>
                </div>

                <div class="mb-3">
                  <label for="descripcion" class="form-label">Descripción *</label>
                  <textarea 
                    class="form-control" 
                    id="descripcion" 
                    rows="3" 
                    formControlName="descripcion"
                    [class.is-invalid]="productoForm.get('descripcion')?.invalid && productoForm.get('descripcion')?.touched">
                  </textarea>
                  <div class="invalid-feedback" *ngIf="productoForm.get('descripcion')?.invalid && productoForm.get('descripcion')?.touched">
                    La descripción es requerida
                  </div>
                </div>

                <div class="row">
                  <div class="col-md-6">
                    <div class="mb-3">
                      <label for="precio" class="form-label">Precio *</label>
                      <input 
                        type="number" 
                        class="form-control" 
                        id="precio" 
                        step="0.01"
                        formControlName="precio"
                        [class.is-invalid]="productoForm.get('precio')?.invalid && productoForm.get('precio')?.touched">
                      <div class="invalid-feedback" *ngIf="productoForm.get('precio')?.invalid && productoForm.get('precio')?.touched">
                        El precio debe ser mayor a 0
                      </div>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="mb-3">
                      <label for="stock" class="form-label">Stock *</label>
                      <input 
                        type="number" 
                        class="form-control" 
                        id="stock" 
                        formControlName="stock"
                        [class.is-invalid]="productoForm.get('stock')?.invalid && productoForm.get('stock')?.touched">
                      <div class="invalid-feedback" *ngIf="productoForm.get('stock')?.invalid && productoForm.get('stock')?.touched">
                        El stock debe ser mayor o igual a 0
                      </div>
                    </div>
                  </div>
                </div>



                <div class="d-flex justify-content-between">
                  <button type="button" class="btn btn-secondary" (click)="volver()">
                    Cancelar
                  </button>
                  <button type="submit" class="btn btn-primary" [disabled]="productoForm.invalid">
                    {{ isEditMode ? 'Actualizar' : 'Crear' }} Producto
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProductoFormComponent implements OnInit {
  productoForm: FormGroup;
  isEditMode = false;
  productoId?: number;

  constructor(
    private fb: FormBuilder,
    private productoService: ProductoService,
    private router: Router,
    private route: ActivatedRoute,
    private notificationService: NotificationService
  ) {
    this.productoForm = this.fb.group({
      nombre: ['', [Validators.required]],
      descripcion: ['', [Validators.required]],
      precio: [0, [Validators.required, Validators.min(0.01)]],
      stock: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.productoId = +id;
      this.cargarProducto();
    }
  }

  cargarProducto(): void {
    if (this.productoId) {
      this.productoService.getProducto(this.productoId).subscribe({
        next: (producto) => {
          this.productoForm.patchValue(producto);
        },
        error: (error) => {
          console.error('Error al cargar producto:', error);
          this.notificationService.error('Error al cargar el producto');
          this.volver();
        }
      });
    }
  }

  onSubmit(): void {
    if (this.productoForm.valid) {
      const producto: ProductoUI = this.productoForm.value;

      if (this.isEditMode && this.productoId) {
        this.productoService.updateProducto(this.productoId, producto).subscribe({
          next: () => {
            this.notificationService.success('Producto actualizado exitosamente');
            this.volver();
          },
          error: (error) => {
            console.error('Error al actualizar producto:', error);
            this.notificationService.error('Error al actualizar el producto');
          }
        });
      } else {
        this.productoService.createProducto(producto).subscribe({
          next: () => {
            this.notificationService.success('Producto creado exitosamente');
            this.volver();
          },
          error: (error) => {
            console.error('Error al crear producto:', error);
            this.notificationService.error('Error al crear el producto');
          }
        });
      }
    }
  }

  volver(): void {
    this.router.navigate(['/productos']);
  }
}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule, Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { User } from './models/auth.model';
import { NotificationComponent } from './components/notification/notification.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule, NotificationComponent],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary" *ngIf="currentUser">
      <div class="container">
        <a class="navbar-brand" routerLink="/productos">
          <i class="fas fa-box"></i> Gestión de Productos
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <a class="nav-link" routerLink="/productos" routerLinkActive="active">
                <i class="fas fa-list"></i> Productos
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/productos/nuevo" routerLinkActive="active">
                <i class="fas fa-plus"></i> Nuevo Producto
              </a>
            </li>
          </ul>
          <ul class="navbar-nav">
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown">
                <i class="fas fa-user"></i> {{ currentUser.username }}
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#" (click)="logout()">
                  <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
                </a></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <main>
      <router-outlet></router-outlet>
    </main>

    <app-notification></app-notification>

    <footer class="bg-light text-center text-muted py-3 mt-5" *ngIf="currentUser">
      <div class="container">
        <p>&copy; 2024 Gestión de Productos. Desarrollado con Angular.</p>
      </div>
    </footer>
  `,
  styles: [`
    main {
      min-height: calc(100vh - 120px);
    }
    
    .navbar-brand {
      font-weight: bold;
    }
    
    .nav-link.active {
      font-weight: bold;
    }

    .dropdown-item {
      cursor: pointer;
    }
  `]
})
export class AppComponent implements OnInit {
  title = 'producto-app';
  currentUser: User | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
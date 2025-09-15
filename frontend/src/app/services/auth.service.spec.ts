import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { LoginRequest, RegisterRequest, AuthResponse, User } from '../models/auth.model';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:8080/api/auth';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    
    // Limpiar localStorage antes de cada test
    localStorage.clear();
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('register', () => {
    it('should register a new user successfully', () => {
      const registerData: RegisterRequest = {
        username: 'testuser',
        password: 'password123'
      };
      const expectedResponse = 'User registered successfully!';

      service.register(registerData).subscribe(response => {
        expect(response).toBe(expectedResponse);
      });

      const req = httpMock.expectOne(`${apiUrl}/register`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(registerData);
      expect(req.request.responseType).toBe('text');
      req.flush(expectedResponse);
    });

    it('should handle registration error', () => {
      const registerData: RegisterRequest = {
        username: 'existinguser',
        password: 'password123'
      };

      service.register(registerData).subscribe({
        next: () => fail('should have failed with 400 error'),
        error: (error) => {
          expect(error.status).toBe(400);
          expect(error.error).toBe('Username already exists');
        }
      });

      const req = httpMock.expectOne(`${apiUrl}/register`);
      req.flush('Username already exists', { status: 400, statusText: 'Bad Request' });
    });
  });

  describe('login', () => {
    it('should login user successfully and store user data', () => {
      const loginData: LoginRequest = {
        username: 'testuser',
        password: 'password123'
      };
      const mockResponse: AuthResponse = {
        token: 'mock-jwt-token',
        type: 'Bearer',
        username: 'testuser'
      };

      service.login(loginData).subscribe(response => {
        expect(response).toEqual(mockResponse);
        
        // Verificar que el usuario se guardó en localStorage
        const savedUser = localStorage.getItem('currentUser');
        expect(savedUser).toBeTruthy();
        
        const user: User = JSON.parse(savedUser!);
        expect(user.username).toBe('testuser');
        expect(user.token).toBe('mock-jwt-token');
        
        // Verificar que el currentUser$ se actualizó
        service.currentUser$.subscribe(currentUser => {
          expect(currentUser).toEqual(user);
        });
      });

      const req = httpMock.expectOne(`${apiUrl}/login`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(loginData);
      req.flush(mockResponse);
    });

    it('should handle login error', () => {
      const loginData: LoginRequest = {
        username: 'wronguser',
        password: 'wrongpassword'
      };

      service.login(loginData).subscribe({
        next: () => fail('should have failed with 401 error'),
        error: (error) => {
          expect(error.status).toBe(401);
        }
      });

      const req = httpMock.expectOne(`${apiUrl}/login`);
      req.flush('Unauthorized', { status: 401, statusText: 'Unauthorized' });
    });
  });

  describe('logout', () => {
    it('should logout user and clear data', () => {
      // Primero simular un usuario logueado
      const user: User = { username: 'testuser', token: 'mock-token' };
      localStorage.setItem('currentUser', JSON.stringify(user));
      service['currentUserSubject'].next(user);

      // Ejecutar logout
      service.logout();

      // Verificar que se limpió localStorage
      expect(localStorage.getItem('currentUser')).toBeNull();

      // Verificar que currentUser$ se actualizó a null
      service.currentUser$.subscribe(currentUser => {
        expect(currentUser).toBeNull();
      });
    });
  });

  describe('getCurrentUser', () => {
    it('should return current user when logged in', () => {
      const user: User = { username: 'testuser', token: 'mock-token' };
      service['currentUserSubject'].next(user);

      const currentUser = service.getCurrentUser();
      expect(currentUser).toEqual(user);
    });

    it('should return null when not logged in', () => {
      const currentUser = service.getCurrentUser();
      expect(currentUser).toBeNull();
    });
  });

  describe('getToken', () => {
    it('should return token when user is logged in', () => {
      const user: User = { username: 'testuser', token: 'mock-token' };
      service['currentUserSubject'].next(user);

      const token = service.getToken();
      expect(token).toBe('mock-token');
    });

    it('should return null when user is not logged in', () => {
      const token = service.getToken();
      expect(token).toBeNull();
    });
  });

  describe('isLoggedIn', () => {
    it('should return true when user is logged in', () => {
      const user: User = { username: 'testuser', token: 'mock-token' };
      service['currentUserSubject'].next(user);

      expect(service.isLoggedIn()).toBe(true);
    });

    it('should return false when user is not logged in', () => {
      expect(service.isLoggedIn()).toBe(false);
    });
  });

  describe('initialization', () => {
    it('should load user from localStorage on service creation', () => {
      const user: User = { username: 'testuser', token: 'mock-token' };
      localStorage.setItem('currentUser', JSON.stringify(user));

      // Crear nueva instancia del servicio
      const newService = new AuthService(TestBed.inject(HttpClientTestingModule) as any);

      newService.currentUser$.subscribe(currentUser => {
        expect(currentUser).toEqual(user);
      });
    });

    it('should handle invalid JSON in localStorage', () => {
      localStorage.setItem('currentUser', 'invalid-json');

      // El servicio debería manejar JSON inválido sin lanzar error
      // Pero necesitamos mockear el HttpClient correctamente
      const httpClientSpy = jasmine.createSpyObj('HttpClient', ['post', 'get']);
      
      expect(() => {
        new AuthService(httpClientSpy);
      }).not.toThrow();
    });
  });
});
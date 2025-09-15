import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductoService } from './producto.service';
import { AuthService } from './auth.service';
import { Producto, ProductoUI } from '../models/producto.model';

describe('ProductoService', () => {
  let service: ProductoService;
  let httpMock: HttpTestingController;
  let authService: jasmine.SpyObj<AuthService>;
  const apiUrl = 'http://localhost:8080/api/products';
  const mockToken = 'mock-jwt-token';

  beforeEach(() => {
    const authServiceSpy = jasmine.createSpyObj('AuthService', ['getToken']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        ProductoService,
        { provide: AuthService, useValue: authServiceSpy }
      ]
    });

    service = TestBed.inject(ProductoService);
    httpMock = TestBed.inject(HttpTestingController);
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    
    // Configurar el mock del token por defecto
    authService.getToken.and.returnValue(mockToken);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getProductos', () => {
    it('should retrieve all products and map them to UI format', () => {
      const mockApiProducts: Producto[] = [
        {
          id: 1,
          name: 'Laptop',
          description: 'Gaming laptop',
          price: 999.99,
          stock: 5
        },
        {
          id: 2,
          name: 'Mouse',
          description: 'Wireless mouse',
          price: 29.99,
          stock: 10
        }
      ];

      const expectedUIProducts: ProductoUI[] = [
        {
          id: 1,
          nombre: 'Laptop',
          descripcion: 'Gaming laptop',
          precio: 999.99,
          stock: 5,
          categoria: 'General',
          activo: true
        },
        {
          id: 2,
          nombre: 'Mouse',
          descripcion: 'Wireless mouse',
          precio: 29.99,
          stock: 10,
          categoria: 'General',
          activo: true
        }
      ];

      service.getProductos().subscribe(products => {
        expect(products).toEqual(expectedUIProducts);
        expect(products.length).toBe(2);
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('GET');
      expect(req.request.headers.get('Authorization')).toBe(`Bearer ${mockToken}`);
      expect(req.request.headers.get('Content-Type')).toBe('application/json');
      req.flush(mockApiProducts);
    });

    it('should handle error when retrieving products', () => {
      service.getProductos().subscribe({
        next: () => fail('should have failed with 401 error'),
        error: (error) => {
          expect(error.status).toBe(401);
        }
      });

      const req = httpMock.expectOne(apiUrl);
      req.flush('Unauthorized', { status: 401, statusText: 'Unauthorized' });
    });
  });

  describe('getProducto', () => {
    it('should retrieve a single product by ID and map to UI format', () => {
      const productId = 1;
      const mockApiProduct: Producto = {
        id: 1,
        name: 'Laptop',
        description: 'Gaming laptop',
        price: 999.99,
        stock: 5
      };

      const expectedUIProduct: ProductoUI = {
        id: 1,
        nombre: 'Laptop',
        descripcion: 'Gaming laptop',
        precio: 999.99,
        stock: 5,
        categoria: 'General',
        activo: true
      };

      service.getProducto(productId).subscribe(product => {
        expect(product).toEqual(expectedUIProduct);
      });

      const req = httpMock.expectOne(`${apiUrl}/${productId}`);
      expect(req.request.method).toBe('GET');
      expect(req.request.headers.get('Authorization')).toBe(`Bearer ${mockToken}`);
      req.flush(mockApiProduct);
    });

    it('should handle error when product not found', () => {
      const productId = 999;

      service.getProducto(productId).subscribe({
        next: () => fail('should have failed with 404 error'),
        error: (error) => {
          expect(error.status).toBe(404);
        }
      });

      const req = httpMock.expectOne(`${apiUrl}/${productId}`);
      req.flush('Product not found', { status: 404, statusText: 'Not Found' });
    });
  });

  describe('createProducto', () => {
    it('should create a new product and return mapped UI format', () => {
      const newUIProduct: ProductoUI = {
        nombre: 'Keyboard',
        descripcion: 'Mechanical keyboard',
        precio: 79.99,
        stock: 15,
        categoria: 'General',
        activo: true
      };

      const expectedApiProduct: Producto = {
        name: 'Keyboard',
        description: 'Mechanical keyboard',
        price: 79.99,
        stock: 15
      };

      const mockCreatedProduct: Producto = {
        id: 3,
        name: 'Keyboard',
        description: 'Mechanical keyboard',
        price: 79.99,
        stock: 15
      };

      const expectedCreatedUIProduct: ProductoUI = {
        id: 3,
        nombre: 'Keyboard',
        descripcion: 'Mechanical keyboard',
        precio: 79.99,
        stock: 15,
        categoria: 'General',
        activo: true
      };

      service.createProducto(newUIProduct).subscribe(product => {
        expect(product.id).toBe(3);
        expect(product.nombre).toBe('Keyboard');
        expect(product.descripcion).toBe('Mechanical keyboard');
        expect(product.precio).toBe(79.99);
        expect(product.stock).toBe(15);
        expect(product.categoria).toBe('General');
        expect(product.activo).toBe(true);
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('POST');
      expect(req.request.body.name).toBe('Keyboard');
      expect(req.request.body.description).toBe('Mechanical keyboard');
      expect(req.request.body.price).toBe(79.99);
      expect(req.request.body.stock).toBe(15);
      expect(req.request.body.id).toBeUndefined(); // No debe incluir ID en create
      expect(req.request.headers.get('Authorization')).toBe(`Bearer ${mockToken}`);
      req.flush(mockCreatedProduct);
    });

    it('should handle validation error when creating product', () => {
      const invalidProduct: ProductoUI = {
        nombre: '',
        descripcion: '',
        precio: -1,
        stock: -1,
        categoria: 'General',
        activo: true
      };

      service.createProducto(invalidProduct).subscribe({
        next: () => fail('should have failed with 400 error'),
        error: (error) => {
          expect(error.status).toBe(400);
        }
      });

      const req = httpMock.expectOne(apiUrl);
      req.flush('Validation error', { status: 400, statusText: 'Bad Request' });
    });
  });

  describe('updateProducto', () => {
    it('should update an existing product and return mapped UI format', () => {
      const productId = 1;
      const updatedUIProduct: ProductoUI = {
        id: 1,
        nombre: 'Updated Laptop',
        descripcion: 'Updated gaming laptop',
        precio: 1199.99,
        stock: 3,
        categoria: 'General',
        activo: true
      };

      const expectedApiProduct: Producto = {
        id: 1,
        name: 'Updated Laptop',
        description: 'Updated gaming laptop',
        price: 1199.99,
        stock: 3
      };

      const mockUpdatedProduct: Producto = {
        id: 1,
        name: 'Updated Laptop',
        description: 'Updated gaming laptop',
        price: 1199.99,
        stock: 3
      };

      service.updateProducto(productId, updatedUIProduct).subscribe(product => {
        expect(product).toEqual(updatedUIProduct);
      });

      const req = httpMock.expectOne(`${apiUrl}/${productId}`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(expectedApiProduct);
      expect(req.request.headers.get('Authorization')).toBe(`Bearer ${mockToken}`);
      req.flush(mockUpdatedProduct);
    });

    it('should handle error when updating non-existent product', () => {
      const productId = 999;
      const updatedProduct: ProductoUI = {
        id: 999,
        nombre: 'Non-existent',
        descripcion: 'Does not exist',
        precio: 100,
        stock: 1,
        categoria: 'General',
        activo: true
      };

      service.updateProducto(productId, updatedProduct).subscribe({
        next: () => fail('should have failed with 404 error'),
        error: (error) => {
          expect(error.status).toBe(404);
        }
      });

      const req = httpMock.expectOne(`${apiUrl}/${productId}`);
      req.flush('Product not found', { status: 404, statusText: 'Not Found' });
    });
  });

  describe('deleteProducto', () => {
    it('should delete a product successfully', () => {
      const productId = 1;

      service.deleteProducto(productId).subscribe(response => {
        // El delete puede retornar null o undefined
        expect(response).toBeFalsy();
      });

      const req = httpMock.expectOne(`${apiUrl}/${productId}`);
      expect(req.request.method).toBe('DELETE');
      expect(req.request.headers.get('Authorization')).toBe(`Bearer ${mockToken}`);
      req.flush(null);
    });

    it('should handle error when deleting non-existent product', () => {
      const productId = 999;

      service.deleteProducto(productId).subscribe({
        next: () => fail('should have failed with 404 error'),
        error: (error) => {
          expect(error.status).toBe(404);
        }
      });

      const req = httpMock.expectOne(`${apiUrl}/${productId}`);
      req.flush('Product not found', { status: 404, statusText: 'Not Found' });
    });
  });

  describe('authentication integration', () => {
    it('should handle requests when no token is available', () => {
      authService.getToken.and.returnValue(null);

      service.getProductos().subscribe({
        next: () => fail('should have failed with 401 error'),
        error: (error) => {
          expect(error.status).toBe(401);
        }
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.headers.get('Authorization')).toBe('Bearer null');
      req.flush('Unauthorized', { status: 401, statusText: 'Unauthorized' });
    });

    it('should include correct authorization header with token', () => {
      const customToken = 'custom-jwt-token';
      authService.getToken.and.returnValue(customToken);

      service.getProductos().subscribe();

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.headers.get('Authorization')).toBe(`Bearer ${customToken}`);
      req.flush([]);
    });
  });

  describe('data mapping', () => {
    it('should correctly map API product to UI product', () => {
      const apiProduct: Producto = {
        id: 1,
        name: 'Test Product',
        description: 'Test Description',
        price: 99.99,
        stock: 10
      };

      // Acceder al método privado para testing
      const uiProduct = (service as any).mapToUI(apiProduct);

      expect(uiProduct).toEqual({
        id: 1,
        nombre: 'Test Product',
        descripcion: 'Test Description',
        precio: 99.99,
        stock: 10,
        categoria: 'General',
        activo: true
      });
    });

    it('should correctly map UI product to API product', () => {
      const uiProduct: ProductoUI = {
        id: 1,
        nombre: 'Test Product',
        descripcion: 'Test Description',
        precio: 99.99,
        stock: 10,
        categoria: 'Electronics',
        activo: false
      };

      // Acceder al método privado para testing
      const apiProduct = (service as any).mapToAPI(uiProduct);

      expect(apiProduct).toEqual({
        id: 1,
        name: 'Test Product',
        description: 'Test Description',
        price: 99.99,
        stock: 10
      });
    });
  });
});
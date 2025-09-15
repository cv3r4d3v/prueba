package com.example.productapi.controller;

import com.example.productapi.model.Product;
import com.example.productapi.service.ProductService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.ResponseEntity;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductControllerTest {

    @Mock
    private ProductService productService;

    @InjectMocks
    private ProductController productController;

    private Product product;

    @BeforeEach
    void setUp() {
        product = new Product("Test Product", "Test Description", 
                             new BigDecimal("99.99"), 10);
        product.setId(1L);
    }

    @Test
    void getAllProducts_ShouldReturnProductList() {
        // Given
        when(productService.getAllProducts()).thenReturn(Arrays.asList(product));

        // When
        List<Product> result = productController.getAllProducts();

        // Then
        assertEquals(1, result.size());
        assertEquals("Test Product", result.get(0).getName());
        verify(productService).getAllProducts();
    }

    @Test
    void getProductById_WhenProductExists_ShouldReturnProduct() {
        // Given
        when(productService.getProductById(1L)).thenReturn(Optional.of(product));

        // When
        ResponseEntity<Product> result = productController.getProductById(1L);

        // Then
        assertEquals(200, result.getStatusCodeValue());
        assertEquals("Test Product", result.getBody().getName());
        verify(productService).getProductById(1L);
    }

    @Test
    void getProductById_WhenProductNotExists_ShouldReturnNotFound() {
        // Given
        when(productService.getProductById(anyLong())).thenReturn(Optional.empty());

        // When
        ResponseEntity<Product> result = productController.getProductById(1L);

        // Then
        assertEquals(404, result.getStatusCodeValue());
        verify(productService).getProductById(1L);
    }

    @Test
    void createProduct_ShouldReturnCreatedProduct() {
        // Given
        when(productService.createProduct(any(Product.class))).thenReturn(product);

        // When
        Product result = productController.createProduct(product);

        // Then
        assertEquals("Test Product", result.getName());
        assertEquals(new BigDecimal("99.99"), result.getPrice());
        verify(productService).createProduct(any(Product.class));
    }

    @Test
    void updateProduct_WhenProductExists_ShouldReturnUpdatedProduct() {
        // Given
        Product updatedProduct = new Product("Updated Product", "Updated Description", 
                                           new BigDecimal("199.99"), 20);
        updatedProduct.setId(1L);
        when(productService.updateProduct(eq(1L), any(Product.class))).thenReturn(updatedProduct);

        // When
        ResponseEntity<Product> result = productController.updateProduct(1L, updatedProduct);

        // Then
        assertEquals(200, result.getStatusCodeValue());
        assertEquals("Updated Product", result.getBody().getName());
        verify(productService).updateProduct(eq(1L), any(Product.class));
    }

    @Test
    void updateProduct_WhenProductNotExists_ShouldReturnNotFound() {
        // Given
        when(productService.updateProduct(anyLong(), any(Product.class)))
                .thenThrow(new RuntimeException("Product not found"));

        // When
        ResponseEntity<Product> result = productController.updateProduct(1L, product);

        // Then
        assertEquals(404, result.getStatusCodeValue());
        verify(productService).updateProduct(eq(1L), any(Product.class));
    }

    @Test
    void deleteProduct_WhenProductExists_ShouldReturnOk() {
        // Given
        doNothing().when(productService).deleteProduct(1L);

        // When
        ResponseEntity<?> result = productController.deleteProduct(1L);

        // Then
        assertEquals(200, result.getStatusCodeValue());
        verify(productService).deleteProduct(1L);
    }

    @Test
    void deleteProduct_WhenProductNotExists_ShouldReturnNotFound() {
        // Given
        doThrow(new RuntimeException("Product not found")).when(productService).deleteProduct(1L);

        // When
        ResponseEntity<?> result = productController.deleteProduct(1L);

        // Then
        assertEquals(404, result.getStatusCodeValue());
        verify(productService).deleteProduct(1L);
    }
}
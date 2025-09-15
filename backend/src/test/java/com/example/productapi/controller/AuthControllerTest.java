package com.example.productapi.controller;

import com.example.productapi.dto.LoginRequest;
import com.example.productapi.model.User;
import com.example.productapi.repository.UserRepository;
import com.example.productapi.security.JwtUtils;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthControllerTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtUtils jwtUtils;

    @InjectMocks
    private AuthController authController;

    private LoginRequest loginRequest;
    private User user;

    @BeforeEach
    void setUp() {
        loginRequest = new LoginRequest("testuser", "password123");
        user = new User("testuser", "encodedPassword");
        user.setId(1L);
    }

    @Test
    void login_WithValidCredentials_ShouldReturnJwtToken() {
        // Given
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("password123", "encodedPassword")).thenReturn(true);
        when(jwtUtils.generateJwtToken("testuser")).thenReturn("jwt-token");

        // When
        ResponseEntity<?> result = authController.authenticateUser(loginRequest);

        // Then
        assertEquals(200, result.getStatusCodeValue());
        verify(userRepository).findByUsername("testuser");
        verify(passwordEncoder).matches("password123", "encodedPassword");
        verify(jwtUtils).generateJwtToken("testuser");
    }

    @Test
    void login_WithInvalidUsername_ShouldReturnBadRequest() {
        // Given
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.empty());

        // When
        ResponseEntity<?> result = authController.authenticateUser(loginRequest);

        // Then
        assertEquals(400, result.getStatusCodeValue());
        assertEquals("Invalid credentials", result.getBody());
        verify(userRepository).findByUsername("testuser");
        verify(passwordEncoder, never()).matches(anyString(), anyString());
        verify(jwtUtils, never()).generateJwtToken(anyString());
    }

    @Test
    void login_WithInvalidPassword_ShouldReturnBadRequest() {
        // Given
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("password123", "encodedPassword")).thenReturn(false);

        // When
        ResponseEntity<?> result = authController.authenticateUser(loginRequest);

        // Then
        assertEquals(400, result.getStatusCodeValue());
        assertEquals("Invalid credentials", result.getBody());
        verify(userRepository).findByUsername("testuser");
        verify(passwordEncoder).matches("password123", "encodedPassword");
        verify(jwtUtils, never()).generateJwtToken(anyString());
    }

    @Test
    void register_WithNewUsername_ShouldReturnSuccess() {
        // Given
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.empty());
        when(passwordEncoder.encode("password123")).thenReturn("encodedPassword");
        when(userRepository.save(any(User.class))).thenReturn(user);

        // When
        ResponseEntity<?> result = authController.registerUser(loginRequest);

        // Then
        assertEquals(200, result.getStatusCodeValue());
        assertEquals("User registered successfully!", result.getBody());
        verify(userRepository).findByUsername("testuser");
        verify(passwordEncoder).encode("password123");
        verify(userRepository).save(any(User.class));
    }

    @Test
    void register_WithExistingUsername_ShouldReturnBadRequest() {
        // Given
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(user));

        // When
        ResponseEntity<?> result = authController.registerUser(loginRequest);

        // Then
        assertEquals(400, result.getStatusCodeValue());
        assertEquals("Username is already taken!", result.getBody());
        verify(userRepository).findByUsername("testuser");
        verify(passwordEncoder, never()).encode(anyString());
        verify(userRepository, never()).save(any(User.class));
    }
}
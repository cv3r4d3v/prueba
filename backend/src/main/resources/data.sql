-- Insertar usuario de prueba (password: admin123)
INSERT INTO users (username, password) VALUES ('admin', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.');

-- Insertar productos de prueba
INSERT INTO products (name, description, price, stock, created_at, updated_at) VALUES 
('Laptop HP', 'Laptop HP Pavilion 15 pulgadas', 899.99, 10, NOW(), NOW()),
('Mouse Logitech', 'Mouse inalámbrico Logitech MX Master 3', 99.99, 25, NOW(), NOW()),
('Teclado Mecánico', 'Teclado mecánico RGB para gaming', 149.99, 15, NOW(), NOW());
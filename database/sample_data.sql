-- Insert sample categories
INSERT INTO categories (name, description) VALUES
('Electronics', 'Electronic devices and gadgets'),
('Clothing', 'Fashion and apparel'),
('Books', 'Books and literature'),
('Home & Garden', 'Home improvement and gardening supplies'),
('Sports', 'Sports and fitness equipment');

-- Insert sample products
INSERT INTO products (name, description, price, stock_quantity, category_id, image_url) VALUES
('Smartphone Pro', 'Latest smartphone with advanced features', 699.99, 50, 1, 'https://via.placeholder.com/300x300?text=Smartphone'),
('Wireless Headphones', 'High-quality wireless headphones', 199.99, 30, 1, 'https://via.placeholder.com/300x300?text=Headphones'),
('Laptop Ultra', 'Powerful laptop for work and gaming', 1299.99, 20, 1, 'https://via.placeholder.com/300x300?text=Laptop'),
('Cotton T-Shirt', 'Comfortable cotton t-shirt', 29.99, 100, 2, 'https://via.placeholder.com/300x300?text=T-Shirt'),
('Denim Jeans', 'Classic denim jeans', 79.99, 75, 2, 'https://via.placeholder.com/300x300?text=Jeans'),
('Programming Book', 'Learn programming fundamentals', 49.99, 40, 3, 'https://via.placeholder.com/300x300?text=Book'),
('Coffee Maker', 'Automatic coffee maker', 149.99, 25, 4, 'https://via.placeholder.com/300x300?text=Coffee+Maker'),
('Running Shoes', 'Professional running shoes', 129.99, 60, 5, 'https://via.placeholder.com/300x300?text=Shoes');
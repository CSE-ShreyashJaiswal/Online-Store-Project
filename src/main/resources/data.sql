-- Sample Categories
INSERT INTO category (name, description) VALUES ('Electronics', 'Computers, monitors, and electronic devices');
INSERT INTO category (name, description) VALUES ('Accessories', 'Peripherals and computer accessories');
INSERT INTO category (name, description) VALUES ('Audio', 'Headphones, speakers, and audio equipment');
INSERT INTO category (name, description) VALUES ('Storage', 'External drives and storage solutions');

INSERT INTO item (name, price, category_id) VALUES ('Laptop', 999.99, 1);
INSERT INTO item (name, price, category_id) VALUES ('Wireless Mouse', 29.99, 2);
INSERT INTO item (name, price, category_id) VALUES ('Mechanical Keyboard', 79.99, 2);
INSERT INTO item (name, price, category_id) VALUES ('USB-C Hub', 49.99, 2);
INSERT INTO item (name, price, category_id) VALUES ('Monitor 27 inch', 349.99, 1);
INSERT INTO item (name, price, category_id) VALUES ('Webcam HD', 59.99, 2);
INSERT INTO item (name, price, category_id) VALUES ('Noise Cancelling Headphones', 199.99, 3);
INSERT INTO item (name, price, category_id) VALUES ('Laptop Stand', 39.99, 2);
INSERT INTO item (name, price, category_id) VALUES ('External SSD 1TB', 89.99, 4);
INSERT INTO item (name, price, category_id) VALUES ('Wireless Charger', 24.99, 2);

-- Sample Users (passwords are BCrypt hashes)
-- john@example.com / password123
INSERT INTO users (first_name, last_name, email, password, phone, address, role, created_at) VALUES ('John', 'Doe', 'john@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '555-0101', '123 Main St, Springfield', 'ROLE_USER', NOW());
-- jane@example.com / password456
INSERT INTO users (first_name, last_name, email, password, phone, address, role, created_at) VALUES ('Jane', 'Smith', 'jane@example.com', '$2a$10$dXJ3SW6G7P50lGmMQgel6uVktDQd5FLTkz0GhdoDBd7UqLH1Ky4m2', '555-0102', '456 Oak Ave, Shelbyville', 'ROLE_USER', NOW());
-- bob@example.com / password789
INSERT INTO users (first_name, last_name, email, password, phone, address, role, created_at) VALUES ('Bob', 'Johnson', 'bob@example.com', '$2a$10$rS.koFTFhVQSfhRj.kSBOeJUo9JwGJfL9RZ5rdOUFg9TGYMPaFe5K', '555-0103', '789 Pine Rd, Capital City', 'ROLE_USER', NOW());

-- Sample Cart Items
-- John has Laptop (qty 1) and Wireless Mouse (qty 2)
INSERT INTO cart_items (user_id, item_id, quantity, added_at) VALUES (1, 1, 1, NOW());
INSERT INTO cart_items (user_id, item_id, quantity, added_at) VALUES (1, 2, 2, NOW());
-- Jane has Monitor 27 inch (qty 1)
INSERT INTO cart_items (user_id, item_id, quantity, added_at) VALUES (2, 5, 1, NOW());

-- Sample Orders
-- Jane's delivered order: Laptop + Wireless Mouse
INSERT INTO orders (user_id, status, total_price, shipping_address, created_at, updated_at) VALUES (2, 'DELIVERED', 1059.97, '456 Oak Ave, Shelbyville', NOW(), NOW());
INSERT INTO order_items (order_id, item_id, item_name, item_price, quantity, line_total) VALUES (1, 1, 'Laptop', 999.99, 1, 999.99);
INSERT INTO order_items (order_id, item_id, item_name, item_price, quantity, line_total) VALUES (1, 2, 'Wireless Mouse', 29.99, 2, 59.98);

-- Bob's pending order: Webcam HD
INSERT INTO orders (user_id, status, total_price, shipping_address, created_at, updated_at) VALUES (3, 'PENDING', 59.99, '789 Pine Rd, Capital City', NOW(), NOW());
INSERT INTO order_items (order_id, item_id, item_name, item_price, quantity, line_total) VALUES (2, 6, 'Webcam HD', 59.99, 1, 59.99);

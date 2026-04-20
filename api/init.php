<?php
require_once 'db.php';

// 1. Create Tables
$mysqli->query("CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(50) PRIMARY KEY,
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255),
    name VARCHAR(255),
    phone VARCHAR(50),
    role VARCHAR(50),
    address TEXT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)");

$mysqli->query("CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    category VARCHAR(100),
    price INT,
    salePrice INT NULL,
    emoji VARCHAR(50),
    colors TEXT,
    sizes TEXT,
    stock TEXT,
    isNew BOOLEAN,
    isSale BOOLEAN,
    description TEXT,
    sold INT DEFAULT 0
)");

$mysqli->query("CREATE TABLE IF NOT EXISTS orders (
    id VARCHAR(50) PRIMARY KEY,
    userId VARCHAR(50),
    userName VARCHAR(255),
    userEmail VARCHAR(255),
    items TEXT,
    address TEXT,
    payment VARCHAR(50),
    subtotal INT,
    shipping INT,
    total INT,
    status VARCHAR(50),
    statusHistory TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)");

// 2. Clear existing tables to re-seed (since this is an init script)
$mysqli->query("TRUNCATE TABLE users");
$mysqli->query("TRUNCATE TABLE products");
$mysqli->query("TRUNCATE TABLE orders");

// 3. Seed Users
$defaultUsers = [
    ['admin', 'admin@velvra.com', 'admin123', 'Admin User', '09001234567', 'admin'],
    ['wh1', 'warehouse@velvra.com', 'wh123', 'Warehouse Staff', '09001234568', 'warehouse'],
    ['del1', 'delivery@velvra.com', 'del123', 'Delivery Staff', '09001234569', 'delivery']
];
$stmt = $mysqli->prepare("INSERT INTO users (id, email, password, name, phone, role) VALUES (?, ?, ?, ?, ?, ?)");
foreach ($defaultUsers as $u) {
    $stmt->bind_param("ssssss", $u[0], $u[1], $u[2], $u[3], $u[4], $u[5]);
    $stmt->execute();
}
$stmt->close();

// 4. Seed Products
$jsonString = file_get_contents(__DIR__ . '/seed.json');
$products = json_decode($jsonString, true);
if (json_last_error() !== JSON_ERROR_NONE) {
    echo "Seed decoding failed: " . json_last_error_msg();
    exit;
}

$stmt = $mysqli->prepare("INSERT INTO products (id, name, category, price, salePrice, emoji, colors, sizes, stock, isNew, isSale, description, sold) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
foreach ($products as $p) {
    $colors = json_encode($p['colors']);
    $sizes = json_encode($p['sizes']);
    $stock = json_encode($p['stock']);
    $salePrice = $p['salePrice'] !== null ? $p['salePrice'] : null;
    $isNew = $p['isNew'] ? 1 : 0;
    $isSale = $p['isSale'] ? 1 : 0;
    
    $stmt->bind_param("issiissssissi", 
        $p['id'], $p['name'], $p['category'], $p['price'], $salePrice, 
        $p['emoji'], $colors, $sizes, $stock, $isNew, $isSale, 
        $p['description'], $p['sold']
    );
    $stmt->execute();
}
$stmt->close();

echo "Database initialized successfully!";
?>

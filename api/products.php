<?php
require_once 'db.php';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $res = $mysqli->query("SELECT * FROM products");
    $data = [];
    while($row = $res->fetch_assoc()){
        $row['colors'] = json_decode($row['colors'], true);
        $row['sizes'] = json_decode($row['sizes'], true);
        $row['stock'] = json_decode($row['stock'], true);
        $row['isNew'] = (bool)$row['isNew'];
        $row['isSale'] = (bool)$row['isSale'];
        $row['id'] = (int)$row['id'];
        $row['price'] = (int)$row['price'];
        $row['salePrice'] = $row['salePrice'] !== null ? (int)$row['salePrice'] : null;
        $row['sold'] = (int)$row['sold'];
        $data[] = $row;
    }
    json_response($data);
}

if ($method === 'POST') {
    $p = get_json_input();
    $colors = json_encode($p['colors'] ?? []);
    $sizes = json_encode($p['sizes'] ?? []);
    $stock = json_encode($p['stock'] ?? new stdClass());
    $isNew = !empty($p['isNew']) ? 1 : 0;
    $isSale = !empty($p['isSale']) ? 1 : 0;
    $sold = $p['sold'] ?? 0;
    
    $stmt = $mysqli->prepare("INSERT INTO products (name, category, price, salePrice, emoji, colors, sizes, stock, isNew, isSale, description, sold) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("ssiissssissi", 
        $p['name'], $p['category'], $p['price'], $p['salePrice'], $p['emoji'], 
        $colors, $sizes, $stock, 
        $isNew, $isSale, $p['description'], $sold
    );
    $stmt->execute();
    json_response(['id' => $stmt->insert_id, 'status' => 'success']);
}

if ($method === 'PUT') {
    $p = get_json_input();
    $colors = json_encode($p['colors'] ?? []);
    $sizes = json_encode($p['sizes'] ?? []);
    $stock = json_encode($p['stock'] ?? new stdClass());
    $isNew = !empty($p['isNew']) ? 1 : 0;
    $isSale = !empty($p['isSale']) ? 1 : 0;
    
    // We check if it is a stock update (for placeOrder)
    if (isset($p['stockOnly'])) {
        $stmt = $mysqli->prepare("UPDATE products SET stock=?, sold=? WHERE id=?");
        $stmt->bind_param("sii", $stock, $p['sold'], $p['id']);
        $stmt->execute();
        json_response(['status' => 'success']);
    } else {
        $stmt = $mysqli->prepare("UPDATE products SET name=?, category=?, price=?, salePrice=?, emoji=?, colors=?, sizes=?, stock=?, isNew=?, isSale=?, description=?, sold=? WHERE id=?");
        $stmt->bind_param("ssiissssissii", 
            $p['name'], $p['category'], $p['price'], $p['salePrice'], $p['emoji'], 
            $colors, $sizes, $stock, 
            $isNew, $isSale, $p['description'], $p['sold'], $p['id']
        );
        $stmt->execute();
        json_response(['status' => 'success']);
    }
}

if ($method === 'DELETE') {
    $id = $_GET['id'] ?? (get_json_input()['id'] ?? null);
    if ($id) {
        $stmt = $mysqli->prepare("DELETE FROM products WHERE id=?");
        $stmt->bind_param("i", $id);
        $stmt->execute();
        json_response(['status' => 'success']);
    }
}
?>

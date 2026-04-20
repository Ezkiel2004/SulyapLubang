<?php
require_once 'db.php';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $res = $mysqli->query("SELECT * FROM orders ORDER BY createdAt ASC"); // main.js reverses the display array
    $data = [];
    while($row = $res->fetch_assoc()){
        $row['items'] = json_decode($row['items'], true);
        $row['address'] = json_decode($row['address'], true);
        $row['statusHistory'] = json_decode($row['statusHistory'], true);
        $row['subtotal'] = (int)$row['subtotal'];
        $row['shipping'] = (int)$row['shipping'];
        $row['total'] = (int)$row['total'];
        $data[] = $row;
    }
    json_response($data);
}

if ($method === 'POST') {
    $p = get_json_input();
    $items = json_encode($p['items']);
    $address = json_encode($p['address']);
    $history = json_encode($p['statusHistory']);
    
    $stmt = $mysqli->prepare("INSERT INTO orders (id, userId, userName, userEmail, items, address, payment, subtotal, shipping, total, status, statusHistory, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sssssssiissss", 
        $p['id'], $p['userId'], $p['userName'], $p['userEmail'], 
        $items, $address, $p['payment'], 
        $p['subtotal'], $p['shipping'], $p['total'], 
        $p['status'], $history, $p['createdAt']
    );
    $stmt->execute();
    json_response(['status' => 'success']);
}

if ($method === 'PUT') {
    // We update order status and history
    $p = get_json_input();
    $history = json_encode($p['statusHistory']);
    $stmt = $mysqli->prepare("UPDATE orders SET status=?, statusHistory=? WHERE id=?");
    $stmt->bind_param("sss", $p['status'], $history, $p['id']);
    $stmt->execute();
    json_response(['status' => 'success']);
}

if ($method === 'DELETE') {
    $id = $_GET['id'] ?? (get_json_input()['id'] ?? null);
    if ($id) {
        $stmt = $mysqli->prepare("DELETE FROM orders WHERE id=?");
        $stmt->bind_param("s", $id);
        $stmt->execute();
        json_response(['status' => 'success']);
    }
}
?>

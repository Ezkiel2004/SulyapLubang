<?php
require_once 'db.php';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $res = $mysqli->query("SELECT id, email, name, phone, role, address, createdAt FROM users");
    $data = [];
    while($row = $res->fetch_assoc()){
        $row['address'] = $row['address'] ? json_decode($row['address'], true) : null;
        $data[] = $row;
    }
    json_response($data);
}

if ($method === 'POST') {
    $p = get_json_input();
    $action = $_GET['action'] ?? ($p['action'] ?? 'register');
    
    if ($action === 'login') {
        $stmt = $mysqli->prepare("SELECT * FROM users WHERE email=? AND password=?");
        $stmt->bind_param("ss", $p['email'], $p['password']);
        $stmt->execute();
        $res = $stmt->get_result();
        if ($res->num_rows > 0) {
            $user = $res->fetch_assoc();
            $user['address'] = $user['address'] ? json_decode($user['address'], true) : null;
            json_response(['status' => 'success', 'user' => $user]);
        } else {
            json_response(['status' => 'error', 'message' => 'Invalid credentials'], 401);
        }
    } else { // Register / Create
        $id = $p['id'] ?? uniqid('u');
        $phone = $p['phone'] ?? '';
        $role = $p['role'] ?? 'customer';
        $createdAt = date('Y-m-d H:i:s');
        
        $check = $mysqli->prepare("SELECT email FROM users WHERE email=?");
        $check->bind_param("s", $p['email']);
        $check->execute();
        if ($check->get_result()->num_rows > 0) {
            json_response(['status' => 'error', 'message' => 'Email already exists'], 400);
        }
        
        $stmt = $mysqli->prepare("INSERT INTO users (id, email, password, name, phone, role, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)");
        $stmt->bind_param("sssssss", $id, $p['email'], $p['password'], $p['name'], $phone, $role, $createdAt);
        if($stmt->execute()) {
            $user = ['id' => $id, 'email' => $p['email'], 'name' => $p['name'], 'phone' => $phone, 'role' => $role, 'address' => null, 'createdAt' => $createdAt];
            json_response(['status' => 'success', 'user' => $user]);
        } else {
            json_response(['status' => 'error', 'message' => 'DB error'], 500);
        }
    }
}

if ($method === 'PUT') {
    $p = get_json_input();
    $addr = isset($p['address']) ? json_encode($p['address']) : null;
    if (isset($p['password']) && !empty($p['password'])) {
        $stmt = $mysqli->prepare("UPDATE users SET name=?, phone=?, address=?, password=? WHERE id=?");
        $stmt->bind_param("sssss", $p['name'], $p['phone'], $addr, $p['password'], $p['id']);
    } else {
        $stmt = $mysqli->prepare("UPDATE users SET name=?, phone=?, address=? WHERE id=?");
        $stmt->bind_param("ssss", $p['name'], $p['phone'], $addr, $p['id']);
    }
    $stmt->execute();
    json_response(['status' => 'success']);
}

if ($method === 'DELETE') {
    $id = $_GET['id'] ?? (get_json_input()['id'] ?? null);
    if ($id) {
        $stmt = $mysqli->prepare("DELETE FROM users WHERE id=?");
        $stmt->bind_param("s", $id);
        $stmt->execute();
        json_response(['status' => 'success']);
    }
}
?>

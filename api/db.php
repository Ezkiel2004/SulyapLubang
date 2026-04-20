<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

$method = $_SERVER['REQUEST_METHOD'] ?? 'CLI';
if ($method === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$host = '127.0.0.1';
$db   = 'velvra_db';
$user = 'root';
$pass = '';

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
try {
    $mysqli = new mysqli($host, $user, $pass, $db);
    $mysqli->set_charset('utf8mb4');
} catch (mysqli_sql_exception $e) {
    if ($e->getCode() == 1049) { // Database doesn't exist
        $temp = new mysqli($host, $user, $pass);
        $temp->query("CREATE DATABASE IF NOT EXISTS $db");
        $temp->close();
        $mysqli = new mysqli($host, $user, $pass, $db);
        $mysqli->set_charset('utf8mb4');
    } else {
        die("Connection failed: " . $e->getMessage());
    }
}

function json_response($data, $status = 200) {
    http_response_code($status);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}

// Helper to escape json fields properly for DB insertions if needed
function get_json_input() {
    $raw = file_get_contents("php://input");
    return json_decode($raw, true);
}
?>

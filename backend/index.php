
<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

try {

    // Connect to MySQL
    require_once __DIR__ . "/config/database.php";

    // Test database connection
    $stmt = $pdo->query("SELECT DATABASE() AS database_name");

    $database = $stmt->fetch();

    http_response_code(200);

    echo json_encode([
        "success" => true,
        "message" => "PHP and MySQL connected successfully!",
        "backend" => "PHP",
        "database" => $database["database_name"],
        "status" => "Connected"
    ]);

} catch (Throwable $e) {

    error_log($e->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Database connection failed.",
        "status" => "Error"
    ]);

}

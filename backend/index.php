<?php

require_once __DIR__ . "/config/cors.php";

header("Content-Type: application/json; charset=UTF-8");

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

    error_log("Backend Connection Error: " . $e->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Database connection failed.",
        "status" => "Error"
    ]);

}

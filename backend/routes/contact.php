<?php

declare(strict_types=1);

require_once __DIR__ . "/../config/cors.php";
require_once __DIR__ . "/../config/database.php";
require_once __DIR__ . "/../models/Contact.php";
require_once __DIR__ . "/../controllers/ContactController.php";

header("Content-Type: application/json; charset=UTF-8");

try {

    // Only allow POST requests
    if ($_SERVER["REQUEST_METHOD"] !== "POST") {

        http_response_code(405);

        echo json_encode([
            "success" => false,
            "message" => "Method not allowed."
        ]);

        exit;
    }

    // Read JSON request body
    $data = json_decode(
        file_get_contents("php://input"),
        true
    );

    // Validate JSON data
    if (!is_array($data)) {

        http_response_code(400);

        echo json_encode([
            "success" => false,
            "message" => "Invalid request data."
        ]);

        exit;
    }

    // Initialize Contact Model and Controller
    $contactModel = new Contact($pdo);
    $contactController = new ContactController($contactModel);

    // Submit contact message
    $result = $contactController->submit($data);

    // Set HTTP response status
    http_response_code(
        $result["success"] ? 201 : 400
    );

    echo json_encode(
        $result,
        JSON_UNESCAPED_SLASHES
    );

} catch (Throwable $e) {

    error_log("Contact API Error: " . $e->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "An internal server error occurred."
    ]);

}

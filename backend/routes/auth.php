<?php

declare(strict_types=1);

require_once __DIR__ . "/../config/cors.php";
require_once __DIR__ . "/../config/database.php";
require_once __DIR__ . "/../config/session.php";
require_once __DIR__ . "/../models/Admin.php";
require_once __DIR__ . "/../controllers/AuthController.php";

header("Content-Type: application/json; charset=UTF-8");

// Initialize authentication controller
$adminModel = new Admin($pdo);
$authController = new AuthController($adminModel);

// Read request information
$method = $_SERVER["REQUEST_METHOD"];
$action = $_GET["action"] ?? "";

// Read JSON request body
$data = json_decode(
    file_get_contents("php://input"),
    true
);

$data = is_array($data) ? $data : [];

try {

    switch ($action) {

        // Get CSRF token
        case "csrf":

            if ($method !== "GET") {
                http_response_code(405);

                echo json_encode([
                    "success" => false,
                    "message" => "Method not allowed."
                ]);

                break;
            }

            echo json_encode($authController->csrfToken());

            break;


        // Admin Login
        case "login":

            if ($method !== "POST") {
                http_response_code(405);

                echo json_encode([
                    "success" => false,
                    "message" => "Method not allowed."
                ]);

                break;
            }

            $result = $authController->login($data);

            http_response_code(
                $result["success"] ? 200 : 401
            );

            echo json_encode($result);

            break;


        // Check Admin Authentication
        case "me":

            if ($method !== "GET") {
                http_response_code(405);

                echo json_encode([
                    "success" => false,
                    "message" => "Method not allowed."
                ]);

                break;
            }

            $result = $authController->me();

            http_response_code(
                $result["authenticated"] ? 200 : 401
            );

            echo json_encode($result);

            break;


        // Admin Logout
        case "logout":

            if ($method !== "POST") {
                http_response_code(405);

                echo json_encode([
                    "success" => false,
                    "message" => "Method not allowed."
                ]);

                break;
            }

            $result = $authController->logout($data);

            http_response_code(
                $result["success"] ? 200 : 403
            );

            echo json_encode($result);

            break;


        // Unknown endpoint
        default:

            http_response_code(404);

            echo json_encode([
                "success" => false,
                "message" => "Authentication endpoint not found."
            ]);

            break;
    }

} catch (Throwable $e) {

    error_log("Authentication Error: " . $e->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "An internal server error occurred."
    ]);

}

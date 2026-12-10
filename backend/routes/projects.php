<?php

declare(strict_types=1);

require_once __DIR__ . "/../config/cors.php";
require_once __DIR__ . "/../config/session.php";
require_once __DIR__ . "/../config/database.php";
require_once __DIR__ . "/../models/Project.php";
require_once __DIR__ . "/../controllers/ProjectController.php";

header("Content-Type: application/json; charset=UTF-8");

// Initialize project controller
$projectModel = new Project($pdo);
$projectController = new ProjectController($projectModel);

// Request information
$method = $_SERVER["REQUEST_METHOD"];
$action = $_GET["action"] ?? "";
$id = filter_var(
    $_GET["id"] ?? null,
    FILTER_VALIDATE_INT
);

// Read JSON request body
$data = json_decode(
    file_get_contents("php://input"),
    true
);

$data = is_array($data) ? $data : [];

try {

    switch ($method) {

        // GET PROJECTS
        case "GET":

            if ($action === "all") {

                // Admin: fetch all projects
                $result = $projectController->getAllProjects();

            } else {

                // Public: fetch published projects
                $result = $projectController->getPublishedProjects();

            }

            break;


        // CREATE PROJECT OR MOVE PROJECT
        case "POST":

            if ($action === "move") {

                // Validate project ID
                if (!$id || $id <= 0) {

                    $result = [
                        "success" => false,
                        "message" => "A valid project ID is required.",
                        "httpStatus" => 400
                    ];

                    break;
                }

                // Validate move direction
                $direction = $data["direction"] ?? "";

                if (!is_string($direction)) {

                    $result = [
                        "success" => false,
                        "message" => "Direction must be up or down.",
                        "httpStatus" => 400
                    ];

                    break;
                }

                // Admin: move project up or down
                $result = $projectController->moveProject(
                    $id,
                    $direction,
                    $data
                );

            } else {

                // Admin: create a project
                $result = $projectController->createProject($data);

            }

            break;


        // UPDATE PROJECT
        case "PUT":

            if (!$id || $id <= 0) {

                $result = [
                    "success" => false,
                    "message" => "A valid project ID is required.",
                    "httpStatus" => 400
                ];

                break;
            }

            $result = $projectController->updateProject(
                $id,
                $data
            );

            break;


        // DELETE PROJECT
        case "DELETE":

            if (!$id || $id <= 0) {

                $result = [
                    "success" => false,
                    "message" => "A valid project ID is required.",
                    "httpStatus" => 400
                ];

                break;
            }

            $result = $projectController->deleteProject(
                $id,
                $data
            );

            break;


        // UNSUPPORTED METHOD
        default:

            $result = [
                "success" => false,
                "message" => "Method not allowed.",
                "httpStatus" => 405
            ];

            break;
    }

    // Set HTTP response status
    $httpStatus = $result["httpStatus"] ?? 200;

    http_response_code($httpStatus);

    // Remove internal HTTP status from JSON response
    unset($result["httpStatus"]);

    echo json_encode(
        $result,
        JSON_UNESCAPED_SLASHES
    );

} catch (Throwable $e) {

    error_log("Projects API Error: " . $e->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "An internal server error occurred."
    ]);

}

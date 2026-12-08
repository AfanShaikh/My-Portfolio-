<?php
declare(strict_types=1);

// Allowed frontend origins
$allowedOrigins = [
    "http://localhost:5173"
];

$origin = $_SERVER["HTTP_ORIGIN"] ?? "";

// Allow requests only from trusted origins
if (in_array($origin, $allowedOrigins, true)) {

    header("Access-Control-Allow-Origin: " . $origin);
    header("Access-Control-Allow-Credentials: true");

    header(
        "Access-Control-Allow-Headers: Content-Type, X-CSRF-Token"
    );

    header(
        "Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS"
    );

    header("Vary: Origin");
}

// Handle browser preflight requests
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {

    if (!in_array($origin, $allowedOrigins, true)) {
        http_response_code(403);
        exit;
    }

    http_response_code(204);
    exit;
}

<?php

declare(strict_types=1);

require_once __DIR__ . '/../models/Admin.php';
require_once __DIR__ . '/../config/session.php';

class AdminController
{
    private Admin $adminModel;

    public function __construct(PDO $pdo)
    {
        $this->adminModel = new Admin($pdo);
    }

    // Send JSON response
    private function respond(
        int $statusCode,
        array $data
    ): void {
        http_response_code($statusCode);

        header("Content-Type: application/json; charset=UTF-8");

        echo json_encode($data);

        exit;
    }

    // Read JSON request body
    private function getRequestData(): array
    {
        $data = json_decode(
            file_get_contents("php://input"),
            true
        );

        return is_array($data) ? $data : [];
    }

    // Generate CSRF token
    public function csrfToken(): void
    {
        if (empty($_SESSION["csrf_token"])) {
            $_SESSION["csrf_token"] = bin2hex(
                random_bytes(32)
            );
        }

        $this->respond(200, [
            "success" => true,
            "csrf_token" => $_SESSION["csrf_token"]
        ]);
    }

    // Verify CSRF token
    private function verifyCsrfToken(): bool
    {
        $token = $_SERVER["HTTP_X_CSRF_TOKEN"] ?? "";

        return isset($_SESSION["csrf_token"])
            && is_string($token)
            && hash_equals($_SESSION["csrf_token"], $token);
    }

    // Admin login
    public function login(): void
    {
        if (!$this->verifyCsrfToken()) {
            $this->respond(403, [
                "success" => false,
                "message" => "Invalid security token."
            ]);
        }

        $data = $this->getRequestData();

        $email = strtolower(trim($data["email"] ?? ""));
        $password = $data["password"] ?? "";

        if (
            !filter_var($email, FILTER_VALIDATE_EMAIL) ||
            !is_string($password) ||
            $password === ""
        ) {
            $this->respond(422, [
                "success" => false,
                "message" => "Please enter valid login credentials."
            ]);
        }

        $admin = $this->adminModel->findByEmail($email);

        if (
            !$admin ||
            !password_verify($password, $admin["password_hash"])
        ) {
            $this->respond(401, [
                "success" => false,
                "message" => "Invalid email or password."
            ]);
        }

        // Regenerate session ID after successful login
        session_regenerate_id(true);

        // Store authenticated admin information
        $_SESSION["admin"] = [
            "id" => (int) $admin["id"],
            "name" => $admin["name"],
            "email" => $admin["email"]
        ];

        // Create a fresh CSRF token
        $_SESSION["csrf_token"] = bin2hex(
            random_bytes(32)
        );

        $this->respond(200, [
            "success" => true,
            "message" => "Admin login successful.",
            "admin" => $_SESSION["admin"],
            "csrf_token" => $_SESSION["csrf_token"]
        ]);
    }

    // Check admin authentication
    public function me(): void
    {
        if (empty($_SESSION["admin"])) {
            $this->respond(401, [
                "success" => false,
                "authenticated" => false,
                "message" => "Authentication required."
            ]);
        }

        $this->respond(200, [
            "success" => true,
            "authenticated" => true,
            "admin" => $_SESSION["admin"]
        ]);
    }

    // Admin logout
    public function logout(): void
    {
        if (!$this->verifyCsrfToken()) {
            $this->respond(403, [
                "success" => false,
                "message" => "Invalid security token."
            ]);
        }

        $_SESSION = [];

        if (ini_get("session.use_cookies")) {
            $params = session_get_cookie_params();

            setcookie(
                session_name(),
                "",
                [
                    "expires" => time() - 42000,
                    "path" => $params["path"],
                    "domain" => $params["domain"],
                    "secure" => $params["secure"],
                    "httponly" => $params["httponly"],
                    "samesite" => $params["samesite"] ?? "Lax"
                ]
            );
        }

        session_destroy();

        $this->respond(200, [
            "success" => true,
            "message" => "Admin logged out successfully."
        ]);
    }
}

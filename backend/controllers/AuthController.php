<?php

declare(strict_types=1);

require_once __DIR__ . "/../models/Admin.php";

class AuthController
{
    private Admin $admin;

    public function __construct(Admin $admin)
    {
        $this->admin = $admin;
    }

    // Generate or retrieve CSRF token
    public function csrfToken(): array
    {
        if (empty($_SESSION["csrf_token"])) {
            $_SESSION["csrf_token"] = bin2hex(random_bytes(32));
        }

        return [
            "success" => true,
            "csrfToken" => $_SESSION["csrf_token"]
        ];
    }

    // Verify CSRF token
    private function verifyCsrfToken(array $data): bool
    {
        $token = $data["csrfToken"]
            ?? $_SERVER["HTTP_X_CSRF_TOKEN"]
            ?? "";

        return (
            is_string($token) &&
            !empty($_SESSION["csrf_token"]) &&
            hash_equals($_SESSION["csrf_token"], $token)
        );
    }

    // Admin Login
    public function login(array $data): array
    {
        if (!$this->verifyCsrfToken($data)) {
            return [
                "success" => false,
                "message" => "Invalid security token. Please refresh and try again."
            ];
        }

        $email = trim($data["email"] ?? "");
        $password = $data["password"] ?? "";

        if ($email === "" || $password === "") {
            return [
                "success" => false,
                "message" => "Email and password are required."
            ];
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return [
                "success" => false,
                "message" => "Please enter a valid email address."
            ];
        }

        $admin = $this->admin->findByEmail($email);

        if (
            !$admin ||
            !password_verify($password, $admin["password_hash"])
        ) {
            return [
                "success" => false,
                "message" => "Invalid email or password."
            ];
        }

        // Prevent session fixation
        if (!session_regenerate_id(true)) {
            return [
                "success" => false,
                "message" => "Unable to establish a secure session."
            ];
        }

        // Regenerate CSRF token after login
        $_SESSION["csrf_token"] = bin2hex(random_bytes(32));

        // Store authenticated admin details
        $_SESSION["admin"] = [
            "id" => (int) $admin["id"],
            "name" => $admin["name"],
            "email" => $admin["email"]
        ];

        return [
            "success" => true,
            "message" => "Login successful.",
            "admin" => $_SESSION["admin"],
            "csrfToken" => $_SESSION["csrf_token"]
        ];
    }

    // Check Admin Authentication
    public function me(): array
    {
        if (empty($_SESSION["admin"])) {
            return [
                "success" => false,
                "authenticated" => false,
                "message" => "Admin authentication required."
            ];
        }

        return [
            "success" => true,
            "authenticated" => true,
            "admin" => $_SESSION["admin"]
        ];
    }

    // Admin Logout
    public function logout(array $data): array
    {
        if (!$this->verifyCsrfToken($data)) {
            return [
                "success" => false,
                "message" => "Invalid security token."
            ];
        }

        unset($_SESSION["admin"], $_SESSION["csrf_token"]);

        // Clear the session cookie
        if (ini_get("session.use_cookies")) {
            $params = session_get_cookie_params();

            setcookie(session_name(), "", [
                "expires" => time() - 42000,
                "path" => $params["path"],
                "domain" => $params["domain"],
                "secure" => $params["secure"],
                "httponly" => $params["httponly"],
                "samesite" => $params["samesite"] ?? "Lax"
            ]);
        }

        // Destroy the session
        session_destroy();

        return [
            "success" => true,
            "message" => "Logout successful."
        ];
    }
}

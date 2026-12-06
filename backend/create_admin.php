<?php

// Allow execution only through the terminal
if (PHP_SAPI !== "cli") {
    exit("Access denied.");
}

require_once __DIR__ . "/config/database.php";
require_once __DIR__ . "/models/Admin.php";

// Admin account details
$name = "Afan Aslam Shaikh";
$email = "shaikhaffan037@gmail.com";

// Initialize admin model
$adminModel = new Admin($pdo);

// Check whether admin already exists
if ($adminModel->findByEmail($email)) {
    exit("Admin account already exists.\n");
}

// Request password
echo "Enter your admin password (minimum 12 characters): ";

// Read password from terminal
$password = rtrim(fgets(STDIN), "\r\n");

// Validate password
if (strlen($password) < 12) {
    exit("Password must contain at least 12 characters.\n");
}

// Generate secure password hash
$passwordHash = password_hash(
    $password,
    PASSWORD_DEFAULT
);

// Create admin account
$adminId = $adminModel->create(
    $name,
    $email,
    $passwordHash
);

echo "\nAdmin account created successfully!\n";
echo "Admin ID: " . $adminId . "\n";
echo "Name: " . $name . "\n";
echo "Email: " . $email . "\n";

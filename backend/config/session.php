
<?php

// ==========================================
// SESSION SECURITY CONFIGURATION
// ==========================================

// Enable strict session handling
ini_set("session.use_strict_mode", "1");

// Allow sessions through cookies only
ini_set("session.use_only_cookies", "1");

// Disable URL-based session IDs
ini_set("session.use_trans_sid", "0");

// Determine whether HTTPS is enabled
$isSecure = (
    !empty($_SERVER["HTTPS"]) &&
    $_SERVER["HTTPS"] !== "off"
);

// Configure session cookie
session_set_cookie_params([
    "lifetime" => 0,
    "path" => "/",
    "domain" => "",
    "secure" => $isSecure,
    "httponly" => true,
    "samesite" => "Lax"
]);

// Use a custom session name
session_name("AFAN_PORTFOLIO_SESSION");

// Start session if not already active
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}


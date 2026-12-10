CREATE DATABASE IF NOT EXISTS portfolio_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE portfolio_db;


-- =====================================
-- 1. ADMIN USERS
-- =====================================

CREATE TABLE admin_users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(150) NOT NULL UNIQUE,

    password_hash VARCHAR(255) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP
);


-- =====================================
-- 2. PROJECTS
-- =====================================

CREATE TABLE projects (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    title VARCHAR(150) NOT NULL,

    tagline VARCHAR(180) NOT NULL DEFAULT '',

    slug VARCHAR(180) NOT NULL UNIQUE,

    description TEXT NOT NULL,

    technologies JSON NOT NULL,

    image_path VARCHAR(255) DEFAULT NULL,

    github_url VARCHAR(255) DEFAULT NULL,

    live_url VARCHAR(255) DEFAULT NULL,

    is_featured BOOLEAN DEFAULT FALSE,

    display_order INT UNSIGNED NOT NULL DEFAULT 0,

    status ENUM('draft', 'published') DEFAULT 'draft',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP
);


-- =====================================
-- 3. CONTACT MESSAGES
-- =====================================

CREATE TABLE contact_messages (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(150) NOT NULL,

    subject VARCHAR(200) NOT NULL,

    message TEXT NOT NULL,

    status ENUM('new', 'read', 'replied')
    DEFAULT 'new',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
<?php

declare(strict_types=1);

class Admin
{
    private PDO $pdo;

    public function __construct(PDO $pdo)
    {
        $this->pdo = $pdo;
    }

    // Find admin using email address
    public function findByEmail(string $email): ?array
    {
        $sql = "SELECT id, name, email, password_hash
                FROM admin_users
                WHERE email = :email
                LIMIT 1";

        $stmt = $this->pdo->prepare($sql);

        $stmt->execute([
            ":email" => $email
        ]);

        $admin = $stmt->fetch(PDO::FETCH_ASSOC);

        return $admin ?: null;
    }

    // Create admin account
    public function create(
        string $name,
        string $email,
        string $passwordHash
    ): int {
        $sql = "INSERT INTO admin_users
                (name, email, password_hash)
                VALUES (:name, :email, :password_hash)";

        $stmt = $this->pdo->prepare($sql);

        $stmt->execute([
            ":name" => $name,
            ":email" => $email,
            ":password_hash" => $passwordHash
        ]);

        return (int) $this->pdo->lastInsertId();
    }
}

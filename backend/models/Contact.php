<?php

declare(strict_types=1);

class Contact
{
    private PDO $pdo;

    public function __construct(PDO $pdo)
    {
        $this->pdo = $pdo;
    }

    // Save a new contact message
    public function create(array $data): int
    {
        $sql = "INSERT INTO contact_messages (
                    name,
                    email,
                    subject,
                    message
                ) VALUES (
                    :name,
                    :email,
                    :subject,
                    :message
                )";

        $stmt = $this->pdo->prepare($sql);

        $stmt->execute([
            ":name" => $data["name"],
            ":email" => $data["email"],
            ":subject" => $data["subject"],
            ":message" => $data["message"]
        ]);

        return (int) $this->pdo->lastInsertId();
    }
}

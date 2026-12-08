<?php

declare(strict_types=1);

class Project
{
    private PDO $pdo;

    public function __construct(PDO $pdo)
    {
        $this->pdo = $pdo;
    }

    // Decode project technologies from JSON
    private function formatProject(array $project): array
    {
        $technologies = json_decode(
            $project["technologies"],
            true
        );

        $project["technologies"] = is_array($technologies)
            ? $technologies
            : [];

        $project["is_featured"] = (bool) $project["is_featured"];

        return $project;
    }

    // Get all published projects (public portfolio)
    public function findPublished(): array
    {
        $sql = "SELECT *
                FROM projects
                WHERE status = :status
                ORDER BY is_featured DESC, created_at DESC";

        $stmt = $this->pdo->prepare($sql);

        $stmt->execute([
            ":status" => "published"
        ]);

        $projects = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return array_map(
            [$this, "formatProject"],
            $projects
        );
    }

    // Get all projects (admin dashboard)
    public function findAll(): array
    {
        $sql = "SELECT *
                FROM projects
                ORDER BY created_at DESC";

        $stmt = $this->pdo->query($sql);

        $projects = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return array_map(
            [$this, "formatProject"],
            $projects
        );
    }

    // Find a project using its ID
    public function findById(int $id): ?array
    {
        $sql = "SELECT *
                FROM projects
                WHERE id = :id
                LIMIT 1";

        $stmt = $this->pdo->prepare($sql);

        $stmt->execute([
            ":id" => $id
        ]);

        $project = $stmt->fetch(PDO::FETCH_ASSOC);

        return $project
            ? $this->formatProject($project)
            : null;
    }

    // Create a new project
    public function create(array $data): int
    {
        $sql = "INSERT INTO projects (
                    title,
                    slug,
                    description,
                    technologies,
                    image_path,
                    github_url,
                    live_url,
                    is_featured,
                    status
                ) VALUES (
                    :title,
                    :slug,
                    :description,
                    :technologies,
                    :image_path,
                    :github_url,
                    :live_url,
                    :is_featured,
                    :status
                )";

        $stmt = $this->pdo->prepare($sql);

        $stmt->execute([
            ":title" => $data["title"],
            ":slug" => $data["slug"],
            ":description" => $data["description"],
            ":technologies" => json_encode(
                $data["technologies"],
                JSON_THROW_ON_ERROR
            ),
            ":image_path" => $data["image_path"],
            ":github_url" => $data["github_url"],
            ":live_url" => $data["live_url"],
            ":is_featured" => $data["is_featured"],
            ":status" => $data["status"]
        ]);

        return (int) $this->pdo->lastInsertId();
    }

    // Update an existing project
    public function update(int $id, array $data): bool
    {
        $sql = "UPDATE projects
                SET
                    title = :title,
                    slug = :slug,
                    description = :description,
                    technologies = :technologies,
                    image_path = :image_path,
                    github_url = :github_url,
                    live_url = :live_url,
                    is_featured = :is_featured,
                    status = :status
                WHERE id = :id";

        $stmt = $this->pdo->prepare($sql);

        return $stmt->execute([
            ":title" => $data["title"],
            ":slug" => $data["slug"],
            ":description" => $data["description"],
            ":technologies" => json_encode(
                $data["technologies"],
                JSON_THROW_ON_ERROR
            ),
            ":image_path" => $data["image_path"],
            ":github_url" => $data["github_url"],
            ":live_url" => $data["live_url"],
            ":is_featured" => $data["is_featured"],
            ":status" => $data["status"],
            ":id" => $id
        ]);
    }

    // Delete a project
    public function delete(int $id): bool
    {
        $sql = "DELETE FROM projects
                WHERE id = :id";

        $stmt = $this->pdo->prepare($sql);

        $stmt->execute([
            ":id" => $id
        ]);

        return $stmt->rowCount() > 0;
    }
}

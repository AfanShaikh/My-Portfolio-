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

    // Get the next available display order
    private function getNextDisplayOrder(): int
    {
        $sql = "SELECT COALESCE(MAX(display_order), 0) + 1
                FROM projects";

        return (int) $this->pdo->query($sql)->fetchColumn();
    }

    // Get all published projects (public portfolio)
    public function findPublished(): array
    {
        $sql = "SELECT *
                FROM projects
                WHERE status = :status
                ORDER BY display_order ASC, id ASC";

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
                ORDER BY display_order ASC, id ASC";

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
        $displayOrder = $data["display_order"]
            ?? $this->getNextDisplayOrder();

        $sql = "INSERT INTO projects (
                    title,
                    tagline,
                    slug,
                    description,
                    technologies,
                    image_path,
                    github_url,
                    live_url,
                    is_featured,
                    display_order,
                    status
                ) VALUES (
                    :title,
                    :tagline,
                    :slug,
                    :description,
                    :technologies,
                    :image_path,
                    :github_url,
                    :live_url,
                    :is_featured,
                    :display_order,
                    :status
                )";

        $stmt = $this->pdo->prepare($sql);

        $stmt->execute([
            ":title" => $data["title"],
            ":tagline" => $data["tagline"] ?? "",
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
            ":display_order" => $displayOrder,
            ":status" => $data["status"]
        ]);

        return (int) $this->pdo->lastInsertId();
    }

    // Update an existing project
    public function update(int $id, array $data): bool
    {
        $existingProject = $this->findById($id);

        if (!$existingProject) {
            return false;
        }

        $sql = "UPDATE projects
                SET
                    title = :title,
                    tagline = :tagline,
                    slug = :slug,
                    description = :description,
                    technologies = :technologies,
                    image_path = :image_path,
                    github_url = :github_url,
                    live_url = :live_url,
                    is_featured = :is_featured,
                    display_order = :display_order,
                    status = :status
                WHERE id = :id";

        $stmt = $this->pdo->prepare($sql);

        return $stmt->execute([
            ":title" => $data["title"],
            ":tagline" => $data["tagline"]
                ?? $existingProject["tagline"],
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
            ":display_order" => $data["display_order"]
                ?? $existingProject["display_order"],
            ":status" => $data["status"],
            ":id" => $id
        ]);
    }

    // Move a project up or down in display order
    public function move(int $id, string $direction): bool
    {
        if (!in_array($direction, ["up", "down"], true)) {
            return false;
        }

        $this->pdo->beginTransaction();

        try {
            $sql = "SELECT id
                    FROM projects
                    ORDER BY display_order ASC, id ASC";

            $stmt = $this->pdo->query($sql);

            $projectIds = $stmt->fetchAll(PDO::FETCH_COLUMN);

            $currentIndex = array_search(
                $id,
                array_map("intval", $projectIds),
                true
            );

            if ($currentIndex === false) {
                $this->pdo->rollBack();
                return false;
            }

            $targetIndex = $direction === "up"
                ? $currentIndex - 1
                : $currentIndex + 1;

            if (
                $targetIndex < 0 ||
                $targetIndex >= count($projectIds)
            ) {
                $this->pdo->rollBack();
                return false;
            }

            // Swap the project positions
            [$projectIds[$currentIndex], $projectIds[$targetIndex]] = [
                $projectIds[$targetIndex],
                $projectIds[$currentIndex]
            ];

            // Reassign sequential display positions
            $updateSql = "UPDATE projects
                          SET display_order = :display_order
                          WHERE id = :id";

            $updateStmt = $this->pdo->prepare($updateSql);

            foreach ($projectIds as $index => $projectId) {
                $updateStmt->execute([
                    ":display_order" => $index + 1,
                    ":id" => $projectId
                ]);
            }

            $this->pdo->commit();

            return true;

        } catch (Throwable $error) {
            if ($this->pdo->inTransaction()) {
                $this->pdo->rollBack();
            }

            throw $error;
        }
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
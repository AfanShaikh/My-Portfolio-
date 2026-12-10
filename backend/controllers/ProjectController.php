<?php

declare(strict_types=1);

require_once __DIR__ . "/../models/Project.php";

class ProjectController
{
    private Project $project;

    public function __construct(Project $project)
    {
        $this->project = $project;
    }

    // Check whether an admin is authenticated
    private function isAdminAuthenticated(): bool
    {
        return (
            isset($_SESSION["admin"]["id"]) &&
            (int) $_SESSION["admin"]["id"] > 0
        );
    }

    // Verify CSRF token
    private function verifyCsrfToken(array $data): bool
    {
        $token = $data["csrfToken"]
            ?? $_SERVER["HTTP_X_CSRF_TOKEN"]
            ?? "";

        return (
            is_string($token) &&
            is_string($_SESSION["csrf_token"] ?? null) &&
            $_SESSION["csrf_token"] !== "" &&
            hash_equals($_SESSION["csrf_token"], $token)
        );
    }

    // Generate a URL-friendly slug
    private function generateSlug(string $value): string
    {
        $slug = strtolower(trim($value));
        $slug = preg_replace('/[^a-z0-9]+/', '-', $slug);

        return trim($slug ?? "", "-");
    }

    // Validate project information
    private function validateProjectData(array $data): array
    {
        $errors = [];

        // Validate title
        $title = $data["title"] ?? "";

        if (!is_string($title)) {
            $errors[] = "Project title must be text.";
            $title = "";
        } else {
            $title = trim($title);
        }

        if ($title === "" || strlen($title) > 150) {
            $errors[] = "Project title is required and must not exceed 150 characters.";
        }

        // Validate tagline
        $tagline = $data["tagline"] ?? "";

        if (!is_string($tagline)) {
            $errors[] = "Project tagline must be text.";
            $tagline = "";
        } else {
            $tagline = trim($tagline);
        }

        if ($tagline === "" || strlen($tagline) > 180) {
            $errors[] = "Project tagline is required and must not exceed 180 characters.";
        }

        // Validate description
        $description = $data["description"] ?? "";

        if (!is_string($description)) {
            $errors[] = "Project description must be text.";
            $description = "";
        } else {
            $description = trim($description);
        }

        if ($description === "") {
            $errors[] = "Project description is required.";
        }

        // Validate technologies
        $technologies = $data["technologies"] ?? [];

        if (!is_array($technologies) || empty($technologies)) {
            $errors[] = "At least one technology is required.";
            $technologies = [];
        } else {
            foreach ($technologies as $technology) {
                if (
                    !is_string($technology) ||
                    trim($technology) === ""
                ) {
                    $errors[] = "Every technology must be a valid text value.";
                    break;
                }
            }
        }

        // Validate slug
        $slugInput = $data["slug"] ?? $title;

        if (!is_string($slugInput)) {
            $errors[] = "Project slug must be text.";
            $slugInput = "";
        }

        $slug = $this->generateSlug($slugInput);

        if ($slug === "" || strlen($slug) > 180) {
            $errors[] = "A valid project slug is required.";
        }

        // Validate image path
        $imagePath = $data["image_path"] ?? null;

        if ($imagePath !== null) {
            if (
                !is_string($imagePath) ||
                strlen($imagePath) > 255
            ) {
                $errors[] = "Image path must be valid and must not exceed 255 characters.";
            } else {
                $imagePath = trim($imagePath);

                if ($imagePath === "") {
                    $imagePath = null;
                }
            }
        }

        // Validate project URLs
        $githubUrl = $data["github_url"] ?? null;
        $liveUrl = $data["live_url"] ?? null;

        foreach ([
            "GitHub URL" => &$githubUrl,
            "Live URL" => &$liveUrl
        ] as $field => &$url) {

            if ($url === null || $url === "") {
                $url = null;
                continue;
            }

            if (!is_string($url)) {
                $errors[] = "$field must be a valid HTTP or HTTPS URL.";
                continue;
            }

            $url = trim($url);

            if (
                $url === "" ||
                !filter_var($url, FILTER_VALIDATE_URL) ||
                !in_array(
                    strtolower((string) parse_url($url, PHP_URL_SCHEME)),
                    ["http", "https"],
                    true
                )
            ) {
                $errors[] = "$field must be a valid HTTP or HTTPS URL.";
            }
        }

        unset($url);

        // Validate featured status
        $featured = $data["is_featured"] ?? false;

        if (
            !is_bool($featured) &&
            !in_array($featured, [0, 1, "0", "1"], true)
        ) {
            $errors[] = "Featured status must be true or false.";
        }

        // Validate project status
        $status = $data["status"] ?? "draft";

        if (
            !is_string($status) ||
            !in_array($status, ["draft", "published"], true)
        ) {
            $errors[] = "Project status must be draft or published.";
            $status = "draft";
        }

        // Return validation errors
        if (!empty($errors)) {
            return [
                "success" => false,
                "errors" => $errors
            ];
        }

        // Return validated project information
        return [
            "success" => true,
            "data" => [
                "title" => $title,
                "tagline" => $tagline,
                "slug" => $slug,
                "description" => $description,
                "technologies" => array_values(
                    array_map("trim", $technologies)
                ),
                "image_path" => $imagePath,
                "github_url" => $githubUrl,
                "live_url" => $liveUrl,
                "is_featured" => (bool) $featured,
                "status" => $status
            ]
        ];
    }

    // Get published projects (public)
    public function getPublishedProjects(): array
    {
        return [
            "success" => true,
            "projects" => $this->project->findPublished()
        ];
    }

    // Get all projects (admin only)
    public function getAllProjects(): array
    {
        if (!$this->isAdminAuthenticated()) {
            return [
                "success" => false,
                "message" => "Admin authentication required.",
                "httpStatus" => 401
            ];
        }

        return [
            "success" => true,
            "projects" => $this->project->findAll()
        ];
    }

    // Create a project (admin only)
    public function createProject(array $data): array
    {
        if (!$this->isAdminAuthenticated()) {
            return [
                "success" => false,
                "message" => "Admin authentication required.",
                "httpStatus" => 401
            ];
        }

        if (!$this->verifyCsrfToken($data)) {
            return [
                "success" => false,
                "message" => "Invalid security token.",
                "httpStatus" => 403
            ];
        }

        $validation = $this->validateProjectData($data);

        if (!$validation["success"]) {
            return [
                "success" => false,
                "message" => "Please correct the project information.",
                "errors" => $validation["errors"],
                "httpStatus" => 422
            ];
        }

        try {
            $id = $this->project->create($validation["data"]);

            return [
                "success" => true,
                "message" => "Project created successfully.",
                "projectId" => $id
            ];

        } catch (PDOException $e) {

            if ($e->getCode() === "23000") {
                return [
                    "success" => false,
                    "message" => "A project with this slug already exists.",
                    "httpStatus" => 409
                ];
            }

            throw $e;
        }
    }

    // Update a project (admin only)
    public function updateProject(int $id, array $data): array
    {
        if (!$this->isAdminAuthenticated()) {
            return [
                "success" => false,
                "message" => "Admin authentication required.",
                "httpStatus" => 401
            ];
        }

        if (!$this->verifyCsrfToken($data)) {
            return [
                "success" => false,
                "message" => "Invalid security token.",
                "httpStatus" => 403
            ];
        }

        if ($id <= 0) {
            return [
                "success" => false,
                "message" => "Invalid project ID.",
                "httpStatus" => 400
            ];
        }

        if (!$this->project->findById($id)) {
            return [
                "success" => false,
                "message" => "Project not found.",
                "httpStatus" => 404
            ];
        }

        $validation = $this->validateProjectData($data);

        if (!$validation["success"]) {
            return [
                "success" => false,
                "message" => "Please correct the project information.",
                "errors" => $validation["errors"],
                "httpStatus" => 422
            ];
        }

        try {
            $this->project->update($id, $validation["data"]);

            return [
                "success" => true,
                "message" => "Project updated successfully."
            ];

        } catch (PDOException $e) {

            if ($e->getCode() === "23000") {
                return [
                    "success" => false,
                    "message" => "A project with this slug already exists.",
                    "httpStatus" => 409
                ];
            }

            throw $e;
        }
    }

    // Move a project up or down (admin only)
    public function moveProject(
        int $id,
        string $direction,
        array $data
    ): array {
        if (!$this->isAdminAuthenticated()) {
            return [
                "success" => false,
                "message" => "Admin authentication required.",
                "httpStatus" => 401
            ];
        }

        if (!$this->verifyCsrfToken($data)) {
            return [
                "success" => false,
                "message" => "Invalid security token.",
                "httpStatus" => 403
            ];
        }

        if ($id <= 0) {
            return [
                "success" => false,
                "message" => "Invalid project ID.",
                "httpStatus" => 400
            ];
        }

        if (!in_array($direction, ["up", "down"], true)) {
            return [
                "success" => false,
                "message" => "Direction must be up or down.",
                "httpStatus" => 400
            ];
        }

        if (!$this->project->findById($id)) {
            return [
                "success" => false,
                "message" => "Project not found.",
                "httpStatus" => 404
            ];
        }

        $moved = $this->project->move($id, $direction);

        if (!$moved) {
            return [
                "success" => false,
                "message" => "Project cannot be moved any further in that direction.",
                "httpStatus" => 409
            ];
        }

        return [
            "success" => true,
            "message" => "Project position updated successfully."
        ];
    }

    // Delete a project (admin only)
    public function deleteProject(int $id, array $data): array
    {
        if (!$this->isAdminAuthenticated()) {
            return [
                "success" => false,
                "message" => "Admin authentication required.",
                "httpStatus" => 401
            ];
        }

        if (!$this->verifyCsrfToken($data)) {
            return [
                "success" => false,
                "message" => "Invalid security token.",
                "httpStatus" => 403
            ];
        }

        if ($id <= 0) {
            return [
                "success" => false,
                "message" => "Invalid project ID.",
                "httpStatus" => 400
            ];
        }

        if (!$this->project->delete($id)) {
            return [
                "success" => false,
                "message" => "Project not found.",
                "httpStatus" => 404
            ];
        }

        return [
            "success" => true,
            "message" => "Project deleted successfully."
        ];
    }
}

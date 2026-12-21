<?php

declare(strict_types=1);

require_once __DIR__ . "/../models/Contact.php";

class ContactController
{
    private Contact $contact;

    public function __construct(Contact $contact)
    {
        $this->contact = $contact;
    }

    // Submit Contact Message
    public function submit(array $data): array
    {
        $name = trim($data["name"] ?? "");
        $email = trim($data["email"] ?? "");
        $subject = trim($data["subject"] ?? "");
        $message = trim($data["message"] ?? "");

        // Check required fields
        if (
            $name === "" ||
            $email === "" ||
            $subject === "" ||
            $message === ""
        ) {
            return [
                "success" => false,
                "message" => "All fields are required."
            ];
        }

        // Validate email
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return [
                "success" => false,
                "message" => "Please enter a valid email address."
            ];
        }

        // Validate field lengths
        if (
            mb_strlen($name) > 100 ||
            mb_strlen($email) > 255 ||
            mb_strlen($subject) > 150 ||
            mb_strlen($message) > 5000
        ) {
            return [
                "success" => false,
                "message" => "One or more fields exceed the allowed length."
            ];
        }

        // Save contact message
        try {
            $messageId = $this->contact->create([
                "name" => $name,
                "email" => $email,
                "subject" => $subject,
                "message" => $message
            ]);

            return [
                "success" => true,
                "message" => "Your message has been sent successfully.",
                "messageId" => $messageId
            ];
        } catch (PDOException $e) {
            error_log("Contact submission error: " . $e->getMessage());

            return [
                "success" => false,
                "message" => "Unable to send your message right now. Please try again later."
            ];
        }
    }
}

<?php
// =============================================
// JBP Digital Hub - Projects API
// Upload this file to Hostinger root folder
// =============================================

// Allow requests from any origin (Netlify -> Hostinger)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, X-Auth-Token");
header("Content-Type: application/json");

// Handle browser preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Secret token to protect write operations
define('SECRET_TOKEN', 'JBP2026ADMIN_SECRET');

// File where projects are stored on server
define('DATA_FILE', __DIR__ . '/projects_data.json');

// Create file if it doesn't exist yet
if (!file_exists(DATA_FILE)) {
    file_put_contents(DATA_FILE, json_encode(["projects" => []]));
}

// ---- GET: Return all projects ----
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo file_get_contents(DATA_FILE);
    exit();
}

// ---- POST: Save projects (requires auth token) ----
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = isset($_SERVER['HTTP_X_AUTH_TOKEN']) ? $_SERVER['HTTP_X_AUTH_TOKEN'] : '';

    if ($token !== SECRET_TOKEN) {
        http_response_code(401);
        echo json_encode(["error" => "Unauthorized"]);
        exit();
    }

    $body = file_get_contents('php://input');
    $data = json_decode($body, true);

    if ($data === null) {
        http_response_code(400);
        echo json_encode(["error" => "Invalid JSON data"]);
        exit();
    }

    file_put_contents(DATA_FILE, json_encode($data));
    echo json_encode(["success" => true]);
    exit();
}

http_response_code(405);
echo json_encode(["error" => "Method not allowed"]);

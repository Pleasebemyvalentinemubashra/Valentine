<?php
// Serve static files
$path = $_SERVER['REQUEST_URI'];

// Remove query string
$path = parse_url($path, PHP_URL_PATH);

// Remove leading slash
$path = ltrim($path, '/');

// If root, serve index.html
if (empty($path) || $path === '/') {
    readfile(__DIR__ . '/../index.html');
    exit;
}

// If requesting a file, serve it
$file = __DIR__ . '/../' . $path;

if (file_exists($file) && is_file($file)) {
    // Set correct content type
    $ext = pathinfo($file, PATHINFO_EXTENSION);
    $mimes = [
        'html' => 'text/html',
        'css' => 'text/css',
        'js' => 'application/javascript',
        'json' => 'application/json',
        'png' => 'image/png',
        'jpg' => 'image/jpeg',
        'gif' => 'image/gif',
        'svg' => 'image/svg+xml',
        'mp4' => 'video/mp4'
    ];
    
    header('Content-Type: ' . ($mimes[$ext] ?? 'application/octet-stream'));
    readfile($file);
    exit;
}

// 404
http_response_code(404);
echo '404 Not Found';
?>

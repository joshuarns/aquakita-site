<?php
/**
 * Contact form endpoint for the React site (cPanel / PHP 8+).
 * Receives multipart/form-data from src/lib/contact.js and replies with JSON.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

$config = require __DIR__ . '/config.php';

function respond(int $status, bool $ok, string $message = ''): never
{
    http_response_code($status);
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, false, 'Método no permitido.');
}

// Only accept requests coming from the site itself.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = ($_SERVER['HTTPS'] ?? '') === 'on' ? 'https://' : 'http://';
$host .= $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '' && $origin !== $host && !in_array($origin, $config['allowed_origins'], true)) {
    respond(403, false, 'Origen no permitido.');
}

// Honeypot: bots fill every field.
if (!empty($_POST['website'])) {
    respond(200, true);
}

// Simple per-IP rate limit stored in the system temp dir.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$bucket = sys_get_temp_dir() . '/aquakita_contact_' . hash('sha256', $ip);
$now = time();
$hits = is_file($bucket) ? (json_decode((string) file_get_contents($bucket), true) ?: []) : [];
$hits = array_values(array_filter($hits, fn ($t) => $t > $now - $config['rate_limit']['window']));
if (count($hits) >= $config['rate_limit']['max']) {
    respond(429, false, 'Has enviado demasiados mensajes. Inténtalo más tarde.');
}

$clean = static function (string $key, int $max = 200): string {
    $value = trim((string) ($_POST[$key] ?? ''));
    $value = str_replace(["\r", "\n", "\0"], ' ', $value);
    return mb_substr(strip_tags($value), 0, $max);
};

$data = [
    'Nombre'   => $clean('nombre'),
    'Empresa'  => $clean('empresa'),
    'Email'    => $clean('email'),
    'Teléfono' => $clean('telefono', 50),
    'País'     => $clean('pais', 80),
    'Ciudad'   => $clean('ciudad', 80),
];
$product = mb_substr(strip_tags(trim((string) ($_POST['producto'] ?? ''))), 0, 3000);

if ($data['Nombre'] === '' || !filter_var($data['Email'], FILTER_VALIDATE_EMAIL)) {
    respond(422, false, 'Por favor escribe tu nombre y un email válido.');
}

$lines = [];
foreach ($data as $label => $value) {
    $lines[] = sprintf('%s: %s', $label, $value !== '' ? $value : '—');
}
$lines[] = '';
$lines[] = '¿En qué producto está interesado?';
$lines[] = $product !== '' ? $product : '—';
$lines[] = '';
$sourcePage = $clean('origen', 200);
if ($sourcePage !== '') {
    $lines[] = 'Página: ' . $sourcePage;
}
$lines[] = 'Enviado desde: ' . ($_SERVER['HTTP_REFERER'] ?? $host);

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: ' . mb_encode_mimeheader($config['from_name']) . ' <' . $config['from'] . '>',
    'Reply-To: ' . $data['Email'],
    'X-Mailer: PHP/' . PHP_VERSION,
];

$sent = mail(
    $config['to'],
    mb_encode_mimeheader($config['subject'] . ' — ' . $data['Nombre']),
    implode("\n", $lines),
    implode("\r\n", $headers),
    '-f' . $config['from']
);

if (!$sent) {
    respond(500, false, 'No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.');
}

$hits[] = $now;
@file_put_contents($bucket, json_encode($hits), LOCK_EX);

respond(200, true, 'Mensaje enviado.');

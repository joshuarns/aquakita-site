<?php
/**
 * SEO admin API (cPanel / PHP 8.1+), used by the panel at /admin/seo/.
 *
 * Store: public_html/seo.json (read by the site on every visit, see src/lib/seoOverrides.js).
 * Saving a page also rewrites the <head> of its prerendered HTML (public_html/<ruta>/index.html)
 * and its entry in sitemap.xml, so crawlers get the new metadata without a rebuild.
 *
 *   GET  ?action=session         → { authenticated, configured, csrf }
 *   POST ?action=login           { password }
 *   POST ?action=logout
 *   POST ?action=save            { path, seo: {…}, defaults: { title, description, image }, report: {…} }
 *   POST ?action=sync            re-applies every override to the HTML (run on every panel login)
 *   POST ?action=import          { pages: {…} }
 *   GET  ?action=report          analysis results (score, page title…) of every page
 *   POST ?action=report          { pages: { "/ruta/": { score, title, bad, ok, top } } }
 * Every POST except login needs the X-CSRF-Token header.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

$config = require __DIR__ . '/seo-config.php';

const ROOT = __DIR__ . '/..';
const STORE = ROOT . '/seo.json';
const SEED = __DIR__ . '/data/seo-seed.json';
// Analysis results live apart from seo.json so the file every visitor loads stays small.
const REPORT = __DIR__ . '/data/seo-report.json';
const FIELDS = ['title', 'description', 'focusKeyword', 'canonical', 'noindex', 'nofollow', 'ogTitle', 'ogDescription', 'ogImage'];

function respond(int $status, array $data): never
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(int $status, string $message): never
{
    respond($status, ['ok' => false, 'message' => $message]);
}

// ---------------------------------------------------------------------------
// Session & auth
// ---------------------------------------------------------------------------
$https = ($_SERVER['HTTPS'] ?? '') === 'on' || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
session_name('aq_seo');
session_set_cookie_params([
    'lifetime' => 0,
    'path' => rtrim(dirname($_SERVER['SCRIPT_NAME'] ?? '/api/seo.php'), '/') . '/', // works in sub-folders too
    'secure' => $https,
    'httponly' => true,
    'samesite' => 'Strict',
]);
session_start();

$authenticated = !empty($_SESSION['seo_admin']) && ($_SESSION['seo_expires'] ?? 0) > time();
if (empty($_SESSION['csrf'])) {
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
}

$action = (string) ($_GET['action'] ?? '');
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET' && $action === 'session') {
    respond(200, [
        'ok' => true,
        'authenticated' => $authenticated,
        'configured' => $config['password_hash'] !== '',
        'csrf' => $_SESSION['csrf'],
    ]);
}

if ($method === 'GET' && $action === 'report') {
    if (!$authenticated) {
        fail(401, 'Tu sesión terminó. Vuelve a entrar para continuar.');
    }
    $report = is_file(REPORT) ? json_decode((string) file_get_contents(REPORT), true) : null;
    respond(200, ['ok' => true, 'pages' => is_array($report['pages'] ?? null) ? $report['pages'] : []]);
}

if ($method !== 'POST') {
    fail(405, 'Método no permitido.');
}

$input = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($input)) {
    $input = [];
}

if ($action === 'login') {
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $bucket = sys_get_temp_dir() . '/aquakita_seo_login_' . hash('sha256', $ip);
    $now = time();
    $hits = is_file($bucket) ? (json_decode((string) file_get_contents($bucket), true) ?: []) : [];
    $hits = array_values(array_filter($hits, fn ($t) => $t > $now - $config['login_limit']['window']));
    if (count($hits) >= $config['login_limit']['max']) {
        fail(429, 'Demasiados intentos fallidos. Espera 15 minutos y vuelve a intentarlo.');
    }
    if ($config['password_hash'] === '') {
        fail(503, 'El panel aún no tiene contraseña. Configúrala en api/seo-config.php.');
    }
    if (!password_verify((string) ($input['password'] ?? ''), $config['password_hash'])) {
        $hits[] = $now;
        file_put_contents($bucket, json_encode($hits));
        usleep(400000);
        fail(401, 'Contraseña incorrecta. Revisa mayúsculas y vuelve a intentarlo.');
    }
    session_regenerate_id(true);
    $_SESSION['seo_admin'] = true;
    $_SESSION['seo_expires'] = $now + (int) $config['session_lifetime'];
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
    respond(200, ['ok' => true, 'authenticated' => true, 'csrf' => $_SESSION['csrf']]);
}

if (!hash_equals($_SESSION['csrf'], (string) ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? ''))) {
    fail(403, 'La sesión no es válida. Recarga la página y vuelve a intentarlo.');
}

if ($action === 'logout') {
    $_SESSION = [];
    session_destroy();
    respond(200, ['ok' => true]);
}

if (!$authenticated) {
    fail(401, 'Tu sesión terminó. Vuelve a entrar para continuar.');
}

// ---------------------------------------------------------------------------
// Store
// ---------------------------------------------------------------------------
function read_store(): array
{
    $file = is_file(STORE) ? STORE : (is_file(SEED) ? SEED : null);
    $data = $file ? json_decode((string) file_get_contents($file), true) : null;
    $data = is_array($data) ? $data : [];
    $data['version'] = 1;
    $data['pages'] = is_array($data['pages'] ?? null) ? $data['pages'] : [];
    return $data;
}

function write_file(string $file, string $contents): void
{
    $tmp = $file . '.' . bin2hex(random_bytes(4)) . '.tmp';
    if (file_put_contents($tmp, $contents) === false || !rename($tmp, $file)) {
        @unlink($tmp);
        fail(500, 'No se pudo guardar ' . basename($file) . '. Revisa en cPanel que la carpeta tenga permisos 755 y el archivo 644.');
    }
}

function write_store(array $data): void
{
    $data['updatedAt'] = gmdate('c');
    ksort($data['pages']);
    write_file(STORE, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n");
}

/** '/proyectos/' → public_html/proyectos/index.html (only prerendered pages can be edited). */
function page_file(string $path): ?string
{
    if (!preg_match('#^/(?:[a-z0-9][a-z0-9-]*/)*$#', $path)) {
        return null;
    }
    $file = ROOT . $path . 'index.html';
    return is_file($file) ? $file : null;
}

function clean_text(mixed $value, int $max): string
{
    $value = trim(strip_tags(str_replace(["\r", "\n", "\0"], ' ', (string) $value)));
    return mb_substr(preg_replace('/\s+/u', ' ', $value) ?? '', 0, $max);
}

function clean_url(mixed $value): string
{
    $value = clean_text($value, 500);
    if ($value === '') {
        return '';
    }
    if (preg_match('#^/[^\s"<>]*$#', $value) || filter_var($value, FILTER_VALIDATE_URL) && preg_match('#^https?://#i', $value)) {
        return $value;
    }
    fail(422, "URL no válida: {$value}");
}

function clean_page(array $seo): array
{
    $page = [
        'title' => clean_text($seo['title'] ?? '', 200),
        'description' => clean_text($seo['description'] ?? '', 400),
        'focusKeyword' => clean_text($seo['focusKeyword'] ?? '', 100),
        'canonical' => clean_url($seo['canonical'] ?? ''),
        'noindex' => !empty($seo['noindex']),
        'nofollow' => !empty($seo['nofollow']),
        'ogTitle' => clean_text($seo['ogTitle'] ?? '', 200),
        'ogDescription' => clean_text($seo['ogDescription'] ?? '', 400),
        'ogImage' => clean_url($seo['ogImage'] ?? ''),
    ];
    return $page;
}

// ---------------------------------------------------------------------------
// HTML <head> and sitemap patching
// ---------------------------------------------------------------------------
function absolute_url(string $url, string $site): string
{
    return preg_match('#^https?://#i', $url) ? $url : $site . '/' . ltrim($url, '/');
}

/**
 * Tags to write for one page. With $defaults (the values declared in code) every tag is
 * known; without them (re-sync after a deploy) only overridden tags are touched (null = leave).
 * Mirrors src/components/seo/Seo.jsx.
 */
function head_tags(string $path, array $o, ?array $d, string $site): array
{
    $pick = fn (string ...$values) => array_values(array_filter($values, fn ($v) => $v !== ''))[0] ?? null;

    $title = $pick($o['title'] ?? '', $d['title'] ?? '');
    $description = $pick($o['description'] ?? '', $d['description'] ?? '');
    $canonical = ($o['canonical'] ?? '') !== '' ? absolute_url($o['canonical'], $site) : ($d !== null ? $site . $path : null);
    $ogTitle = $pick($o['ogTitle'] ?? '', $title ?? '');
    $ogDescription = $pick($o['ogDescription'] ?? '', $description ?? '');
    $image = $pick($o['ogImage'] ?? '', $d['image'] ?? '');
    $image = $image !== null ? absolute_url($image, $site) : null;
    $robots = implode(', ', array_filter([!empty($o['noindex']) ? 'noindex' : '', !empty($o['nofollow']) ? 'nofollow' : '']));

    return [
        'title' => $title,
        'description' => $description,
        'robots' => $robots === '' ? false : $robots, // false = remove the tag
        'canonical' => $canonical,
        'og:title' => $ogTitle,
        'og:description' => $ogDescription,
        'og:url' => $canonical,
        'og:image' => $image,
        'twitter:title' => $ogTitle,
        'twitter:description' => $ogDescription,
        'twitter:image' => $image,
    ];
}

/** Replaces the first match of $pattern with $tag (or inserts it before </head>) and drops duplicates. */
function set_head_tag(string $html, string $pattern, ?string $tag): string
{
    $done = false;
    $html = preg_replace_callback($pattern, function () use (&$done, $tag) {
        if ($done || $tag === null) {
            return '';
        }
        $done = true;
        return $tag;
    }, $html) ?? $html;
    if (!$done && $tag !== null) {
        $html = preg_replace('#</head>#i', "  {$tag}\n  </head>", $html, 1) ?? $html;
    }
    return $html;
}

function patch_html(string $html, array $tags): string
{
    $e = fn (string $v) => htmlspecialchars($v, ENT_QUOTES | ENT_HTML5, 'UTF-8');

    foreach ($tags as $key => $value) {
        if ($value === null) {
            continue; // unknown → keep what the build wrote
        }
        [$pattern, $tag] = match (true) {
            $key === 'title' => ['#<title\b[^>]*>.*?</title>#is', "<title data-seo-default>{$e($value)}</title>"],
            $key === 'canonical' => ['#<link\b(?=[^>]*\brel="canonical")[^>]*>#i', "<link data-seo-default rel=\"canonical\" href=\"{$e($value)}\"/>"],
            str_starts_with($key, 'og:') => [
                '#<meta\b(?=[^>]*\bproperty="' . preg_quote($key, '#') . '")[^>]*>#i',
                "<meta data-seo-default property=\"{$key}\" content=\"{$e($value)}\"/>",
            ],
            default => [
                '#<meta\b(?=[^>]*\bname="' . preg_quote($key, '#') . '")[^>]*>#i',
                $value === false ? null : "<meta data-seo-default name=\"{$key}\" content=\"{$e($value)}\"/>",
            ],
        };
        $html = set_head_tag($html, $pattern, $tag);
    }
    return $html;
}

/** Writes the page's tags into its HTML. Returns true when the file changed. */
function apply_page(string $path, array $override, ?array $defaults, string $site): bool
{
    $file = page_file($path);
    if ($file === null) {
        return false;
    }
    $html = (string) file_get_contents($file);
    $patched = patch_html($html, head_tags($path, $override, $defaults, $site));
    if ($patched === $html) {
        return false;
    }
    write_file($file, $patched);
    return true;
}

/** Keeps sitemap.xml in step with noindex. */
function update_sitemap(array $pages, string $site): void
{
    $file = ROOT . '/sitemap.xml';
    if (!is_file($file)) {
        return;
    }
    $xml = (string) file_get_contents($file);
    $original = $xml;
    foreach ($pages as $path => $page) {
        $loc = htmlspecialchars($site . $path, ENT_XML1);
        $entry = '#\s*<url><loc>' . preg_quote($loc, '#') . '</loc>.*?</url>#s';
        $listed = preg_match($entry, $xml) === 1;
        if (!empty($page['noindex']) && $listed) {
            $xml = preg_replace($entry, '', $xml) ?? $xml;
        } elseif (empty($page['noindex']) && !$listed && page_file($path) !== null) {
            $xml = str_replace('</urlset>', "  <url><loc>{$loc}</loc><lastmod>" . gmdate('Y-m-d') . "</lastmod></url>\n</urlset>", $xml);
        }
    }
    if ($xml !== $original) {
        write_file($file, $xml);
    }
}

function update_report(array $pages): void
{
    $report = is_file(REPORT) ? json_decode((string) file_get_contents(REPORT), true) : null;
    $report = is_array($report['pages'] ?? null) ? $report : ['pages' => []];
    foreach ($pages as $path => $entry) {
        if (!is_string($path) || !is_array($entry) || page_file($path) === null || !is_numeric($entry['score'] ?? null)) {
            continue;
        }
        $report['pages'][$path] = [
            'score' => max(0, min(100, (int) $entry['score'])),
            'title' => clean_text($entry['title'] ?? '', 200),
            'bad' => max(0, (int) ($entry['bad'] ?? 0)),
            'ok' => max(0, (int) ($entry['ok'] ?? 0)),
            'top' => clean_text($entry['top'] ?? '', 200),
            'checkedAt' => gmdate('c'),
        ];
    }
    if (!is_dir(dirname(REPORT))) {
        mkdir(dirname(REPORT), 0755, true);
    }
    ksort($report['pages']);
    write_file(REPORT, json_encode($report, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n");
}

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------
$site = rtrim($config['site_url'], '/');
$lock = fopen(sys_get_temp_dir() . '/aquakita_seo.lock', 'c');
flock($lock, LOCK_EX);

switch ($action) {
    case 'save':
        $path = (string) ($input['path'] ?? '');
        if (page_file($path) === null) {
            fail(404, 'No se encontró esta página en el servidor. Publica el build más reciente y vuelve a intentarlo.');
        }
        $page = clean_page(is_array($input['seo'] ?? null) ? $input['seo'] : []);
        $d = is_array($input['defaults'] ?? null) ? $input['defaults'] : [];
        $defaults = [
            'title' => clean_text($d['title'] ?? '', 200),
            'description' => clean_text($d['description'] ?? '', 400),
            'image' => clean_url($d['image'] ?? ''),
        ];

        $store = read_store();
        $page['updatedAt'] = gmdate('c');
        $store['pages'][$path] = $page;
        write_store($store);
        apply_page($path, $page, $defaults, $site);
        update_sitemap([$path => $page], $site);
        if (is_array($input['report'] ?? null)) {
            update_report([$path => $input['report']]);
        }
        respond(200, ['ok' => true, 'page' => $page]);

    case 'report':
        update_report(is_array($input['pages'] ?? null) ? $input['pages'] : []);
        respond(200, ['ok' => true]);

    case 'sync':
        // A new build overwrites the HTML (and sitemap) with the values in the repository.
        // Re-apply every override; only files that actually differ are rewritten.
        $store = read_store();
        $synced = 0;
        foreach ($store['pages'] as $path => $page) {
            $synced += apply_page((string) $path, $page, null, $site) ? 1 : 0;
        }
        update_sitemap($store['pages'], $site);
        if (!is_file(STORE) && $store['pages']) {
            write_store($store); // first run: materialise the seed shipped with the build
        }
        respond(200, ['ok' => true, 'synced' => $synced]);

    case 'import':
        if (!is_array($input['pages'] ?? null)) {
            fail(422, 'El archivo no tiene el formato de seo.json.');
        }
        $store = read_store();
        $imported = 0;
        foreach ($input['pages'] as $path => $seo) {
            if (is_string($path) && is_array($seo) && page_file($path) !== null) {
                $store['pages'][$path] = clean_page($seo) + ['updatedAt' => gmdate('c')];
                apply_page($path, $store['pages'][$path], null, $site);
                $imported++;
            }
        }
        update_sitemap($store['pages'], $site);
        write_store($store);
        respond(200, ['ok' => true, 'imported' => $imported]);

    default:
        fail(400, 'Acción desconocida.');
}

<?php
/**
 * SEO admin panel (/admin/seo/) settings. Edit directly in cPanel (File Manager).
 *
 * To set or change the password, generate its hash in cPanel → Terminal (or any PHP 8):
 *   php -r "echo password_hash('TU-CONTRASEÑA', PASSWORD_DEFAULT), PHP_EOL;"
 * and paste the result between the quotes of 'password_hash'. While it is empty
 * nobody can log in.
 */
return [
    'password_hash' => '',

    // Used to build absolute URLs (canonical, Open Graph, sitemap).
    'site_url' => 'https://aquakita.com',

    // Failed login attempts allowed per IP in the time window (seconds).
    'login_limit' => ['max' => 5, 'window' => 900],

    // Session lifetime in seconds.
    'session_lifetime' => 60 * 60 * 8,
];

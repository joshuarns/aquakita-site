<?php
/**
 * Contact form settings. Edit these values directly in cPanel (File Manager)
 * after uploading the build — no rebuild needed.
 */
return [
    // Where leads are delivered (comma-separated for several recipients).
    'to' => 'ventas@aquakita.com',

    // Sender address. Must belong to the domain hosted in cPanel or mail may be rejected.
    'from' => 'no-reply@aquakita.com',
    'from_name' => 'Aquakita Web',

    'subject' => 'Nuevo contacto desde aquakita.com',

    // Origins allowed to post to this endpoint (empty = same origin only).
    'allowed_origins' => ['https://aquakita.com', 'https://www.aquakita.com'],

    // Basic flood protection: max submissions per IP in the time window (seconds).
    'rate_limit' => ['max' => 5, 'window' => 3600],
];

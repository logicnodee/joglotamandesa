<?php

/**
 * Forward Vercel requests to normal index.php
 */

// Suppress deprecation warnings on Vercel
error_reporting(E_ALL & ~E_DEPRECATED);
ini_set('display_errors', 'Off');

// Create required storage directories
$storagePath = '/tmp/storage';
if (!is_dir($storagePath)) {
    mkdir($storagePath, 0777, true);
    mkdir($storagePath . '/framework/cache/data', 0777, true);
    mkdir($storagePath . '/framework/views', 0777, true);
    mkdir($storagePath . '/framework/sessions', 0777, true);
    mkdir($storagePath . '/logs', 0777, true);
}

require __DIR__ . '/../public/index.php';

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

// Copy SQLite database to /tmp so it can create lock/wal files (Vercel is read-only)
$sourceDb = __DIR__ . '/../database/database.sqlite';
$targetDb = '/tmp/database.sqlite';
if (file_exists($sourceDb) && !file_exists($targetDb)) {
    copy($sourceDb, $targetDb);
}
// Fix Laravel path stripping for /api routes on Vercel
$_SERVER['SCRIPT_NAME'] = '/index.php';

require __DIR__ . '/../public/index.php';

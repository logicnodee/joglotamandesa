<?php

/**
 * Forward Vercel requests to normal index.php
 */

// Suppress deprecation warnings on Vercel
error_reporting(E_ALL & ~E_DEPRECATED);
ini_set('display_errors', 'Off');

require __DIR__ . '/../public/index.php';

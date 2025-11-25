<?php
header('Content-Type: text/plain; charset=utf-8');
require_once 'db_config.php';

$id = isset($_POST['id']) ? intval($_POST['id']) : 0;
if (!$id) {
    http_response_code(400);
    echo 'Invalid';
    exit;
}

$sql = "DELETE FROM tasks WHERE id={$id}";
if ($conn->query($sql) === TRUE) {
    echo 'deleted';
} else {
    http_response_code(500);
    echo 'Error: ' . $conn->error;
}
?>
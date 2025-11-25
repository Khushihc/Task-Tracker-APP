<?php
header('Content-Type: text/plain; charset=utf-8');
require_once 'db_config.php';

$title = isset($_POST['title']) ? $conn->real_escape_string(trim($_POST['title'])) : '';
$description = isset($_POST['description']) ? $conn->real_escape_string(trim($_POST['description'])) : '';
$assignee = isset($_POST['assignee']) ? $conn->real_escape_string(trim($_POST['assignee'])) : '';
$due_date = isset($_POST['due_date']) ? $conn->real_escape_string(trim($_POST['due_date'])) : null;

if ($title === '') {
    http_response_code(400);
    echo 'Title required';
    exit;
}

$sql = "INSERT INTO tasks (title, description, assignee, status, due_date) VALUES ('{$title}', '{$description}', '{$assignee}', 'todo', " . ($due_date ? "'{$due_date}'" : 'NULL') . ")";
if ($conn->query($sql) === TRUE) {
    echo 'success';
} else {
    http_response_code(500);
    echo 'Error: ' . $conn->error;
}
?>
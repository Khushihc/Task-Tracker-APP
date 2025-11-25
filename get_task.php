<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'db_config.php';

$sql = "SELECT id, title, description, assignee, status, DATE_FORMAT(due_date, '%Y-%m-%d') as due_date, created_at FROM tasks ORDER BY id DESC";
$result = $conn->query($sql);
$out = [];
while ($row = $result->fetch_assoc()) {
    $out[] = $row;
}
echo json_encode($out);
?>
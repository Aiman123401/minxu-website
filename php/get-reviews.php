<?php
// php/get-reviews.php - Fetch Customer Reviews from Database

header('Content-Type: application/json');
require_once 'config.php';

$limit = isset($_GET['limit']) ? intval($_GET['limit']) : null;

$sql = "SELECT * FROM reviews ORDER BY review_date DESC";

if ($limit) {
    $sql .= " LIMIT $limit";
}

$result = $conn->query($sql);

$reviews = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $reviews[] = $row;
    }
    
    echo json_encode([
        'success' => true,
        'reviews' => $reviews,
        'count' => count($reviews)
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'No reviews found',
        'reviews' => []
    ]);
}

$conn->close();
?>
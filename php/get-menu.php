<?php
// php/get-menu.php - Fetch Menu Items from Database

header('Content-Type: application/json');
require_once 'config.php';

// Get optional parameters
$limit = isset($_GET['limit']) ? intval($_GET['limit']) : null;
$category = isset($_GET['category']) ? sanitize_input($_GET['category']) : null;

// Build SQL query
$sql = "SELECT * FROM products WHERE 1=1";

if ($category && $category !== 'all') {
    $sql .= " AND category = '$category'";
}

$sql .= " ORDER BY product_id DESC";

if ($limit) {
    $sql .= " LIMIT $limit";
}

$result = $conn->query($sql);

$products = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $products[] = $row;
    }
    
    echo json_encode([
        'success' => true,
        'products' => $products,
        'count' => count($products)
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'No products found',
        'products' => []
    ]);
}

$conn->close();
?>
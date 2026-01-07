<?php
// php/get-stores.php - Fetch Store Locations from Database

header('Content-Type: application/json');
require_once 'config.php';

$sql = "SELECT * FROM stores ORDER BY store_id";
$result = $conn->query($sql);

$stores = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $stores[] = $row;
    }
    
    echo json_encode([
        'success' => true,
        'stores' => $stores,
        'count' => count($stores)
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'No stores found',
        'stores' => []
    ]);
}

$conn->close();
?>
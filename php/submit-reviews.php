<?php
// php/submit-review.php - Handle Review Submission

header('Content-Type: application/json');
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    $customer_name = sanitize_input($_POST['customer_name']);
    $rating = intval($_POST['rating']);
    $review_text = sanitize_input($_POST['review_text']);
    
    // Validation
    if (empty($customer_name) || empty($rating) || empty($review_text)) {
        echo json_encode([
            'success' => false,
            'message' => 'Please fill in all fields'
        ]);
        exit;
    }
    
    if ($rating < 1 || $rating > 5) {
        echo json_encode([
            'success' => false,
            'message' => 'Rating must be between 1 and 5'
        ]);
        exit;
    }
    
    // Insert into database
    $sql = "INSERT INTO reviews (customer_name, rating, review_text) 
            VALUES ('$customer_name', $rating, '$review_text')";
    
    if ($conn->query($sql)) {
        echo json_encode([
            'success' => true,
            'message' => 'Thank you for your review!'
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Failed to submit review. Please try again.'
        ]);
    }
    
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method'
    ]);
}

$conn->close();
?>
<?php
// admin/dashboard.php - Admin Dashboard
require_once '../php/config.php';

if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header('Location: login.php');
    exit;
}

// Get statistics
$total_products = $conn->query("SELECT COUNT(*) as count FROM products")->fetch_assoc()['count'];
$total_orders = $conn->query("SELECT COUNT(*) as count FROM orders")->fetch_assoc()['count'];
$total_reviews = $conn->query("SELECT COUNT(*) as count FROM reviews")->fetch_assoc()['count'];
$total_messages = $conn->query("SELECT COUNT(*) as count FROM contact_messages")->fetch_assoc()['count'];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard - MinXu</title>
    <link rel="stylesheet" href="../css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        .admin-nav {
            background: var(--text-dark);
            padding: 1rem 0;
            margin-bottom: 2rem;
        }
        .admin-nav .container {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .admin-nav h2 {
            color: white;
        }
        .admin-nav a {
            color: white;
            margin-left: 1rem;
            padding: 8px 15px;
            background: var(--primary-color);
            border-radius: 5px;
        }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }
        .stat-card {
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            color: white;
            padding: 2rem;
            border-radius: 15px;
            text-align: center;
        }
        .stat-card i {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        .stat-number {
            font-size: 2.5rem;
            font-weight: 700;
        }
        .stat-label {
            font-size: 1.1rem;
            opacity: 0.9;
        }
        .menu-buttons {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin-top: 2rem;
        }
        .menu-btn {
            padding: 2rem;
            background: white;
            border: 2px solid var(--primary-color);
            border-radius: 10px;
            text-align: center;
            cursor: pointer;
            transition: all 0.3s;
        }
        .menu-btn:hover {
            background: var(--primary-color);
            color: white;
            transform: translateY(-5px);
        }
        .menu-btn i {
            font-size: 2rem;
            margin-bottom: 0.5rem;
            display: block;
        }
    </style>
</head>
<body>
    <nav class="admin-nav">
        <div class="container">
            <h2>MinXu Admin Dashboard</h2>
            <div>
                <a href="../index.html">View Website</a>
                <a href="logout.php">Logout</a>
            </div>
        </div>
    </nav>

    <div class="container">
        <h1 class="section-title">Dashboard Overview</h1>
        
        <div class="stats-grid">
            <div class="stat-card">
                <i class="fas fa-box"></i>
                <div class="stat-number"><?php echo $total_products; ?></div>
                <div class="stat-label">Total Products</div>
            </div>
            
            <div class="stat-card">
                <i class="fas fa-shopping-cart"></i>
                <div class="stat-number"><?php echo $total_orders; ?></div>
                <div class="stat-label">Total Orders</div>
            </div>
            
            <div class="stat-card">
                <i class="fas fa-star"></i>
                <div class="stat-number"><?php echo $total_reviews; ?></div>
                <div class="stat-label">Customer Reviews</div>
            </div>
            
            <div class="stat-card">
                <i class="fas fa-envelope"></i>
                <div class="stat-number"><?php echo $total_messages; ?></div>
                <div class="stat-label">Messages</div>
            </div>
        </div>

        <h2 class="section-title">Management Options</h2>
        <div class="menu-buttons">
            <a href="manage-products.php" class="menu-btn">
                <i class="fas fa-ice-cream"></i>
                <h3>Manage Products</h3>
            </a>
            
            <a href="manage-orders.php" class="menu-btn">
                <i class="fas fa-list"></i>
                <h3>View Orders</h3>
            </a>
            
            <a href="manage-stores.php" class="menu-btn">
                <i class="fas fa-store"></i>
                <h3>Manage Stores</h3>
            </a>
            
            <a href="manage-reviews.php" class="menu-btn">
                <i class="fas fa-comments"></i>
                <h3>Manage Reviews</h3>
            </a>
            
            <a href="view-messages.php" class="menu-btn">
                <i class="fas fa-inbox"></i>
                <h3>View Messages</h3>
            </a>
        </div>
    </div>
</body>
</html>
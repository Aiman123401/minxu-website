<?php
// admin/manage-products.php - Manage Products
require_once '../php/config.php';

if (!isset($_SESSION['admin_logged_in'])) {
    header('Location: login.php');
    exit;
}

$message = '';

// Handle Add Product
if (isset($_POST['add_product'])) {
    $name = sanitize_input($_POST['product_name']);
    $category = sanitize_input($_POST['category']);
    $description = sanitize_input($_POST['description']);
    $price = floatval($_POST['price']);
    $image_url = sanitize_input($_POST['image_url']);
    
    $sql = "INSERT INTO products (product_name, category, description, price, image_url) 
            VALUES ('$name', '$category', '$description', $price, '$image_url')";
    
    if ($conn->query($sql)) {
        $message = '<div class="success-msg">Product added successfully!</div>';
    }
}

// Handle Delete Product
if (isset($_GET['delete'])) {
    $id = intval($_GET['delete']);
    $conn->query("DELETE FROM products WHERE product_id = $id");
    $message = '<div class="success-msg">Product deleted successfully!</div>';
}

// Get all products
$products = $conn->query("SELECT * FROM products ORDER BY product_id DESC");
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage Products - MinXu Admin</title>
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
        .admin-nav h2 { color: white; }
        .admin-nav a {
            color: white;
            margin-left: 1rem;
            padding: 8px 15px;
            background: var(--primary-color);
            border-radius: 5px;
        }
        .form-container {
            background: white;
            padding: 2rem;
            border-radius: 15px;
            box-shadow: var(--shadow);
            margin-bottom: 3rem;
        }
        .form-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1rem;
        }
        .form-group {
            display: flex;
            flex-direction: column;
        }
        .form-group label {
            margin-bottom: 0.5rem;
            font-weight: 600;
        }
        .form-group input, .form-group select, .form-group textarea {
            padding: 10px;
            border: 2px solid #ddd;
            border-radius: 8px;
            font-size: 1rem;
        }
        .success-msg {
            background: #4CAF50;
            color: white;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 1rem;
        }
        .products-table {
            width: 100%;
            background: white;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: var(--shadow);
        }
        .products-table th {
            background: var(--primary-color);
            color: white;
            padding: 1rem;
            text-align: left;
        }
        .products-table td {
            padding: 1rem;
            border-bottom: 1px solid #eee;
        }
        .action-btn {
            padding: 5px 10px;
            margin: 0 5px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }
        .delete-btn { background: #f44336; color: white; }
    </style>
</head>
<body>
    <nav class="admin-nav">
        <div class="container">
            <h2>Manage Products</h2>
            <div>
                <a href="dashboard.php">Dashboard</a>
                <a href="logout.php">Logout</a>
            </div>
        </div>
    </nav>

    <div class="container">
        <?php echo $message; ?>
        
        <div class="form-container">
            <h2>Add New Product</h2>
            <form method="POST">
                <div class="form-grid">
                    <div class="form-group">
                        <label>Product Name*</label>
                        <input type="text" name="product_name" required>
                    </div>
                    
                    <div class="form-group">
                        <label>Category*</label>
                        <select name="category" required>
                            <option value="Ice Cream">Ice Cream</option>
                            <option value="Drinks">Drinks</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label>Price (RM)*</label>
                        <input type="number" step="0.01" name="price" required>
                    </div>
                    
                    <div class="form-group">
                        <label>Image URL*</label>
                        <input type="text" name="image_url" placeholder="images/product.jpg" required>
                    </div>
                </div>
                
                <div class="form-group" style="margin-top: 1rem;">
                    <label>Description</label>
                    <textarea name="description" rows="3"></textarea>
                </div>
                
                <button type="submit" name="add_product" class="btn btn-primary" style="margin-top: 1rem;">
                    <i class="fas fa-plus"></i> Add Product
                </button>
            </form>
        </div>

        <h2 class="section-title">All Products</h2>
        <table class="products-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <?php while ($product = $products->fetch_assoc()): ?>
                <tr>
                    <td><?php echo $product['product_id']; ?></td>
                    <td><img src="../<?php echo $product['image_url']; ?>" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;"></td>
                    <td><?php echo $product['product_name']; ?></td>
                    <td><?php echo $product['category']; ?></td>
                    <td>RM <?php echo number_format($product['price'], 2); ?></td>
                    <td>
                        <button class="action-btn delete-btn" onclick="if(confirm('Delete this product?')) window.location='?delete=<?php echo $product['product_id']; ?>'">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </td>
                </tr>
                <?php endwhile; ?>
            </tbody>
        </table>
    </div>
</body>
</html>
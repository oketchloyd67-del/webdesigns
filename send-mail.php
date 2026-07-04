<?php
// ============================================
// EMAIL CONFIGURATION - CHANGE THIS ONE LINE
// ============================================
$to_email = "your-email@example.com"; // CHANGE THIS TO YOUR EMAIL
$site_name = "Bitcoiner's Web Designs";

// ============================================
// PROCESS FORMS
// ============================================
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    if (isset($_POST['form_type']) && $_POST['form_type'] == 'contact') {
        handleContactForm();
    } elseif (isset($_POST['form_type']) && $_POST['form_type'] == 'order') {
        handleOrderForm();
    }
}

// ============================================
// CONTACT FORM
// ============================================
function handleContactForm() {
    global $to_email, $site_name;
    
    $name = sanitizeInput($_POST['name'] ?? '');
    $email = sanitizeInput($_POST['email'] ?? '');
    $phone = sanitizeInput($_POST['phone'] ?? '');
    $message = sanitizeInput($_POST['message'] ?? '');
    
    if (empty($name) || empty($email) || empty($message)) {
        echo json_encode(['status' => 'error', 'message' => 'Please fill in all required fields.']);
        exit;
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['status' => 'error', 'message' => 'Please enter a valid email address.']);
        exit;
    }
    
    $subject = "New Contact Form - $site_name";
    
    $email_body = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; color: #333; }
            .container { max-width: 600px; padding: 20px; }
            .header { background: #f7931a; color: white; padding: 15px; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
            .field { margin: 10px 0; padding: 8px 0; border-bottom: 1px solid #eee; }
            .label { font-weight: bold; color: #1a1a2e; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h2>📧 New Contact Form Submission</h2>
            </div>
            <div class='content'>
                <div class='field'>
                    <span class='label'>👤 Name:</span> $name
                </div>
                <div class='field'>
                    <span class='label'>📧 Email:</span> $email
                </div>
                <div class='field'>
                    <span class='label'>📱 Phone:</span> " . ($phone ?: 'Not provided') . "
                </div>
                <div class='field'>
                    <span class='label'>💬 Message:</span><br>
                    <p style='margin-top:5px;'>$message</p>
                </div>
                <div class='field'>
                    <span class='label'>📅 Date:</span> " . date('Y-m-d H:i:s') . "
                </div>
            </div>
        </div>
    </body>
    </html>
    ";
    
    $headers = "MIME-Version: 1.0\r\n";
    $headers .= "Content-type: text/html; charset=UTF-8\r\n";
    $headers .= "From: $email\r\n";
    $headers .= "Reply-To: $email\r\n";
    
    if (mail($to_email, $subject, $email_body, $headers)) {
        echo json_encode(['status' => 'success', 'message' => '✅ Thank you! We\'ll get back to you soon.']);
    } else {
        echo json_encode(['status' => 'error', 'message' => '❌ Failed to send. Please try again.']);
    }
}

// ============================================
// ORDER FORM
// ============================================
function handleOrderForm() {
    global $to_email, $site_name;
    
    $plan_name = sanitizeInput($_POST['planName'] ?? '');
    $plan_price = sanitizeInput($_POST['planPrice'] ?? '');
    $full_name = sanitizeInput($_POST['fullName'] ?? '');
    $email = sanitizeInput($_POST['email'] ?? '');
    $phone = sanitizeInput($_POST['phone'] ?? '');
    $company = sanitizeInput($_POST['company'] ?? '');
    $customizations = sanitizeInput($_POST['customizations'] ?? '');
    $timeline = sanitizeInput($_POST['timeline'] ?? '');
    
    if (empty($full_name) || empty($email) || empty($phone) || empty($plan_name)) {
        echo json_encode(['status' => 'error', 'message' => 'Please fill in all required fields.']);
        exit;
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['status' => 'error', 'message' => 'Please enter a valid email address.']);
        exit;
    }
    
    $subject = "🛒 New Order - $plan_name";
    
    $email_body = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; color: #333; }
            .container { max-width: 600px; padding: 20px; }
            .header { background: #f7931a; color: white; padding: 15px; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
            .field { margin: 10px 0; padding: 8px 0; border-bottom: 1px solid #eee; }
            .label { font-weight: bold; color: #1a1a2e; }
            .price { font-size: 20px; color: #f7931a; font-weight: bold; }
            .highlight { background: #fff3e0; padding: 10px; border-left: 4px solid #f7931a; margin: 5px 0; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h2>🛒 New Order Received!</h2>
            </div>
            <div class='content'>
                <h3 style='color:#1a1a2e;'>📋 Order Details</h3>
                <div class='highlight'>
                    <div class='field'><span class='label'>📦 Plan:</span> $plan_name</div>
                    <div class='field'><span class='label'>💰 Price:</span> <span class='price'>$plan_price</span></div>
                </div>
                
                <h3 style='color:#1a1a2e; margin-top:20px;'>👤 Customer Information</h3>
                <div class='field'><span class='label'>👤 Full Name:</span> $full_name</div>
                <div class='field'><span class='label'>📧 Email:</span> $email</div>
                <div class='field'><span class='label'>📱 Phone:</span> $phone</div>
                <div class='field'><span class='label'>🏢 Company:</span> " . ($company ?: 'Not provided') . "</div>
                
                <h3 style='color:#1a1a2e; margin-top:20px;'>⚙️ Customizations</h3>
                <div class='field'><span class='label'>📝 Customizations:</span><br>" . ($customizations ?: 'No customizations requested') . "</div>
                <div class='field'><span class='label'>⏰ Timeline:</span> $timeline</div>
                <div class='field'><span class='label'>📅 Order Date:</span> " . date('Y-m-d H:i:s') . "</div>
            </div>
        </div>
    </body>
    </html>
    ";
    
    $headers = "MIME-Version: 1.0\r\n";
    $headers .= "Content-type: text/html; charset=UTF-8\r\n";
    $headers .= "From: $email\r\n";
    $headers .= "Reply-To: $email\r\n";
    
    if (mail($to_email, $subject, $email_body, $headers)) {
        // Send confirmation to customer
        sendCustomerConfirmation($email, $full_name, $plan_name);
        echo json_encode(['status' => 'success', 'message' => '✅ Order placed! We\'ll contact you within 24 hours.']);
    } else {
        echo json_encode(['status' => 'error', 'message' => '❌ Failed to submit order. Please try again.']);
    }
}

// ============================================
// CUSTOMER CONFIRMATION EMAIL
// ============================================
function sendCustomerConfirmation($customer_email, $customer_name, $plan_name) {
    global $site_name;
    
    $subject = "Order Confirmation - $site_name";
    
    $message = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; color: #333; }
            .container { max-width: 600px; padding: 20px; margin: auto; }
            .header { background: #f7931a; color: white; padding: 15px; border-radius: 8px 8px 0 0; text-align: center; }
            .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h2>✅ Order Confirmation</h2>
            </div>
            <div class='content'>
                <p>Dear <strong>$customer_name</strong>,</p>
                <p>Thank you for choosing <strong>$site_name</strong>!</p>
                <p>We have received your order for the <strong>$plan_name</strong> plan.</p>
                <p>Our team will review your requirements and contact you within 24 hours.</p>
                <p>Best regards,<br><strong>$site_name Team</strong></p>
            </div>
        </div>
    </body>
    </html>
    ";
    
    $headers = "MIME-Version: 1.0\r\n";
    $headers .= "Content-type: text/html; charset=UTF-8\r\n";
    $headers .= "From: $site_name <noreply@bitcoinersweb.com>\r\n";
    
    mail($customer_email, $subject, $message, $headers);
}

// ============================================
// SANITIZATION
// ============================================
function sanitizeInput($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}
?>
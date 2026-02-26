# API Testing Examples

Use these examples to test the API with tools like Postman or curl.

## Testing with cURL

### 1. Get All Products
```bash
curl -X GET http://localhost:5000/api/products
```

### 2. Get Single Product (ID: 1)
```bash
curl -X GET http://localhost:5000/api/products/1
```

### 3. Search Products
```bash
curl -X GET "http://localhost:5000/api/search?q=petha"
```

### 4. Submit Contact Form
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Raj Kumar",
    "email": "raj@example.com",
    "phone": "9876543210",
    "message": "I want to order Anguri Petha for my celebration"
  }'
```

### 5. Place Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "Priya Sharma",
    "customer_email": "priya@example.com",
    "customer_phone": "9988776655",
    "product_id": 1,
    "quantity": 2,
    "delivery_address": "Sector 31, Noida, UP 201301"
  }'
```

### 6. Submit Testimonial
```bash
curl -X POST http://localhost:5000/api/testimonials \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Anjali Patel",
    "email": "anjali@example.com",
    "rating": 5,
    "message": "Excellent petha sweets! Quality is unmatched. Will definitely order again."
  }'
```

### 7. Get Dashboard Statistics
```bash
curl -X GET http://localhost:5000/api/stats
```

### 8. Get All Orders (Admin)
```bash
curl -X GET http://localhost:5000/api/admin/orders
```

### 9. Get All Contacts (Admin)
```bash
curl -X GET http://localhost:5000/api/admin/contacts
```

### 10. Update Order Status
```bash
curl -X PUT http://localhost:5000/api/admin/orders/1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "delivered"
  }'
```

### 11. Approve Testimonial
```bash
curl -X PUT http://localhost:5000/api/admin/testimonials/1
```

---

## Testing with Postman

1. Open Postman (https://www.postman.com/)
2. Create a new request
3. Select method (GET, POST, PUT)
4. Enter URL (e.g., http://localhost:5000/api/products)
5. For POST requests, go to Body tab → Select JSON → Paste data
6. Click Send

---

## Sample Test Data

### Contact Form Test Data
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9123456789",
  "message": "I'm interested in bulk order for my event. Can you provide quote?"
}
```

### Order Test Data
```json
{
  "customer_name": "Neha Singh",
  "customer_email": "neha@example.com",
  "customer_phone": "9234567890",
  "product_id": 3,
  "quantity": 5,
  "delivery_address": "Sector 18, Faridabad, HR 121001"
}
```

### Testimonial Test Data
```json
{
  "name": "Amit Kumar",
  "email": "amit@example.com",
  "rating": 5,
  "message": "The taste of Rakesh Petha House sweets is authentic and amazing. Best petha in the city!"
}
```

---

## Expected Responses

### Successful Contact Submission
```json
{
  "success": true,
  "message": "Thank you! We will contact you soon.",
  "id": 1
}
```

### Successful Order Submission
```json
{
  "success": true,
  "message": "Order placed successfully!",
  "orderId": 1,
  "total_price": 500
}
```

### Successful Testimonial Submission
```json
{
  "success": true,
  "message": "Thank you for your testimonial!",
  "id": 1
}
```

### Get Products Response
```json
[
  {
    "id": 1,
    "name": "Anguri Petha",
    "description": "Famous grape-shaped petha sweet with authentic traditional recipe",
    "price": 250,
    "category": "classic",
    "image": null,
    "created_at": "2026-01-28 10:30:00"
  },
  ...
]
```

### Get Statistics Response
```json
{
  "products": 6,
  "orders": 5,
  "revenue": 2500,
  "contacts": 3
}
```

---

## Error Response Examples

### Invalid Email
```json
{
  "error": "Invalid email format"
}
```

### Missing Fields
```json
{
  "error": "All fields are required"
}
```

### Product Not Found
```json
{
  "error": "Product not found"
}
```

---

## JavaScript Fetch Examples

### Fetch Products
```javascript
fetch('http://localhost:5000/api/products')
  .then(response => response.json())
  .then(products => console.log(products))
  .catch(error => console.error('Error:', error));
```

### Submit Contact Form
```javascript
const formData = {
  name: "John Doe",
  email: "john@example.com",
  phone: "9876543210",
  message: "I want to order"
};

fetch('http://localhost:5000/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
})
  .then(response => response.json())
  .then(data => console.log('Success:', data))
  .catch(error => console.error('Error:', error));
```

### Place Order
```javascript
const orderData = {
  customer_name: "John Doe",
  customer_email: "john@example.com",
  customer_phone: "9876543210",
  product_id: 1,
  quantity: 2,
  delivery_address: "123 Main St"
};

fetch('http://localhost:5000/api/orders', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(orderData)
})
  .then(response => response.json())
  .then(data => console.log('Order placed:', data))
  .catch(error => console.error('Error:', error));
```

---

## Testing Checklist

- [ ] Test all products load
- [ ] Test search functionality
- [ ] Test contact form submission
- [ ] Test order placement
- [ ] Test testimonial submission
- [ ] Test admin order update
- [ ] Test admin testimonial approval
- [ ] Test statistics endpoint
- [ ] Test error handling
- [ ] Test with invalid data

---

**Happy Testing! 🧪**

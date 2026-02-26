# 🍬 Rakesh Petha House - Full Stack Website

A complete, fully functional e-commerce website for a premium Petha sweets shop with backend API and admin dashboard.

## ✨ Features

### Frontend
- ✅ **Responsive Design** - Mobile, Tablet, Desktop optimized
- ✅ **Modern UI** - Professional, attractive design
- ✅ **Smooth Animations** - Beautiful scroll and hover effects
- ✅ **Hamburger Menu** - Mobile-friendly navigation
- ✅ **Shopping Cart** - Local storage based cart functionality
- ✅ **Product Catalog** - Dynamic product loading from backend
- ✅ **Contact Form** - Backend integrated form submission
- ✅ **Gallery** - Beautiful image showcase
- ✅ **Testimonials** - Customer reviews section
- ✅ **Notifications** - User-friendly toast notifications

### Backend
- ✅ **Express.js Server** - RESTful API backend
- ✅ **SQLite Database** - Local database for data persistence
- ✅ **REST APIs** - Complete API endpoints for all operations
- ✅ **CORS Enabled** - Cross-origin requests support
- ✅ **Data Validation** - Input validation for all endpoints
- ✅ **Error Handling** - Proper error responses

### Admin Dashboard
- ✅ **Statistics Dashboard** - Orders, Revenue, Products, Messages stats
- ✅ **Order Management** - View and update order status
- ✅ **Contact Management** - View all contact messages
- ✅ **Testimonial Approval** - Moderate customer testimonials
- ✅ **Product Management** - View all products
- ✅ **Responsive Admin UI** - Works on all devices

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Navigate to project directory:**
```bash
cd "e:\Programming\CAP 785 Web Optimizing\New folder"
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the server:**
```bash
npm start
```

The server will run at `http://localhost:5000`

### Accessing the Website

- **Website**: http://localhost:5000/
- **Admin Dashboard**: http://localhost:5000/admin.html

## 📁 Project Structure

```
rakesh-petha-house/
├── index.html          # Main website
├── admin.html          # Admin dashboard
├── styles.css          # Website styles
├── script.js           # Website JavaScript
├── server.js           # Express backend server
├── package.json        # Node.js dependencies
├── database.db         # SQLite database (auto-created)
└── README.md           # This file
```

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/search?q=keyword` - Search products

### Contact & Orders
- `POST /api/contact` - Submit contact form
- `POST /api/orders` - Place an order
- `POST /api/testimonials` - Submit testimonial

### Admin
- `GET /api/admin/contacts` - Get all contacts
- `GET /api/admin/orders` - Get all orders
- `PUT /api/admin/orders/:id` - Update order status
- `PUT /api/admin/testimonials/:id` - Approve testimonial
- `GET /api/stats` - Get dashboard statistics

## 📝 API Examples

### Get Products
```bash
curl http://localhost:5000/api/products
```

### Submit Contact Form
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "message": "I want to order petha sweets"
  }'
```

### Place Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "John Doe",
    "customer_email": "john@example.com",
    "customer_phone": "9876543210",
    "product_id": 1,
    "quantity": 2,
    "delivery_address": "123 Main St, City"
  }'
```

## 🎨 Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #d4af37;      /* Gold */
    --secondary-color: #8b4513;    /* Brown */
    --dark-color: #2c1810;         /* Dark Brown */
    --light-color: #f5f5f5;        /* Light Gray */
}
```

### Products
Default products are auto-created in the database. To add more:
1. Open admin dashboard
2. View products section
3. Products are stored in SQLite database

### Phone Numbers
Edit contact information in `index.html`:
- Line 212: Phone number 1
- Line 213: Phone number 2

## 📱 Responsive Design

### Breakpoints
- **Desktop**: Full layout (1200px+)
- **Tablet**: Adjusted grid (769px - 1199px)
- **Mobile**: Single column, hamburger menu (below 768px)
- **Small Mobile**: Optimized for small screens (below 480px)

## 🔒 Security Notes

⚠️ **Important**: This is a development setup. For production:
1. Add proper authentication for admin panel
2. Use environment variables for sensitive data
3. Implement rate limiting
4. Add HTTPS
5. Use production-grade database
6. Add input sanitization
7. Implement proper session management

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
lsof -i :5000
kill -9 <PID>
```

### Database Issues
```bash
# Delete database to reset
rm database.db

# Restart server to recreate
npm start
```

### CORS Errors
Make sure the frontend URL matches the API_URL in script.js

## 📧 Contact Form Storage

All contact form submissions are automatically stored in the SQLite database under the `contacts` table and can be viewed in the admin dashboard.

## 💾 Database

- **Database Type**: SQLite3
- **Database File**: `database.db` (auto-created)
- **Tables**: products, contacts, orders, testimonials

## 🎓 Learning Resources

- Express.js: https://expressjs.com/
- SQLite: https://www.sqlite.org/
- REST API: https://restfulapi.net/
- Frontend Responsive Design: https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design

## 📄 License

This project is for educational and business purposes.

## 🎉 Features to Add

Future enhancements:
- [ ] Payment gateway integration (Razorpay, Stripe)
- [ ] Email notifications for orders
- [ ] SMS updates for customers
- [ ] Product image uploads
- [ ] Customer accounts and login
- [ ] Order tracking page
- [ ] Inventory management
- [ ] Analytics and reports
- [ ] Multi-language support
- [ ] Advanced search and filters

## 📞 Support

For issues or questions, contact:
- Phone: 9756898005 / 9779956565
- Location: Rakesh Petha House

---

**Made with ❤️ for Rakesh Petha House**

# 🍬 Rakesh Petha House - Complete Setup Guide

## Step-by-Step Installation & Usage

### ✅ Part 1: Prerequisites Check

Before starting, make sure you have:
- Windows 10/11 or Mac/Linux
- Administrator access to install software
- Internet connection

### 📦 Part 2: Install Node.js

1. **Download Node.js**
   - Visit: https://nodejs.org/
   - Download LTS (Long Term Support) version
   - Run the installer and follow instructions
   - Default installation is fine

2. **Verify Installation**
   - Open Command Prompt (Win+R, type `cmd`)
   - Type: `node --version` (should show v14 or higher)
   - Type: `npm --version` (should show 6 or higher)

### 🚀 Part 3: Start the Website

#### Option 1: Using Batch File (Easiest - Windows Only)
1. Open the project folder
2. Double-click `start.bat`
3. Wait for "🚀 Starting Server..." message
4. Open browser and go to: http://localhost:5000/

#### Option 2: Using Command Prompt (All Platforms)
1. Open Command Prompt or Terminal
2. Navigate to project folder:
   ```bash
   cd "e:\Programming\CAP 785 Web Optimizing\New folder"
   ```
3. Install dependencies (first time only):
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. Open browser to: http://localhost:5000/

### 🌐 Part 4: Accessing the Website

Once server is running, open your browser:

**Customer Website:**
- http://localhost:5000/
- Full website with products, gallery, contact form
- Responsive design works on all devices
- Can add products to cart and submit orders

**Admin Dashboard:**
- http://localhost:5000/admin.html
- View all orders and their status
- View contact messages
- Manage testimonials
- View product inventory
- See sales statistics

### 📝 Part 5: Using the Website

#### As a Customer:
1. Browse products on homepage
2. Click "Order Now" on any product
3. View product details
4. Fill contact form to inquire
5. Scroll through gallery
6. Read testimonials

#### As Admin:
1. Go to http://localhost:5000/admin.html
2. View overview dashboard with statistics
3. Click "Orders" to manage all orders
4. Change order status (pending → processing → delivered)
5. View contact messages from customers
6. Approve customer testimonials
7. Monitor all products

### 🛠️ Part 6: API Testing (Optional)

Test API endpoints using tools like:
- **Postman**: https://www.postman.com/downloads/
- **Insomnia**: https://insomnia.rest/download
- **curl** command line

Example API calls:

**Get all products:**
```
GET http://localhost:5000/api/products
```

**Submit contact form:**
```
POST http://localhost:5000/api/contact
Content-Type: application/json

{
  "name": "Your Name",
  "email": "your@email.com",
  "phone": "9876543210",
  "message": "Your message here"
}
```

**Place an order:**
```
POST http://localhost:5000/api/orders
Content-Type: application/json

{
  "customer_name": "John Doe",
  "customer_email": "john@example.com",
  "customer_phone": "9876543210",
  "product_id": 1,
  "quantity": 2,
  "delivery_address": "123 Main St, City"
}
```

### 📱 Part 7: Test Responsive Design

1. Open website in browser
2. Press F12 to open Developer Tools
3. Click device toggle icon (top-left)
4. Select different devices:
   - iPhone X/11/12
   - iPad
   - Desktop
   - Custom sizes

Watch how layout adjusts beautifully!

### 🔧 Part 8: Customization

#### Change Branding
- Edit `index.html` and `admin.html`
- Search for "Rakesh Petha House"
- Replace with your business name
- Update phone numbers
- Change colors in `styles.css`

#### Change Colors
Edit `styles.css` line 8-14:
```css
:root {
    --primary-color: #d4af37;      /* Change to your color */
    --secondary-color: #8b4513;    /* Change to your color */
    --dark-color: #2c1810;         /* Change to your color */
}
```

#### Add Products
Products are auto-created in database. To add more:
1. Edit `server.js` line 85-90
2. Add new products in `defaultProducts` array
3. Restart server

### 📊 Part 9: Database

The website uses SQLite database (auto-created):
- File: `database.db`
- Contains: products, orders, contacts, testimonials
- **No setup needed** - automatic!

To reset database:
1. Close the server
2. Delete `database.db` file
3. Restart server
4. Database recreates automatically

### ⚠️ Part 10: Troubleshooting

**Error: "Port 5000 is already in use"**
- Solution: Change port in `server.js` line 7
- Or: Close other applications using port 5000

**Error: "Cannot find module 'express'"**
- Solution: Run `npm install` again

**Website not loading**
- Check: Is server running? (should see "🍬 Server running!")
- Check: Is address http://localhost:5000/ ?
- Check: Is firewall blocking port 5000?

**Database not working**
- Delete `database.db`
- Restart server
- Database recreates automatically

**Admin dashboard showing spinner**
- Wait 2-3 seconds
- Refresh page (F5)
- Check browser console (F12) for errors

### 📈 Part 11: Production Deployment

For deploying to internet:
1. Use cloud platforms like:
   - Heroku
   - AWS
   - DigitalOcean
   - Vercel
   - Netlify (frontend only)

2. Use real database like:
   - PostgreSQL
   - MySQL
   - MongoDB

3. Add security:
   - Admin authentication
   - HTTPS certificate
   - Rate limiting
   - Input validation

4. Add email notifications:
   - Configure SMTP
   - Send order confirmations
   - Send customer notifications

### 🎓 Part 12: Next Steps

Future improvements you can add:
- [ ] Payment gateway (Razorpay, Stripe)
- [ ] Email notifications
- [ ] SMS alerts
- [ ] Customer accounts
- [ ] Order tracking
- [ ] Search products
- [ ] Filter by category
- [ ] Product reviews
- [ ] Wishlist feature
- [ ] Multi-language

### 📞 Support

If you need help:
1. Check README.md file
2. Check error messages
3. Check browser console (F12 → Console tab)
4. Google the error message
5. Contact support

### ✨ Features Summary

Your website has:
✅ Mobile-first responsive design
✅ Beautiful animations
✅ Product catalog
✅ Shopping cart
✅ Contact form
✅ Image gallery
✅ Customer testimonials
✅ Admin dashboard
✅ Order management
✅ Message tracking
✅ REST API
✅ SQLite database
✅ Easy customization

### 🎉 You're All Set!

Your full-stack e-commerce website is ready!

**Quick Start Commands:**
```bash
# Install dependencies
npm install

# Start server
npm start

# Visit website
http://localhost:5000/

# Visit admin
http://localhost:5000/admin.html
```

**Made with ❤️ for Rakesh Petha House**

Happy coding! 🚀

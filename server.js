const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Database setup
const dbPath = path.join(__dirname, 'database.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Database connection error:', err);
    } else {
        console.log('Connected to SQLite database');
        initializeDatabase();
    }
});

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Initialize database tables
function initializeDatabase() {
    // Create products table
    db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        price REAL,
        category TEXT,
        image TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Create contacts table
    db.run(`CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        message TEXT NOT NULL,
        status TEXT DEFAULT 'new',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Create orders table
    db.run(`CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT NOT NULL,
        customer_email TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        product_id INTEGER,
        quantity INTEGER DEFAULT 1,
        total_price REAL,
        delivery_address TEXT,
        status TEXT DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(product_id) REFERENCES products(id)
    )`);

    // Create testimonials table
    db.run(`CREATE TABLE IF NOT EXISTS testimonials (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        rating INTEGER,
        message TEXT NOT NULL,
        approved INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Insert default products if table is empty
    db.all('SELECT COUNT(*) as count FROM products', (err, rows) => {
        if (rows && rows[0].count === 0) {
            const defaultProducts = [
                { name: 'Anguri Petha', description: 'Famous grape-shaped petha sweet with authentic traditional recipe', price: 250, category: 'classic' },
                { name: 'Premium White Petha', description: 'Finest quality white petha with premium ingredients', price: 300, category: 'premium' },
                { name: 'Colored Petha', description: 'Special colored petha varieties for unique taste experience', price: 280, category: 'special' },
                { name: 'Paan Petha', description: 'Delightful paan flavored petha with authentic taste', price: 320, category: 'special' },
                { name: 'Galdele Petha', description: 'Traditional galdele variety with rich flavor', price: 270, category: 'classic' },
                { name: 'Cherry Petha', description: 'Premium petha with cherry flavor and toppings', price: 350, category: 'premium' }
            ];

            defaultProducts.forEach(product => {
                db.run(
                    'INSERT INTO products (name, description, price, category) VALUES (?, ?, ?, ?)',
                    [product.name, product.description, product.price, product.category]
                );
            });
        }
    });

    console.log('Database initialized successfully');
}

// ============= API ROUTES =============

// GET all products
app.get('/api/products', (req, res) => {
    db.all('SELECT * FROM products ORDER BY created_at DESC', (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// GET single product
app.get('/api/products/:id', (req, res) => {
    const { id } = req.params;
    db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (!row) {
            res.status(404).json({ error: 'Product not found' });
            return;
        }
        res.json(row);
    });
});

// POST contact form
app.post('/api/contact', (req, res) => {
    const { name, email, phone, message } = req.body;

    // Validation
    if (!name || !email || !phone || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Invalid email format' });
    }

    db.run(
        'INSERT INTO contacts (name, email, phone, message) VALUES (?, ?, ?, ?)',
        [name, email, phone, message],
        function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.status(201).json({
                success: true,
                message: 'Thank you! We will contact you soon.',
                id: this.lastID
            });
        }
    );
});

// POST order
app.post('/api/orders', (req, res) => {
    const { customer_name, customer_email, customer_phone, product_id, quantity, delivery_address } = req.body;

    if (!customer_name || !customer_email || !customer_phone || !product_id || !quantity) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    // Get product price
    db.get('SELECT price FROM products WHERE id = ?', [product_id], (err, product) => {
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        const total_price = product.price * quantity;

        db.run(
            'INSERT INTO orders (customer_name, customer_email, customer_phone, product_id, quantity, total_price, delivery_address) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [customer_name, customer_email, customer_phone, product_id, quantity, total_price, delivery_address],
            function (err) {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                res.status(201).json({
                    success: true,
                    message: 'Order placed successfully!',
                    orderId: this.lastID,
                    total_price: total_price
                });
            }
        );
    });
});

// POST testimonial
app.post('/api/testimonials', (req, res) => {
    const { name, email, rating, message } = req.body;

    if (!name || !email || !rating || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    if (rating < 1 || rating > 5) {
        return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    db.run(
        'INSERT INTO testimonials (name, email, rating, message) VALUES (?, ?, ?, ?)',
        [name, email, rating, message],
        function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.status(201).json({
                success: true,
                message: 'Thank you for your testimonial!',
                id: this.lastID
            });
        }
    );
});

// GET approved testimonials
app.get('/api/testimonials', (req, res) => {
    db.all('SELECT name, rating, message FROM testimonials WHERE approved = 1 ORDER BY created_at DESC LIMIT 6', (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// ADMIN: GET all contacts
app.get('/api/admin/contacts', (req, res) => {
    // In production, add proper authentication here
    db.all('SELECT * FROM contacts ORDER BY created_at DESC', (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// ADMIN: GET all orders
app.get('/api/admin/orders', (req, res) => {
    db.all(`SELECT o.*, p.name as product_name FROM orders o 
            LEFT JOIN products p ON o.product_id = p.id 
            ORDER BY o.created_at DESC`, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// ADMIN: Update order status
app.put('/api/admin/orders/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
        return res.status(400).json({ error: 'Status is required' });
    }

    db.run('UPDATE orders SET status = ? WHERE id = ?', [status, id], function (err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ success: true, message: 'Order status updated' });
    });
});

// ADMIN: Approve testimonial
app.put('/api/admin/testimonials/:id', (req, res) => {
    const { id } = req.params;

    db.run('UPDATE testimonials SET approved = 1 WHERE id = ?', [id], function (err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ success: true, message: 'Testimonial approved' });
    });
});

// Search products
app.get('/api/search', (req, res) => {
    const { q } = req.query;

    if (!q) {
        return res.status(400).json({ error: 'Search query is required' });
    }

    db.all(
        'SELECT * FROM products WHERE name LIKE ? OR description LIKE ? ORDER BY created_at DESC',
        [`%${q}%`, `%${q}%`],
        (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json(rows);
        }
    );
});

// Get statistics (for dashboard)
app.get('/api/stats', (req, res) => {
    Promise.all([
        new Promise((resolve) => {
            db.get('SELECT COUNT(*) as count FROM products', (err, row) => {
                resolve(row.count);
            });
        }),
        new Promise((resolve) => {
            db.get('SELECT COUNT(*) as count FROM orders', (err, row) => {
                resolve(row.count);
            });
        }),
        new Promise((resolve) => {
            db.get('SELECT SUM(total_price) as total FROM orders', (err, row) => {
                resolve(row.total || 0);
            });
        }),
        new Promise((resolve) => {
            db.get('SELECT COUNT(*) as count FROM contacts', (err, row) => {
                resolve(row.count);
            });
        })
    ]).then(([products, orders, revenue, contacts]) => {
        res.json({ products, orders, revenue, contacts });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`\n🍬 Rakesh Petha House Server Running!`);
    console.log(`✅ Server running at http://localhost:${PORT}`);
    console.log(`📊 API Base: http://localhost:${PORT}/api`);
    console.log(`🔑 Admin Panel: http://localhost:${PORT}/admin\n`);
});

// Close database on app exit
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) console.error(err);
        console.log('Database connection closed');
        process.exit(0);
    });
});

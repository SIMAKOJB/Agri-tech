const mysql = require('mysql2');
require('dotenv').config();

// Create MySQL connection
const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'afrifarm',
    port: process.env.DB_PORT || 3306
});

// Connect to database
connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL database:', err.message);
        // Try to create database if it doesn't exist
        if (err.code === 'ER_BAD_DB_ERROR') {
            console.log('Database does not exist. Attempting to create it...');
            createDatabase();
        }
        return;
    }
    console.log('Connected to MySQL database');
});

function createDatabase() {
    const adminConnection = mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        port: process.env.DB_PORT || 3306
    });

    adminConnection.connect((err) => {
        if (err) {
            console.error('Error connecting to MySQL server:', err.message);
            return;
        }

        adminConnection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'afrifarm'}`, (err) => {
            if (err) {
                console.error('Error creating database:', err.message);
                return;
            }
            
            console.log('Database created successfully');
            adminConnection.end();
            
            // Now try to connect again
            connection.connect((err) => {
                if (err) {
                    console.error('Error connecting to database after creation:', err.message);
                    return;
                }
                console.log('Connected to MySQL database');
                
                // Run schema initialization
                initializeDatabase();
            });
        });
    });
}

function initializeDatabase() {
    // Read and execute schema file
    const fs = require('fs');
    const path = require('path');
    const schemaPath = path.join(__dirname, '../../database/schema.sql');
    
    fs.readFile(schemaPath, 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading schema file:', err.message);
            return;
        }
        
        const statements = data.split(';').filter(stmt => stmt.trim().length > 0);
        
        let completed = 0;
        statements.forEach(statement => {
            connection.query(statement + ';', (err) => {
                if (err) {
                    console.error('Error executing schema statement:', err.message);
                }
                
                completed++;
                if (completed === statements.length) {
                    console.log('Database schema initialized successfully');
                    
                    // Insert sample data
                    insertSampleData();
                }
            });
        });
    });
}

function insertSampleData() {
    // Insert sample market prices
    // use python to get the exact rice in each country 
    const samplePrices = [
        ['Maize', 1.2, 'up', 'Nairobi'],
        ['Beans', 2.5, 'down', 'Kampala'],
        ['Tomatoes', 1.8, 'up', 'Nairobi'],
        ['Bananas', 0.8, 'stable', 'Arusha'],
        ['Potatoes', 1.0, 'up', 'Nakuru'],
        ['Avocado', 2.2, 'down', 'Nairobi'],
        ['Wheat', 1.5, 'stable', 'Addis Ababa'],
        ['Rice', 1.8, 'up', 'Dar es Salaam']
    ];
    
    connection.query('DELETE FROM market_prices', (err) => {
        if (err) {
            console.error('Error clearing market prices:', err.message);
            return;
        }
        
        samplePrices.forEach(price => {
            connection.query(
                'INSERT INTO market_prices (crop_name, price, trend, location) VALUES (?, ?, ?, ?)',
                price,
                (err) => {
                    if (err) {
                        console.error('Error inserting sample price:', err.message);
                    }
                }
            );
        });
        
        console.log('Sample market prices inserted');
    });
    
    // Insert sample advisory content
    const sampleAdvisory = [
        ['Pest Control Strategies', 'Learn about organic and sustainable pest control methods that protect your crops without harming the environment.', 'pest-control'],
        ['Weather Alert: Rain Expected', 'Heavy rains are expected in the region next week. Prepare your fields accordingly to prevent soil erosion.', 'weather'],
        ['Soil Management Techniques', 'Discover techniques to improve soil health and fertility for better crop yields and sustainable farming.', 'soil'],
        ['Efficient Irrigation Methods', 'Explore water-efficient irrigation techniques that can help conserve water while ensuring your crops get enough moisture.', 'irrigation'],
        ['Composting Best Practices', 'Learn how to create high-quality compost from farm waste to improve soil fertility naturally.', 'soil'],
        ['Crop Rotation Guide', 'Understand the benefits of crop rotation and how to implement it effectively on your farm.', 'general']
    ];
    
    connection.query('DELETE FROM advisory_content', (err) => {
        if (err) {
            console.error('Error clearing advisory content:', err.message);
            return;
        }
        
        sampleAdvisory.forEach(item => {
            connection.query(
                'INSERT INTO advisory_content (title, content, category) VALUES (?, ?, ?)',
                item,
                (err) => {
                    if (err) {
                        console.error('Error inserting advisory content:', err.message);
                    }
                }
            );
        });
        
        console.log('Sample advisory content inserted');
    });
}

module.exports = connection;
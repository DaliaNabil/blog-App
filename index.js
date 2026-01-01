const express = require("express");
const mysql = require('mysql2');

const app = express();
const port = 3000;

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    port: 3306,
    database: 'app',
    multipleStatements: true 
});

connection.connect((err) => {
    if (err) {
        console.log('DB Connection Error:', err.message);
    } else {
        console.log("DB connected");
        
       
    }
});

const sql1 = `
        CREATE TABLE IF NOT EXISTS Suppliers (
            SupplierID INT AUTO_INCREMENT PRIMARY KEY,
            SupplierName VARCHAR(255),
            ContactNumber VARCHAR(255)
        );
        CREATE TABLE IF NOT EXISTS Products (
            ProductID INT AUTO_INCREMENT PRIMARY KEY,
            ProductName VARCHAR(255),
            Price DECIMAL(10,2),
            StockQuantity INT,
            SupplierID INT,
            FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
        );
        CREATE TABLE IF NOT EXISTS Sales (
            SaleID INT AUTO_INCREMENT PRIMARY KEY,
            ProductID INT,
            QuantitySold INT,
            SaleDate DATE,
            FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
        );`;

    connection.query(sql1, (err) => {
        if (err) throw err;
        console.log("Task 1: Tables Created.");

        connection.query("ALTER TABLE Products ADD Category VARCHAR(50);", () => {
            console.log("Task 2: Category Added.");

            connection.query("ALTER TABLE Products DROP COLUMN Category;", () => {
                console.log("Task 3: Category Removed.");

                connection.query("ALTER TABLE Suppliers MODIFY COLUMN ContactNumber VARCHAR(15);", () => {
                    console.log("Task 4: ContactNumber Modified.");

                    connection.query("ALTER TABLE Products MODIFY COLUMN ProductName VARCHAR(255) NOT NULL;", () => {
                        console.log("Task 5: ProductName is now NOT NULL.");

                     
                        const sql6 = `
                            INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES ('FreshFoods', '01001234567');
                            INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES 
                            ('Milk', 15.00, 50, 1), ('Bread', 10.00, 30, 1), ('Eggs', 20.00, 40, 1);
                            INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (1, 2, '2025-05-20');`;
                        
                        connection.query(sql6, (err) => {
                            if (err) throw err;
                            console.log("Task 6: Data Inserted.");

                           
                            connection.query("UPDATE Products SET Price = 25.00 WHERE ProductName = 'Bread';", () => {
                                console.log("Task 7: Bread Price Updated.");

                                connection.query("DELETE FROM Products WHERE ProductName = 'Eggs';", () => {
                                    console.log("Task 8: Eggs Deleted.");

                                    connection.query("SELECT p.ProductName, SUM(s.QuantitySold) as TotalSold FROM Products p LEFT JOIN Sales s ON p.ProductID = s.ProductID GROUP BY p.ProductID;", (err, res9) => {
                                        console.log("Task 9 (Total Sold):", res9);

                                        connection.query("SELECT * FROM Products ORDER BY StockQuantity DESC LIMIT 1;", (err, res10) => {
                                            console.log("Task 10 (Highest Stock):", res10);

                                            connection.query("SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%';", (err, res11) => {
                                                console.log("Task 11 (F Suppliers):", res11);

                                               
                                                connection.query("SELECT * FROM Products WHERE ProductID NOT IN (SELECT DISTINCT ProductID FROM Sales);", (err, res12) => {
                                                    console.log("Task 12 (Never Sold):", res12);

                                                 
                                                    connection.query("SELECT s.SaleID, p.ProductName, s.SaleDate FROM Sales s JOIN Products p ON s.ProductID = p.ProductID;", (err, res13) => {
                                                        console.log("Task 13 (Sales Details):", res13);

                                                    
                                                        });
                                                    });
                                                });
                                            });
                                        });
                                    });
                                });
                            });
                        });
                    });
                });
            });
        });




app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
//    part 3
/*
create database store;
use store;
create table suppliers (
supplierID int PRIMARY KEY AUTO_INCREMENT,
suppliername varchar(255),
Contactnumber varchar(255)
)

use store;
CREATE TABLE Products (
ProductID int PRIMARY KEY AUTO_INCREMENT,
ProductName varchar(255),
Price DECIMAL(10,2),
StockQuantity int,
SupplierID int ,
FOREIGN KEY(SupplierID) REFERENCES suppliers(SupplierID)
)


use store;
CREATE TABLE Sales(SaleID int PRIMARY KEY AUTO_INCREMENT , 
 ProductID int, 
FOREIGN KEY(productID)REFERENCES products(productID),
 QuantitySold int ,
SaleDate date 
 )

*/

import express from 'express';
import mysql from 'mysql2';
const app = express();
app.use(express.json());
const port = 3000;
const connection =()=>{ return mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'store' 
})
}
const db = connection();
db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }
    console.log('Connected to the database');
});
// question 1

//db.query('create database store')

//db.query('create table suppliers (SupplierID int PRIMARY KEY AUTO_INCREMENT, SupplierName varchar(255), Contactnumber varchar(255))')

//db.query('create table products (ProductID int PRIMARY KEY AUTO_INCREMENT, ProductName varchar(255), Price DECIMAL(10,2), StockQuantity int, SupplierID int , FOREIGN KEY(SupplierID) REFERENCES suppliers(SupplierID))')

//db.query('create table sales (SaleID int PRIMARY KEY AUTO_INCREMENT , ProductID int, FOREIGN KEY(productID)REFERENCES products(productID), QuantitySold int , SaleDate date )')

// question 2

//db.query('alter table products add column category varchar(255)')

// question 3

//db.query('alter table products drop column category')

// question 4

//db.query(`alter table suppliers modify contactnumber varchar(15)`);

// question 5

// db.query('alter table products modify productname varchar(255) not null')

// question 6

// db.query(`insert into suppliers (suppliername,contactnumber) values ('FreshFoods','01001234567')`)

// db.query(`insert into products (productname, price, stockquantity, supplierid) VALUES ('Milk',15.00,50,1),('Bread',10.00,30,1),('Eggs',20.00,40,1);`)
//  db.query(`insert into sales (productid, quantitysold, saledate) values (1,2,'2025-05-20') `)

// question 7

// db.query(`update products set price = 25.00 where productname = 'bread'`)

// question 8

//  db.query(`delete from products where productname = 'eggs'`)

// question 9

// db.query(`select productid, sum(quantitysold) as totalsold from sales group by productid`)

// question 10

// db.query(`select * from products order by stockquantity desc limit 1`)

// question 11

//db.query("select * from suppliers where suppliername like 'f%'");

// question 12

//db.query("select * from products where productid not in (select productid from sales)");

// question 13

// db.query("select p.productname, s.saledate from sales s join products p on s.productid=p.productid");

// question 14

// db.query("create user 'store_manager'@'localhost' identified by 'youssef'")

// db.query("grant select, insert, update on store.* to 'store_manager'@'localhost'")

// 

// question 15

// db.query("revoke update on store.* from 'store_manager'@'localhost'");

// question 16

// db.query("grant delete on store.sales to 'store_manager'@'localhost'");
app.listen(port, () => {
  console.log(`Server is running ...`);
});
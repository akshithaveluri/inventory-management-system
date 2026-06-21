const db = require("../db");

const Product = {

    getAllProducts: (callback) => {
        db.query("SELECT * FROM products", callback);
    },

    getProductById: (id, callback) => {
        db.query(
            "SELECT * FROM products WHERE id=?",
            [id],
            callback
        );
    },

    addProduct: (data, callback) => {
        db.query(
            "INSERT INTO products(product_name, category, price, quantity) VALUES(?,?,?,?)",
            [
                data.product_name,
                data.category,
                data.price,
                data.quantity
            ],
            callback
        );
    },

    updateProduct: (id, data, callback) => {
        db.query(
            `UPDATE products
             SET product_name=?,
                 category=?,
                 price=?,
                 quantity=?
             WHERE id=?`,
            [
                data.product_name,
                data.category,
                data.price,
                data.quantity,
                id
            ],
            callback
        );
    },

    deleteProduct: (id, callback) => {
        db.query(
            "DELETE FROM products WHERE id=?",
            [id],
            callback
        );
    }
};

module.exports = Product;
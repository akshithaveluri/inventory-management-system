const express = require("express");
const cors = require("cors");
require("dotenv").config();

const supabase = require("./config/supabase");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const productRoutes = require("./routes/productRoutes");

app.use("/api", productRoutes);

// Test Route
app.get("/", (req, res) => {
    res.send("Inventory Management API Running");
});

// Supabase Test Route
app.get("/test-supabase", async (req, res) => {
    const { data, error } = await supabase
        .from("products")
        .select("*");

    if (error) {
        return res.status(500).json(error);
    }

    res.json(data);
});

// Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});
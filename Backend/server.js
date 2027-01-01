const express = require("express");
const cors = require("cors");
const pool = require("./config/db");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("DriveEasy Backend is Running!");
});

// Database connection test
app.get("/api/health", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.status(200).json({
      success: true,
      message: "Database connected successfully!",
      databaseTime: result.rows[0].now,
    });
  } catch (error) {
    console.error("Database Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed!",
    });
  }
});

// Start server after checking database
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await pool.query("SELECT 1");

    console.log("PostgreSQL connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to database:", error.message);
    process.exit(1);
  }
}

startServer();
// POST - Add New Car
app.post("/api/cars", async (req, res) => {
  try {
    const { name, description, price_per_day, image_url } = req.body;

    const query = `
      INSERT INTO cars (name, description, price_per_day, image_url)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;

    const values = [name, description, price_per_day, image_url];

    const result = await pool.query(query, values);

    res.status(201).json({
      success: true,
      message: "Car added successfully!",
      car: result.rows[0],
    });
  } catch (error) {
    console.error("Error adding car:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to add car",
    });
  }
});
// GET - Fetch All Cars
app.get("/api/cars", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM cars ORDER BY id ASC");

    res.status(200).json({
      success: true,
      count: result.rows.length,
      cars: result.rows,
    });
  } catch (error) {
    console.error("Error fetching cars:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch cars",
    });
  }
});
// updating cars
// PUT - Update car
app.put("/api/cars/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { name, description, price_per_day, image_url } = req.body;

    const result = await pool.query(
      `UPDATE cars
       SET name = $1,
           description = $2,
           price_per_day = $3,
           image_url = $4
       WHERE id = $5
       RETURNING *`,
      [name, description, price_per_day, image_url, id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Car not found!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Car updated successfully!",
      car: result.rows[0],
    });
  } catch (error) {
    console.error("Error updating car:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update car",
    });
  }
});
// deeting a car
// DELETE - Delete car
app.delete("/api/cars/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM cars WHERE id = $1 RETURNING *",
      [id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Car not found!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Car deleted successfully!",
      car: result.rows[0],
    });
  } catch (error) {
    console.error("Error deleting car:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to delete car",
    });
  }
});

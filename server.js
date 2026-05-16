const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

const schoolRoutes = require("./routes/schoolRoutes");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("School Management API Running");
});

// Temporary route to insert test school data
app.get("/testAdd", (req, res) => {
  const db = require("./db");

  const query =
    "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)";

  db.query(
    query,
    ["Delhi Public School", "Pune", 18.5204, 73.8567],
    (err, result) => {
      if (err) {
        return res.send(err);
      }

      res.send("School Added Successfully");
    }
  );
});

// Main school routes
app.use("/", schoolRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
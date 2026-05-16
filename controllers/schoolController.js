const db = require("../db");
const calculateDistance = require("../utils/distanceCalculator");

const addSchool = (req, res) => {
  const { name, address, latitude, longitude } = req.body;

  // Validation
  if (!name || !address || latitude == null || longitude == null) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  if (
    typeof latitude !== "number" ||
    typeof longitude !== "number"
  ) {
    return res.status(400).json({
      message: "Latitude and longitude must be numbers",
    });
  }

  const query =
    "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)";

  db.query(
    query,
    [name, address, latitude, longitude],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Database error",
          error: err,
        });
      }

      res.status(201).json({
        message: "School added successfully",
        schoolId: result.insertId,
      });
    }
  );
};

const listSchools = (req, res) => {
  const { latitude, longitude } = req.query;

  if (!latitude || !longitude) {
    return res.status(400).json({
      message: "Latitude and longitude required",
    });
  }

  const userLat = parseFloat(latitude);
  const userLon = parseFloat(longitude);

  db.query("SELECT * FROM schools", (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Database error",
      });
    }

    const sortedSchools = results.map((school) => {
      const distance = calculateDistance(
        userLat,
        userLon,
        school.latitude,
        school.longitude
      );

      return {
        ...school,
        distance: distance.toFixed(2) + " km",
      };
    });

    sortedSchools.sort(
      (a, b) =>
        parseFloat(a.distance) - parseFloat(b.distance)
    );

    res.status(200).json(sortedSchools);
  });
};

module.exports = {
  addSchool,
  listSchools,
};
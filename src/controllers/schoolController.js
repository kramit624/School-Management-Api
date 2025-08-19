import {
  insertSchool,
  fetchSchoolsSortedByDistance,
} from "../utils/schoolHelpers.js";

// adding School controller function for POST Route

export const addSchool = async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    if (!name || !address || !latitude || !longitude) {
      return res.status(400).json({ error: "All fields are required" });
    }

    if (isNaN(latitude) || isNaN(longitude)) {
      return res
        .status(400)
        .json({ error: "Latitude and Longitude must be numbers" });
    }

    await insertSchool({ name, address, latitude, longitude });

    res.status(201).json({ message: "School added successfully" });
  } catch (error) {
    console.error("Error adding school:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Getting School by langi and lati controller function for GET Route

export const listSchools = async (req, res) => {
  try {
    const { latitude, longitude } = req.query;

    if (!latitude || !longitude) {
      return res
        .status(400)
        .json({ error: "Latitude and Longitude are required" });
    }

    const userLat = parseFloat(latitude);
    const userLon = parseFloat(longitude);

    if (isNaN(userLat) || isNaN(userLon)) {
      return res.status(400).json({ error: "Invalid coordinates" });
    }

    const schools = await fetchSchoolsSortedByDistance(userLat, userLon);
    res.status(200).json(schools);
  } catch (error) {
    console.error("Error fetching schools:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

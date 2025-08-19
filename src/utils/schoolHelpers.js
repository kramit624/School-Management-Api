import db from "../config/db_connection.js";
import { calculateDistance } from "./calculateDistance.js";

// Utility to insert a school

export const insertSchool = async (schoolData) => {
  const { name, address, latitude, longitude } = schoolData;

  const query = `
    INSERT INTO schools (name, address, latitude, longitude)
    VALUES (?, ?, ?, ?)
  `;

  await db.execute(query, [name, address, latitude, longitude]);
};

// Utility to fetch and sort schools by proximity

export const fetchSchoolsSortedByDistance = async (userLat, userLon) => {
  const [schools] = await db.execute("SELECT * FROM schools");

  const schoolsWithDistance = schools.map((school) => {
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

  schoolsWithDistance.sort(
    (a, b) => parseFloat(a.distance) - parseFloat(b.distance)
  );

  return schoolsWithDistance;
};

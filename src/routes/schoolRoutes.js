import express from "express";
import { addSchool, listSchools } from "../controllers/schoolController.js";

const router = express.Router();

// Route to add a school (POST)
router.post("/addSchool", addSchool);

// Route to list schools by proximity (GET)
router.get("/listSchools", listSchools);

export default router;

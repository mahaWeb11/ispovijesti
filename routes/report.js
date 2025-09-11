import express from "express";

import pool from "../db/db.js"

import {checkAdmin} from "../middleware/adminMiddleware.js"

import { deleteReport, getReport, postReport } from "../controllers/reportController.js";

const router = express.Router()

router.post("/:id", postReport)

router.get("/", checkAdmin, getReport);

router.delete("/delete-confession/:id", checkAdmin, deleteReport);

export default router
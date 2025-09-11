import express from "express";

import pool from "../db/db.js"

import { checkAdmin } from "../middleware/adminMiddleware.js"

import { approveFlagged, getFlagged } from "../controllers/aiFlaggedController.js";

const router = express.Router()

router.get("/", checkAdmin, getFlagged)

router.put("/approve/:id", checkAdmin, approveFlagged)

export default router
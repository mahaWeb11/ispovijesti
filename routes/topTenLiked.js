import express from "express"

import pool from "../db/db.js"

import { getTopTen } from "../controllers/topTenLikedController.js"

const router = express.Router()

router.get("/", getTopTen)

export default router
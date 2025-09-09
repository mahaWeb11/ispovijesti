import express from "express"

import pool from "../db/db.js"

import { getUserComments } from "../controllers/userCommentsController.js"
const router = express.Router()

router.get("/:id", getUserComments)

export default router
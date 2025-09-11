import express from "express"

import pool from "../db/db.js"

import { checkAdmin } from "../middleware/adminMiddleware.js"

import { getUserList } from "../controllers/userListController.js"

const router = express.Router()

router.get("/", checkAdmin, getUserList)

export default router
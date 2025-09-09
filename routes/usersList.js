import express from "express"

import pool from "../db/db.js"

import { getUserList } from "../controllers/userListController.js"

const router = express.Router()

router.get("/", getUserList)

export default router
import express from "express"

import { getAdminFiltered } from "../controllers/adminFilter.js"

import { checkAdmin } from "../middleware/adminMiddleware.js"

const router = express.Router()

router.get("/", checkAdmin, getAdminFiltered)

export default router
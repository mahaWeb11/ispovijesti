import express from "express"

import { getAdminFiltered } from "../controllers/adminFilter.js"

const router = express.Router()

router.get("/", getAdminFiltered)

export default router
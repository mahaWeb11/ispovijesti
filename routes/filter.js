import express from "express"

import { getFiltered } from "../controllers/filterController.js"

const router = express.Router()

router.get("/", getFiltered)

export default router
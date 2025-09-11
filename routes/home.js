import express from "express"

import { getHome, getConfessions } from "../controllers/homeController.js"

import { checkUserStatus} from "../middleware/checkUserStatus.js"

const router = express.Router()

router.get("/", getHome)

router.get("/api/confessions", getConfessions)

export default router
import express from "express"

import { getHome } from "../controllers/homeController.js"

import { checkUserStatus} from "../middleware/checkUserStatus.js"

const router = express.Router()

router.get("/", getHome)

export default router
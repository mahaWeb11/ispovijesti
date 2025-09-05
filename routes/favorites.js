import express from "express"
import { postFavorite } from "../controllers/favoritesController.js"

import { checkUserStatus } from "../middleware/checkUserStatus.js"

const router = express.Router()

router.post("/:id", checkUserStatus, postFavorite)

export default router
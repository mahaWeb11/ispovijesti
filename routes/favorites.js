import express from "express"
import { postFavorite } from "../controllers/favoritesController.js"

const router = express.Router()

router.post("/:id", postFavorite)

export default router
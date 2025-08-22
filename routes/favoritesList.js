import express from "express"

import { checkAuth } from "../middleware/authMiddleware.js"

import { getFavoritesList, removeFavorite } from "../controllers/favoritesListController.js"

const router = express.Router()

router.get("/", checkAuth, getFavoritesList)

router.post("/remove/:id", removeFavorite)

export default router
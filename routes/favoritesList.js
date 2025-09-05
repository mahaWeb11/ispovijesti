import express from "express"

import { checkAuth } from "../middleware/authMiddleware.js"

import { getFavoritesList, removeFavorite } from "../controllers/favoritesListController.js"

import { checkUserStatus } from "../middleware/checkUserStatus.js"

const router = express.Router()

router.get("/", checkAuth, checkUserStatus,  getFavoritesList)

router.post("/remove/:id", checkUserStatus, removeFavorite)

export default router
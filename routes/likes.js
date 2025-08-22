import express from "express"

import { postLike } from "../controllers/likesController.js"

const router = express.Router()

router.post("/:id", postLike)

export default router
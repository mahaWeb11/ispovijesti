import express from "express"

import { postLike } from "../controllers/likesController.js"

import { checkUserStatus } from "../middleware/checkUserStatus.js"

const router = express.Router()

router.post("/:id", checkUserStatus, postLike)

export default router
import express from "express"

import { getComments, postComment } from "../controllers/commentsController.js"

const router = express.Router()

router.get("/:id", getComments)

router.post("/:id", postComment)

export default router
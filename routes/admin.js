import express from "express"

import { checkAdmin } from "../middleware/adminMiddleware.js"

import { deleteConfession, getAdmin } from "../controllers/adminController.js"

const router = express.Router()

router.get("/", checkAdmin, getAdmin)

router.delete("/delete-confession/:id", deleteConfession)

export default router
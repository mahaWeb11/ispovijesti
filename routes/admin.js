import express from "express"

import { checkAdmin } from "../middleware/adminMiddleware.js"

import { deleteConfession, getAdmin, deactivateUser, blockUser } from "../controllers/adminController.js"

const router = express.Router()

router.get("/", checkAdmin, getAdmin)

router.delete("/delete-confession/:id", checkAdmin, deleteConfession)

router.put("/deactivate/:id", checkAdmin, deactivateUser)

router.put("/block/:id", checkAdmin, blockUser)

export default router
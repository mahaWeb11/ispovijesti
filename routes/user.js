import express from "express"

import { checkAuth } from "../middleware/authMiddleware.js"
import { checkUserStatus } from "../middleware/checkUserStatus.js"

const router = express.Router()

router.get("/", checkAuth, checkUserStatus, async(req, res) => {
    res.render("user", { user: req.user})
})

export default router
import express from "express"

import { checkAuth } from "../middleware/authMiddleware.js"

const router = express.Router()

router.get("/", checkAuth,  async(req, res) => {
    res.render("user", { user: req.user})
})

export default router
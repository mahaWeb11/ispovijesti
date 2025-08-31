import express from "express"

const router = express.Router()

router.get("/", (req, res) => {
    res.render("rules", { user: req.user})
})

export default router
import { log } from "console";
import express from "express";

import pool from "../db/db.js"

const router = express.Router()

router.get("/", async(req, res) => {
    try {
        const query = "SELECT * FROM confessions WHERE created_at >= NOW() - INTERVAL '1 month' AND status = 'published' ORDER BY likes_count DESC LIMIT 1"

        const result = await pool.query(query)

        if(result.rows.length === 0) {
            return res.render("topTenLiked", { confession: null, user: req.user });
        }

        const confession = result.rows[0]

        res.render("monthConfession", { user: req.user, confession})
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
})

export default router
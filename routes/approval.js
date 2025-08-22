import express from "express"

import pool from "../db/db.js"

//import { getApproval } from "../controllers/approvalController.js"

const router = express.Router()

router.use((req, res, next) => {
    if(!req.user && !req.cookies.guest_id) {
        const guestId = Math.random().toString(36).slice(2)
        
        res.cookie("guest_id", guestId, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 1000 * 60 * 60 * 24 * 30 // 30 dana
        })

        req.cookies.guest_id = guestId
    }

    next()
})

router.get("/", async(req, res) => {
    try {
        const userId = req.user?.id || null
        const guestId = req.cookies.guest_id || null

        const query = "SELECT * FROM confessions WHERE status = 'pending' AND id NOT IN (SELECT confession_id FROM approvals WHERE (user_id = $1 AND $1 IS NOT NULL) OR (session_id = $2 AND $2 IS NOT NULL)) ORDER BY created_at ASC LIMIT 1"

        const result = await pool.query(query, [userId, guestId])

        res.render("approval", {confession: result.rows[0] || null, user: req.user})
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Greska na serveru"})
    }
})

router.post("/approve/:id", async(req, res) => {
    try {
        const confessionId = req.params.id
        const userId = req.user?.id || null
        const guestId = req.cookies.guest_id || null
        const points = userId ? 3 : 1
        
        await pool.query("INSERT INTO approvals (user_id, confession_id, session_id, approval_points) VALUES ($1, $2, $3, $4) ON CONFLICT (user_id, confession_id, session_id) DO NOTHING", [userId, confessionId, guestId, points]);

        await pool.query("UPDATE confessions SET approval_score = approval_score + $1, status = CASE WHEN approval_score + $1 >= 10 THEN 'published' ELSE status END WHERE id = $2", [points, confessionId]);


        res.sendStatus(200)
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Greska na serveru"})
    }
})

router.post("/reject/:id", async (req, res) => {
    try {
        const confessionId = req.params.id;

        await pool.query(`
            UPDATE confessions
            SET status = 'rejected'
            WHERE id = $1
        `, [confessionId]);

        res.sendStatus(200);
    } catch (error) {
        console.error(error);
        res.status(500).send("Greška na serveru");
    }
});

export default router
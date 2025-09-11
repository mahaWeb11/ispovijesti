import pool from "../db/db.js"

export const getTopTen = async(req, res) => {
    try {
        const query = "SELECT * FROM confessionS WHERE created_at >= NOW() - INTERVAL '7 days' AND status = 'published' ORDER BY likes_count DESC LIMIT 10"

        const result = await pool.query(query)

        res.render("topTenLiked", { confessions: result.rows, user: req.user })
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}
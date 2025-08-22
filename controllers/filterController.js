import pool from "../db/db.js"

export const getFiltered = async (req, res) => {
    try {
        const sort = req.query.sort

        let orderBy = "created_at DESC"

        if(sort === "likes") {
            orderBy = "likes_count DESC"
        } else if(sort === "comments") {
            orderBy = "comments_count DESC"
        } else if(sort === "favorites") {
            orderBy = "favorites_count DESC"
        }

        const result = await pool.query(`SELECT * FROM confessions ORDER BY ${orderBy}`)

        res.json({ confessions: result.rows})
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}
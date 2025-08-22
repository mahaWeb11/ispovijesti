import pool from "../db/db.js"

export const getFavoritesList = async (req, res) => {
    try {
        const userId = req.user.id

        const query = `SELECT c.* FROM confessions c JOIN favorites f ON f.confession_id = c.id WHERE f.user_id = $1 ORDER BY c.created_at DESC`

        const result = await pool.query(query, [userId])

        res.render("favorites", { confessions: result.rows })
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}

export const removeFavorite = async (req, res) => {
    try {
        const userId = req.user.id
        const confessionId = req.params.id

        await pool.query("DELETE FROM favorites WHERE user_id = $1 AND confession_id = $2", [userId, confessionId])

        const result = await pool.query("UPDATE confessions SET favorites_count = favorites_count - 1 WHERE id = $1 RETURNING favorites_count", [confessionId])

        res.json({ success: true, favorites_count: result.rows[0].favorites_count })
    } catch (error) {
        console.error(error)
        res.status(500).json({ msg: "Server error" })
    }
}
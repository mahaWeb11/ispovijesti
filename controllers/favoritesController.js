import pool from "../db/db.js"

export const postFavorite = async(req, res) => {
    try {
        const confessionId = req.params.id

        if(!req.user || !req.user.id) {
            return res.status(400).json({msg: "Morate biti ulogovani"})
        }

        const userId = req.user.id

        const favoritesCheck = await pool.query("SELECT * FROM favorites WHERE user_id = $1 AND confession_id = $2", [userId, confessionId])

        let updateResult

        if(favoritesCheck.rows.length > 0) {
            await pool.query("DELETE FROM favorites WHERE user_id = $1 AND confession_id = $2", [userId, confessionId])

            updateResult = await pool.query("UPDATE confessions SET favorites_count = favorites_count - 1 WHERE id = $1 RETURNING favorites_count", [confessionId])
        } else {
            await pool.query("INSERT INTO favorites (user_id, confession_id) VALUES($1, $2)", [userId, confessionId])

            updateResult = await pool.query("UPDATE confessions SET favorites_count = favorites_count + 1 WHERE id = $1 RETURNING favorites_count", [confessionId])
        }

        res.json({ favorited: favoritesCheck.rows.length === 0, favorites_count: updateResult.rows[0].favorites_count})
    } catch (error) {
        console.error(err)
        res.status(500).json({ msg: "Server error" })
    }
}
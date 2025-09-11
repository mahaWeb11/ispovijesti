import pool from "../db/db.js"

export const postLike = async (req, res) => {
    try {
        const confessionId = parseInt(req.params.id) 

        if(!req.user || !req.user.id) {
            return res.status(400).json({msg: "Morate biti ulogovani za like"})
        }

        const userId = req.user.id 

        const userQuery = "SELECT * FROM user_likes WHERE user_id = $1 AND confession_id = $2"

        const userResult = await pool.query(userQuery, [userId, confessionId])

        if(userResult.rows.length > 0) { 
            await pool.query("DELETE FROM user_likes WHERE user_id = $1 AND confession_id = $2", [userId, confessionId]) 

            const updated = await pool.query("UPDATE confessions SET likes_count = likes_count - 1 WHERE id = $1 RETURNING likes_count", [confessionId]) 

            return res.json({liked: false, likes_count: updated.rows[0].likes_count}) 
        } else {
            await pool.query("INSERT INTO user_likes(user_id, confession_id) VALUES($1, $2)", [userId, confessionId]) 

            const updated = await pool.query("UPDATE confessions SET likes_count = likes_count + 1 WHERE id = $1 RETURNING likes_count", [confessionId]) 

            return res.json({liked: true, likes_count: updated.rows[0].likes_count}) 
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}
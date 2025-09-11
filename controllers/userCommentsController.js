import pool from "../db/db.js"

export const getUserComments = async(req, res) => {
    try {
        const userId = req.params.id

        const query = "SELECT * FROM comments WHERE user_id = $1"

        const result = await pool.query(query, [userId])

        res.render("userComments", { comments: result.rows })
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}
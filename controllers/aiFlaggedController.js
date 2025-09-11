import pool from "../db/db.js"

export const getFlagged = async (req, res) => {
    try {
        const query = "SELECT * FROM confessions WHERE ai_flagged = true"

        const result = await pool.query(query)

        res.render("aiFlagged", { confessions: result.rows })
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}

export const approveFlagged = async(req, res) => {
    try {
        const id = req.params.id

        const query = "UPDATE confessions SET status = 'published', ai_flagged = false WHERE id = $1 RETURNING *"

        const result = await pool.query(query, [id])

        res.json({ msg: "Ispovijest odobrena", confession: result.rows[0] });
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}
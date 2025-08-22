import pool from "../db/db.js"

export const getAdmin = async(req, res) => {
    try {
        const query = "SELECT * FROM confessions ORDER BY created_at DESC"

        const result = await pool.query(query)

        res.render("admin", { confessions: result.rows})
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}

export const deleteConfession = async(req, res) => {
    try {
        const id = req.params.id

        const query = "DELETE FROM confessions WHERE id = $1"

        await pool.query(query, [id])

        return res.json({msg: "Ispovijest izbrisana"})
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}
import pool from "../db/db.js"

export const getAdminFiltered = async (req, res) => {
    try {
        const status = req.query.status

        let statusQuery = ""
        let params = []

        if(status === "pending"  || status === "published" || status === "rejected") {
            statusQuery = `WHERE status = $1`
            params.push(status)
        }

        const result = await pool.query(`SELECT * FROM confessions ${statusQuery} ORDER BY created_at DESC`, params)

        res.json({ confessions: result.rows })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: "Server error" })
    }
}
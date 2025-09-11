import pool from "../db/db.js"

export const postReport = async(req, res) => {
    try {
        const id = req.params.id
        const userId = req.user ? req.user.id : null

        await pool.query("INSERT INTO reports(confession_id, user_id) VALUES($1, $2)", [id, userId])

        res.status(200).json({ message: "Prijava uspješna" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}

export const getReport = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT r.confession_id, r.user_id, r.created_at, c.content FROM reports r JOIN confessions c ON r.confession_id = c.id ORDER BY r.created_at DESC"
        );
        res.render("reports", { reports: result.rows });
    } catch (error) {
        console.error(error);
        res.status(500).send("Server error");
    }
}

export const deleteReport = async (req, res) => {
    try {
        const id = req.params.id;

        await pool.query("DELETE FROM reports WHERE confession_id = $1", [id]);
        await pool.query("DELETE FROM confessions WHERE id = $1", [id]);

        res.status(200).json({ message: "Ispovijest obrisana" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
}
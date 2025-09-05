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

export const deactivateUser = async(req, res) => {
    try {
        const { id } = req.params

        const query = "UPDATE users SET is_active = false WHERE id = $1"

        await pool.query(query, [id])
        res.json({ message: "Korisnik je deaktiviran" });
    } catch (error) {
        console.error(err);
        res.status(500).json({ message: "Greška na serveru" });
    }
}

export const blockUser = async(req, res) => {
    try {
        const { id } = req.params
        const { days } = req.body

        const until = new Date()
        until.setDate(until.getDate() + days)

        const query = "UPDATE users SET blocked_until = $1 WHERE id = $2"
        await pool.query(query, [until, id])

        res.json({ message: `Korisnik blokiran do ${until}` });
    } catch (error) {
        console.error(err);
        res.status(500).json({ message: "Greška na serveru" });
    }
}
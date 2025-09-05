import pool from "../db/db.js"

export const checkUserStatus = async(req, res, next) => {
    try {
        if (!req.user) {
            return res.status(401).send("User not authenticated");
        }

        const userId = req.user.id

        const query = "SELECT is_active, blocked_until FROM users WHERE id = $1"

        const result = await pool.query(query, [userId])

        if(result.rows.length === 0) {
            return res.status(404).json({msg: "Korisnik ne postoji"})
        }

        const user = result.rows[0]

        if(!user.is_active) {
            return res.status(400).json({msg: "Korisnik je blokiran od strane administratora"})
        }

        if (user.blocked_until && new Date(user.blocked_until) > new Date()) {
            return res.status(403).json({ message: `Nalog blokiran do ${user.blocked_until}` });
        }

        next()
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}
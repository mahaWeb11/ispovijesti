import pool from "../db/db.js"

export const postLike = async (req, res) => {
    try {
        const confessionId = parseInt(req.params.id) // id ispovijesti koji se lajka

        if(!req.user || !req.user.id) {
            return res.status(400).json({msg: "Morate biti ulogovani za like"})
        }

        const userId = req.user.id // id korisnika koji lajkuje

        const userQuery = "SELECT * FROM user_likes WHERE user_id = $1 AND confession_id = $2"

        const userResult = await pool.query(userQuery, [userId, confessionId]) // provjera da li je korisnik vec lajkao tu ispovijest

        if(userResult.rows.length > 0) { // ako nije prazan userResult znaci lajkao je korisnik tu ispovijest
            await pool.query("DELETE FROM user_likes WHERE user_id = $1 AND confession_id = $2", [userId, confessionId]) //ako jeste brise se njegov like iz user_likes tabele

            const updated = await pool.query("UPDATE confessions SET likes_count = likes_count - 1 WHERE id = $1 RETURNING likes_count", [confessionId]) // updatuje se tabela confessions, smanjuje se broj lajkova

            return res.json({liked: false, likes_count: updated.rows[0].likes_count}) // vraca u jsonu novi broj lajkova i stanje je li lajkana ili unlajkana ispovijest
        } else {
            await pool.query("INSERT INTO user_likes(user_id, confession_id) VALUES($1, $2)", [userId, confessionId]) // dodaje u user_likes like od korisnika

            const updated = await pool.query("UPDATE confessions SET likes_count = likes_count + 1 WHERE id = $1 RETURNING likes_count", [confessionId]) // updatuje se tabela confessions, poveca se broj lajkova za jedan

            return res.json({liked: true, likes_count: updated.rows[0].likes_count}) // vraca json
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}
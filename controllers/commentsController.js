import pool from "../db/db.js"

export const getComments = async (req, res) => {
    try {
        const confessionId = req.params.id;

        const query = `SELECT comments.*, users.username FROM comments JOIN users ON comments.user_id = users.id WHERE confession_id = $1 ORDER BY comments.created_at DESC`;

        const result = await pool.query(query, [confessionId]);

        const confessionQuery = "SELECT * FROM confessions WHERE id = $1";
        const confessionResult = await pool.query(confessionQuery, [confessionId]);

        res.render("comments", { 
            comments: result.rows, 
            confessionId, 
            user: req.user, 
            confession: confessionResult.rows[0] 
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: "Server error" });
    }
};

export const postComment = async(req, res) => {
    try {
        const confessionId = req.params.id

        if(!req.user || !req.user.id) {
            return res.status(400).json({msg: "Morate biti ulogovani da komentarisete"})
        }

        const userId = req.user.id

        const content = req.body.content

        const query = "INSERT INTO comments (user_id, confession_id, content) VALUES($1, $2, $3)"

        await pool.query(query, [userId, confessionId, content])

        await pool.query("UPDATE confessions SET comments_count = comments_count + 1 WHERE id = $1", [confessionId])

        res.redirect(`/comments/${confessionId}`)
    } catch (error) {
        console.error(error);
        res.status(500).send("Greška pri dodavanju komentara");
    }
}
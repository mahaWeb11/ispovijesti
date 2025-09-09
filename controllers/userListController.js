export const getUserList = async(req, res) => {
    try {
        const query = "SELECT * FROM users WHERE role = 'user'"

        const result = await pool.query(query)

        res.render("usersList", { users: result.rows})
    } catch (error) {
        console.error(err);
        res.status(500).json({ message: "Greška na serveru" });
    }
}
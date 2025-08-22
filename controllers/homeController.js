import express from "express"

import pool from "../db/db.js"

export const getHome = async (req, res) => {
    try {
        const query = "SELECT * FROM confessions WHERE status = 'published' ORDER BY created_at DESC"

        const result = await pool.query(query)

        res.render("home", { confessions: result.rows, user: req.user })
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}

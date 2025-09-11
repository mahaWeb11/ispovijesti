import express from "express"
import pool from "../db/db.js"
import { isInappropriate } from "../utilities/hfFilter.js";

export const getNew = (req, res) => {
    res.render("new", { user: req.user})
}

export const postNew = async(req, res) => {
    try {
        const { content } = req.body

        const flagged = await isInappropriate(content)

        const status = flagged ? "rejected" : "pending"
        
        let ai_flagged = false

        if(status === "rejected") {
            ai_flagged = true
        }

        const query = "INSERT INTO confessions (content, status, ai_flagged) VALUES($1, $2, $3) RETURNING *"

        const result = await pool.query(query, [content, status, ai_flagged])

        if(flagged) {
            return res.status(400).json({msg: "Oznacena je ispovijest kao neprikladna"})
        }

        res.redirect("/")
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}
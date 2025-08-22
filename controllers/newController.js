import express from "express"
import pool from "../db/db.js"

export const getNew = (req, res) => {
    res.render("new", { user: req.user})
}

export const postNew = async(req, res) => {
    try {
        const { content } = req.body

        const query = "INSERT INTO confessions (content) VALUES($1)"

        const result = await pool.query(query, [content])

        res.redirect("/")
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server error"})
    }
}
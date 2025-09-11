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

export const getConfessions = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10
        const offset = parseInt(req.query.offset) || 0
        const sort = req.query.sort || 'created_at'

        let orderBy
        
        if (sort === 'likes') {
            orderBy = 'likes_count DESC'
        } else if (sort === 'comments') {
            orderBy = 'comments_count DESC'
        } else if (sort === 'favorites') {
            orderBy = 'favorites_count DESC'
        } else {
            orderBy = 'created_at DESC'
        }

        const query = `SELECT * FROM confessions WHERE status = 'published' ORDER BY ${orderBy} LIMIT $1 OFFSET $2`
        const result = await pool.query(query, [limit, offset])

        res.json({ confessions: result.rows })
    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: 'Server error' })
    }
}



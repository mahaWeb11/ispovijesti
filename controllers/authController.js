import express from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import pool from "../db/db.js"

export const getRegister = (req, res) => {
    res.render("register", { user: req.user })
}

export const postRegister = async(req, res) => {
    try {
        const { username, email, password, confirmPassword } = req.body

        if(!username || !email || !password || !confirmPassword) { // provjera da li su sva polja popunjena
            return res.status(400).json({msg: "Sva polja su neophodna"})
        }

        if(password != confirmPassword) { // provjera da li su oba passworda ista
            return res.status(400).json({msg: "Lozinke se ne slazu"})
        }

        const checkUserExist = "SELECT * FROM public.users WHERE username = $1 OR email = $2" // query za provjeru ima li usera sa username-om
        const userCheck = await pool.query(checkUserExist, [username, email])

        if(userCheck.rows.length > 0) { // provjera postoji li user za istim username
            return res.status(409).json({ msg: "Korisnik vec postoji" });
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const query = "INSERT INTO public.users (username, email, password_hash) VALUES($1, $2, $3) RETURNING id, username, role" 
        
        const result = await pool.query(query, [username, email, hashedPassword]) // ubacivanje novog usera u tabelu users

        const token = jwt.sign({ 
            id: result.rows[0].id,
            username: result.rows[0].username,
            role: result.rows[0].role
        },
        process.env.JWT_SECRET,
        { expiresIn: "24h"})

        res.cookie("token", token,  { // JWT token koji sadrzi podatke za autentifikaciju, ističe za 24 sata
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", 
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000 
        })

        res.redirect("/")
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Server error" });
    }
}

export const getLogin = (req, res) => {
    res.render("login", { user: req.user})
}

export const postLogin = async(req, res) => {
    try {
        const { username, password } = req.body

        if(!username || !password) { // provjera da li su sva polja popunjena
            return res.status(400).json({msg: "Sva polja su neophodna"})
        }

        const userQuery = "SELECT * FROM users WHERE username = $1"

        const user = await pool.query(userQuery, [username])

        if(user.rows.length === 0) {
            return res.status(400).json({msg: "User nije pronaden"})
        }

        const passwordCompare = await bcrypt.compare(password, user.rows[0].password_hash)

        if(!passwordCompare) {
            return res.status(400).json({msg: "Pogresna lozinka"})
        }

        const token = jwt.sign({ // JWT token koji sadrzi podatke za autentifikaciju, ističe za 24 sata
            id: user.rows[0].id,
            username: user.rows[0].username,
            role: user.rows[0].role
        },
        process.env.JWT_SECRET,
        { expiresIn: "24h"})

        res.cookie("token", token,  {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", 
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000 
        })

        res.redirect("/")
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Server error" });
    }
}

export const getLogout = (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    });

    res.redirect("/")
}
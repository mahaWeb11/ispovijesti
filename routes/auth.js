import express from "express"

import { getLogin, getLogout, getRegister, postLogin, postRegister } from "../controllers/authController.js"

const router = express.Router()

//Register

router.get("/register", getRegister)

router.post("/register", postRegister)

// Login

router.get("/login", getLogin)

router.post("/login", postLogin)

// logout

router.get("/logout", getLogout)

export default router
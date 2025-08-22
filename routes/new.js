import express from "express"
import { getNew, postNew } from "../controllers/newController.js"

const router = express.Router()

router.get("/", getNew)

router.post("/", postNew)

export default router
import express from "express"
import rateLimit from "express-rate-limit"

import { getNew, postNew } from "../controllers/newController.js"

const confessionLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, 
  max: 3, 
  message: "Previše ispovijesti u kratkom vremenu. Pokušajte kasnije.",
});

const router = express.Router()

router.get("/", getNew)

router.post("/", confessionLimiter, postNew)

export default router
import express from "express"
import path from "path"
import cookieParser from "cookie-parser"
import helmet from "helmet"
import dotenv from "dotenv"
import { fileURLToPath } from "url"

import { authenticateToken } from "./middleware/authenticateToken.js"

import homeRouter from "./routes/home.js"
import authRouter from "./routes/auth.js"
import newRouter from "./routes/new.js"
import likesRouter from "./routes/likes.js"
import filterRouter from "./routes/filter.js"
import commentsRouter from "./routes/comments.js"
import favoritesRouter from "./routes/favorites.js"
import userRouter from "./routes/user.js"
import favoritesListRouter from "./routes/favoritesList.js"
import adminRouter from "./routes/admin.js"
import adminFilterRouter from "./routes/adminFilter.js"
import approvalRouter from "./routes/approval.js"
import topTenLikedRouter from "./routes/topTenLiked.js"
import rulesRouter from "./routes/rules.js"
import usersList from "./routes/usersList.js"
import userCommentsRouter from "./routes/userComments.js" 

dotenv.config()

const app = express()

const PORT = process.env.PORT || 3000

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Definisanje ejs-a kao view engine
app.set("view engine", "ejs")

// Definisanje statickog foldera za css i slike
app.use(express.static(path.join(__dirname, "public")))

app.use(express.json())
app.use(express.urlencoded({extended: false}))

app.use(cookieParser())

// Middleware za autentikaciju korisnika preko JWT tokena
// Ako postoji validan token, req.user će biti popunjen, inače null
app.use(authenticateToken)

app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'", "'unsafe-inline'"]  // dozvoljava inline JS
  }
}));

// Rute
app.use("/", homeRouter)
app.use("/auth", authRouter)
app.use("/new", newRouter)
app.use("/like", likesRouter)
app.use("/filter", filterRouter)
app.use("/comments", commentsRouter)
app.use("/favorites", favoritesRouter)
app.use("/user", userRouter)
app.use("/favorites-list", favoritesListRouter)
app.use("/admin", adminRouter)
app.use("/admin-filter", adminFilterRouter)
app.use("/approval", approvalRouter)
app.use("/top-ten", topTenLikedRouter)
app.use("/rules", rulesRouter)
app.use("/users-list", usersList)
app.use("/user-comments", userCommentsRouter)

app.listen(PORT, () => {
    console.log(`App is running on port ${PORT}`);
})
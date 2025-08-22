import jwt from "jsonwebtoken"

// Middleware za autentifikaciju korisnika preko JWT tokena
export const authenticateToken = (req, res, next) => {
    // Učitavanje tokena iz cookie-ja
    const token = req.cookies?.token

    // Ako token ne postoji, postavi req.user na null i nastavi dalje
    if(!token) {
        req.user = null 
        return next()  
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if(err) {
            req.user = null
            return next()
        }
        
         // Sprema korisnicke podatke u req.user
        req.user = user 
        next()
    })
}
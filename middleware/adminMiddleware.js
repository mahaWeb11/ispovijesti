export const checkAdmin = (req, res, next) => {
    try {
        if(req.user.role === "admin") {
            return next()
        }
    } catch (error) {
        return res.status(401).json({msg: "Morate biti ulogovani"})
    }
}
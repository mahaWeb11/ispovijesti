export const checkAuth = (req, res, next) => {
    if(req.user) {
        return next()
    } else {
        return res.status(401).json({msg: "Morate biti ulogovani"})
    }
}
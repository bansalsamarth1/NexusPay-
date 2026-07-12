const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const blacklistTokenModel = require("../models/blacklistToken.model")

async function authMiddleware(req, res, next) {
    const token = req.cookies.token || (req.headers.authorization && req.headers.authorization.split(" ")[1])

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized access, token is missing"

        })
    }

    const isBlacklisted = await blacklistTokenModel.findOne({ token })
    if (isBlacklisted) {
        return res.status(401).json({
            message: "Unauthorized access, token is logged out"
        })
    }

    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        const user = await userModel.findById(decode.userId)

        if (!user) {
            return res.status(401).json({
                message: "Unauthorized access, user not found"
            })
        }

        req.user = user;
        return next();

    }
    catch (err) {
        return res.status(401).json({
            message: "Unauthorized access, token is invalid"
        })
    }
}

async function authSystemUserMiddleware(req, res, next) {
    const token = req.cookies.token || (req.headers.authorization && req.headers.authorization.split(" ")[1])

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized access, token is missing"
        })
    }

    const isBlacklisted = await blacklistTokenModel.findOne({ token })
    if (isBlacklisted) {
        return res.status(401).json({
            message: "Unauthorized access, token is logged out"
        })
    }

    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        const user = await userModel.findById(decode.userId).select("+systemUser")
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }
        if (!user.systemUser) {
            return res.status(403).json({
                message: "You are not authorized to perform this action"
            })
        }
        req.user = user;
        return next();
    }
    catch (err) {
        return res.status(401).json({
            message: "Unauthourized access, token is invalid"
        })
    }
}

module.exports = {
    authMiddleware,
    authSystemUserMiddleware
}
const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const emailService = require("../services/email.services")
const blacklistTokenModel = require("../models/blacklistToken.model")
/** 
* - user register controller
* - post /api/auth/register
*/
async function userRegisterController(req, res) {
    const { email, password, name } = req.body

    const isExists = await userModel.findOne({
        email: email
    })

    if (isExists) {
        return res.status(422).json({
            message: "user already exists with email",
            status: "failed"
        })
    }

    const user = await userModel.create({
        email,
        name,
        password
    })
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" })

    res.cookie("token", token)

    res.status(201).json({
        user: {
            _id: user._id,
            email: user.email,
            name: user.name
        },
        token
    })
    await emailService.sendRegistrationEmail(user.email, user.name);

}

/** 
* - user login controller
* - post /api/auth/login
*/

async function userLoginController(req, res) {
    const { email, password } = req.body
    const user = await userModel.findOne({ email }).select("+password")
    if (!user) {

        return res.status(401).json({
            message: "Email or password is invalid",
            status: "failed"
        })
    }

    const isValidPassword = await user.comparePassword(password)
    if (!isValidPassword) {
        return res.status(401).json({
            message: "Email or password is invalid",
            status: "failed"
        })
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" })

    res.cookie("token", token)

    res.status(200).json({
        user: {
            _id: user._id,
            email: user.email,
            name: user.name
        },
        token
    })


}

/** 
* - user logout controller
* - post /api/auth/logout
*/
async function userLogoutController(req, res) {
    const token = req.cookies.token || (req.headers.authorization && req.headers.authorization.split(" ")[1]);

    if (token) {
        await blacklistTokenModel.create({ token });
    }

    res.clearCookie("token");
    res.status(200).json({
        message: "Logged out successfully"
    });
}


module.exports = {
    userRegisterController,
    userLoginController,
    userLogoutController
}
const express = require("express")
const authMiddleware = require("../middleware/auth.middleware")
const accountController = require("../controllers/account.controller")
const router = express.Router()


/*
* - GET /api/account/
* - Protected Route
* - Purpose: To list all accounts for the logged-in user
*/
router.get("/", authMiddleware.authMiddleware, accountController.getAccountsController)

/*
* - POST /api/account/
* - Protected Route
* - Purpose: To create the User's Bank account
*/


router.post("/", authMiddleware.authMiddleware, accountController.createAccountController)

/*
* - GET /api/account/:accountId/balance
* - Protected Route
* - Purpose: To get the balance of the specified account
*/
router.get("/:accountId/balance", authMiddleware.authMiddleware, accountController.getAccountBalanceController)


module.exports = router
import express from "express"

import{
    loginForm,
    login,
    registerForm,
    register,
}from "../controllers/authController.js"
const router = express.Router()

router.get("/login", loginForm)
router.post("/login",login)
router.get("/register", registerForm)
router.post("/register", register)

export default router
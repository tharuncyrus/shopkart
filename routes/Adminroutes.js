import { adminRegister,adminLogin } from "../controls/Admincontrols.js"
import express from "express"



const router = express.Router()

router.post("/admin-register", adminRegister)
router.post("/admin-login", adminLogin)

export default router
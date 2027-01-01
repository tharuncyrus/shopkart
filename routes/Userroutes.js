import {userRegister,userLogin} from "../controls/Usercontrols.js"
import express from "express"



const router = express.Router()

router.post("/user-register", userRegister)
router.post("/user-login", userLogin)

export default router
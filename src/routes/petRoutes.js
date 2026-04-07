import express from "express"
import { getPet, interact } from "../controllers/petController.js"

const router = express.Router()

router.get("/", getPet)
router.post("/interact", interact)

export default router

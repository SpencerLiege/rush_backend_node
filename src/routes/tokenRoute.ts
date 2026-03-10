import express from "express"
import { getPrice } from "../controller/tokenController"


const router = express.Router()

router.get('/', getPrice)

export default router
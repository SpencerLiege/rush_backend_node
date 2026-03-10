import express from "express"
import { getEvents, getHistory } from "../controller/eventsController"

const router = express.Router()

router.get('/', getEvents)
router.post('/history', getHistory)

export default router
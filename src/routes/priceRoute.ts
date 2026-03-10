import express from "express"
import { getEndedBet, getHistory, getLeaderboard, getLiveBet, getRounds } from "../controller/priceController"

const router = express.Router()

router.get('/rounds', getRounds)
router.post('/history', getHistory)
router.post('/bet/live', getLiveBet)
router.post('/bet/ended', getEndedBet)
router.get('/leaderboard', getLeaderboard)

export default router

import { priceContract } from "../config/blockchain";
import { polling } from "../helper/polling";
import asyncHandler from "../middleware/errors/asyncErrorMiddleware";
import { io } from "../server";
import { Config, Leaderboard, Price, PriceBet } from "../types/on-chain";
import { defaultPriceBet, defaultPriceRound } from "../utils/constants";



let isPollingStarted = false

const getRounds = asyncHandler(async (_req, res) => {
    async function fetchRounds() {
        try {
            const [next, live, ended] = await Promise.all([
                priceContract.get_next_round(),
                priceContract.get_live_round(),
                priceContract.get_ended_round()
            ])

            // console.log("Next round:", next, live, ended)
            io.emit("rounds:update", { next: next, live: live, ended: ended })
        } catch (error) {
            // console.log(error)
            io.emit("rounds:update", { next: defaultPriceRound, live: defaultPriceRound, ended: defaultPriceRound })
        }
    }

    // start polling
    if (!isPollingStarted) {
        polling.start("rounds", fetchRounds, 1000)
        isPollingStarted = true
    }

    await fetchRounds()

    res.status(200).json({
        ok: true,
        message: "Polling for rounds started"
    })
})

let activeHistory = new Set<string>()
const getHistory = asyncHandler(async (req, res) => {
    const { user } = req.body

    if (!user) {
        res.status(401).json({
            ok: false,
            message: "No wallet address provided"
        })

        return
    }

    async function fetchHistory() {

        try {
            const config: Config = await priceContract.get_config()

            const betsPromises = []


            for (let index = 1; index < Number(config.id); index++) {
                betsPromises.push(
                    priceContract.get_user_bet(user, index).then((bet: PriceBet) => bet).catch(() => null)
                )
            }

            const bets = (await Promise.all(betsPromises)).filter(Boolean) as PriceBet[]

            // console.log("All bets", bets)

            const roundPromises = bets.map((bet) => priceContract.get_round(bet.id))

            const rounds = await Promise.all(roundPromises)

            // Merge bet and round
            const merge = bets.map((bet, i) => ({
                ...bet, ...rounds[i]
            }))

            // console.log("Merged history", merge)

            io.to(user).emit("history:update", merge)
        } catch (error) {
            // console.log("History error:", error)
            io.to(user).emit("history:update", [])
        }
    }

    // start polling
    if (!activeHistory.has(user)) {
        polling.start(`history:${user}`, fetchHistory, 1000)
        activeHistory.add(user)
    }

    await fetchHistory()

    res.status(200).json({
        ok: true,
        message: "History fetched"
    })

})

let activeLiveBet = new Set<string>()
const getLiveBet = asyncHandler(async (req, res) => {
    const { user } = req.body

    if (!user) {
        res.status(401).json({
            ok: false,
            message: "No wallet address found"
        })
        return
    }

    async function fetchBet() {
        try {
            const liveRound: Price = await priceContract.get_live_round()

            const bet: PriceBet = await priceContract.get_user_bet(user, liveRound.id)

            io.to(user).emit("bet:live:update", bet)
        } catch (error) {
            io.to(user).emit("bet:live:update", defaultPriceBet)
        }

    }

    // start polling 
    if (!activeLiveBet.has(user)) {
        polling.start(`bet:live:${user}`, fetchBet, 1000)
        activeLiveBet.add(user)
    }

    await fetchBet()

    res.status(200).json({
        ok: true,
        message: "Live round bet fetched"
    })
})

let activeEndedBet = new Set<string>()
const getEndedBet = asyncHandler(async (req, res) => {
    const { user } = req.body

    if (!user) {
        res.status(401).json({
            ok: false,
            message: "Wallet address not found"
        })

        return
    }

    async function fetchBet() {
        try {
            const endedRound: Price = await priceContract.get_ended_round()

            const bet: PriceBet = await priceContract.get_user_bet(user, endedRound.id)

            io.to(user).emit("bet:ended:update", bet)
        } catch (error) {
            io.to(user).emit("bet:ended:update", defaultPriceBet)
        }
    }

    // start polling
    if (!activeEndedBet.has(user)) {
        polling.start(`bet:ended:${user}`, fetchBet, 1000)
        activeEndedBet.add(user)
    }

    await fetchBet()

    res.status(200).json({
        ok: true,
        message: "Ended round bet fetched"
    })
})


let isLeaderboardStarted = false
const getLeaderboard = asyncHandler(async (req, res) => {

    async function fetchLeaderboard() {
        try {
            const count: number = await priceContract.get_players_count()
            // console.log("Player count", count)

            // use count to get addresses
            const players: string[] = []
            const leaderboard: Leaderboard[] = []

            for (let index = 1; index < Number(count) + 1; index++) {
                const user = await priceContract.get_player_by_index(index)
                // console.log(user)
                const leaderboardData: Leaderboard = await priceContract.get_leaderboard(user as `0x${string}`)
                // console.log("Data", leaderboardData)
                players.push(user)
                leaderboard.push(leaderboardData)
            }

            // console.log("Board", leaderboard)

            // const sorted = leaderboard.sort((a, b) => (b.total_up + b.total_down) - (a.total_up + a.total_down))

            // console.log("All players", sorted)
            io.emit("leaderboard:update", leaderboard)


            // return { players, leaderboard }
        } catch (error) {
            io.emit("leaderboard:update", [])
        }
    }

    if(!isLeaderboardStarted) {
        polling.start("leaderboard", fetchLeaderboard, 1000)
        isLeaderboardStarted = true
    }

    await fetchLeaderboard()

    res.status(200).json({
        ok: true,
        message: "Leaderboard fetched successfully"
    })
})

export { getRounds, getHistory, getLiveBet, getEndedBet, getLeaderboard }
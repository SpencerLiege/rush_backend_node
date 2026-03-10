import { eventContract } from "../config/blockchain"
import { polling } from "../helper/polling"
import asyncHandler from "../middleware/errors/asyncErrorMiddleware"
import { io } from "../server"
import { Event, EventBet } from "../types/on-chain"


let isEventPolling = false
const getEvents = asyncHandler(async (_req, res) => {

    async function fetchEvents() {
        try {
            const eventCount = await eventContract.get_event_count()
            const allEvents: Event[] = []
            if (eventCount && eventCount > 1) {
                for (let i = 0; i < eventCount; i++) {
                    const res = await eventContract.get_event(i)
                    allEvents.push(res)
                }
            }

            io.emit("events:update", allEvents)

        } catch (error) {

            io.emit("events:update", [])

        }
    }

    if (!isEventPolling) {
        polling.start("events", fetchEvents, 1000)
        isEventPolling = true
    }

    await fetchEvents()

    res.status(200).json({
        ok: true,
        message: "Event fetched"
    })
})


let activeEventHistory = new Set<string>()
const getHistory = asyncHandler(async (req, res) => {
    const { user } = req.body

    if (!user) {
        res.status(401).json({
            ok: true,
            message: "Wallet address not provided"
        })
        return
    }

    async function fetchHistory() {
        try {
            const count = await eventContract.get_event_count()

            const betsPromises = []

            for (let index = 1; index < Number(count) + 1; index++) {
                betsPromises.push(
                    eventContract.get_user_bet(user, index).then((bet: EventBet) => bet).catch(() => null)
                )
            }

            const bets = (await Promise.all(betsPromises)).filter(Boolean) as EventBet[]

            console.log("All bets", bets)

            const roundPromises = bets.map((bet) => eventContract.get_event(bet.event_id))

            const rounds = await Promise.all(roundPromises)

            // Merge bet and round
            const merge = bets.map((bet, i) => ({
                ...bet, ...rounds[i]
            }))

            // console.log("Merged history", merge)
            io.to(user).emit("events:history:update", merge)
        } catch (error) {
            io.to(user).emit("events:history:update", [])
        }
    }

    if(!activeEventHistory.has(user)) {
        polling.start(`history:${user}`, fetchHistory, 1000)
        activeEventHistory.add(user)
    }

    await fetchHistory()

    res.status(200).json({
        ok: true,
        message: "Events history fetched"
    })
})

export { getEvents, getHistory}
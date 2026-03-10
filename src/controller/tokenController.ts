import { ENV } from "../utils/env";
import asyncHandler from "../middleware/errors/asyncErrorMiddleware";
import { polling } from "../helper/polling";
import { io } from "../server";


let tokenPolling = false
const getPrice = asyncHandler(async (_req, res) => {
    const token = ENV.STORK_AUTH_TOKEN
    const endpoint = ENV.STORK_ENDPOINT

    if (!token || !endpoint) {
        // error response
        res.status(401).json({
            ok: false,
            message: "Endpoint or Auth not provided"
        })
    }

    async function fetchToken() {
        try {
            const fetchP = await fetch(`${endpoint}?assets=STRKUSD`, {
                method: 'GET',
                headers: {
                    Authorization: `${token}`,
                    Accept: "**"
                }
            })

            const data = await fetchP.json()
            // console.log("Current price", data.data.STRKUSD.price)
            io.emit("token:update", data.data.STRKUSD.price)


        } catch {
            // console.log("Error connecting to oracle")

            io.emit("token:update", "0")
        }
    }

    if(!tokenPolling) {
        polling.start("token", fetchToken, 1000)
        tokenPolling = true
    }

    await fetchToken()

    res.status(200).json({
        ok: true,
        message: "Token price fetched."
    })
})

export { getPrice }
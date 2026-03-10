import express, { type Request, Response} from "express"
import { config, configDotenv } from "dotenv"
import cors from "cors"
import { createServer } from "http"
import { Server } from "socket.io"
import { errorHandler, notFound } from "./middleware/errors/errorMiddleware"
import tokenRouter from "./routes/tokenRoute"
import priceRouter from "./routes/priceRoute"
import eventsRouter from "./routes/eventsRoute"
import { ENV } from "./utils/env"
import { GameEngine } from "./helper/gameEngine"

(BigInt.prototype as any).toJSON = function () {
  return this.toString();
};

const app = express()
const port = ENV.PORT
// cons= ENV.VERSION

const allowedOrigins = [
    "http://localhost:3000"
]

// cors setup
const corsSetup = cors({
    origin: (origin, callback) => {
        if (allowedOrigins.includes(origin ?? "") || !origin) {
            callback(null, true)
        } else {
            callback(new Error(`Origin ${origin} not allowed, blocked by CORS`))
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
})

app.use(corsSetup)


// create http and websocket server
const httpServer = createServer(app)

export const io = new Server(httpServer, {
    cors: {
        origin: allowedOrigins,
        methods: ["GET", "POST"],
        credentials: true
    }
})

export const gameEngine = new GameEngine(io)

// JSON parser
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Home
app.get(`/`, (req: Request, res: Response) => {
    res.send("Rush hour")
})

// routes
app.use(`/token`, tokenRouter)
app.use(`/price`, priceRouter)
app.use(`/events`, eventsRouter)
// app.use(`/${version}/quest`, )

// error middleware
app.use(errorHandler)
app.use(notFound)


// web socket connection
io.on("connection", (socket) => {
    console.log(`User ${socket.id} connected`)

    socket.on("join", (user) => {
        if(user) {
            socket.join(user)
            console.log(`Socket ${socket.id} joined room: ${user}`)
        }
    })

    socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id)
    })

    socket.on("leave", (user) => {
        if(user) {
            socket.leave(user)
            console.log(`Socket ${socket.id} left the room: ${user}`)
        }
    })
    // socket.on("join")
})


httpServer.listen(port, () => {
    console.log(`Rush server is on http://localhost:${port}`)
})
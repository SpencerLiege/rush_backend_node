import { Server } from "socket.io";
import { GameSession } from "./gameSession";
import { Question } from "../types/off-chain";


export class GameEngine {
    private sessions: Map<number, GameSession> = new Map()

    constructor(private io: Server) {}

    createSession(questId: number, category: string, questions: Question[]) {
        const session = new GameSession(questId, category, questions)
        this.sessions.set(questId, session)
        
        console.log('Session created')
        return session
    }

    getSession(questId: number) {
        return this.sessions.get(questId)
    }

    startGame(questId: number) {
        const session = this.sessions.get(questId)
        if(!session) return

        session.isActive = true
        this.runGameLoop(session)
    }

    private async runGameLoop(session: GameSession) {
        while(session.isActive) {
            const question = session.getCurrentQuestion()

            // console.log("Current question", question)
            this.io.to(`quest-${session.questId}`).emit("question", {
                text: question.text,
                options: question.options
            })

            let timeLeft = 30

            const interval = setInterval(() => {
                // console.log("Time left", timeLeft)
                this.io.to(`quest-${session.questId}`).emit("timer", timeLeft)
                timeLeft--
            }, 1000)

            await new Promise(resolve => setTimeout(resolve, 30000))

            clearInterval(interval)

            this.io.to(`quest-${session.questId}`).emit("leaderboard", session.getLeaderboard())

            await new Promise(resolve => setTimeout(resolve, 5000))

            session.nextQuestion()

        }

        this.io.to(`quest-${session.questId}`).emit("gameEnded", session.getLeaderboard())
        // console.log("Leaderboard", session.getLeaderboard())
    }
}
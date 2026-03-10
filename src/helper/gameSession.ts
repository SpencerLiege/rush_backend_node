import { Question } from "../types/off-chain"

export class GameSession {
    questId: number
    category: string
    questions: Question[]
    players: Map<`0x${string}`, number> = new Map()
    currentIndex = 0
    isActive = false

    constructor(quesId: number, category: string, questions: Question[]) {
        this.questId = quesId
        this.category = category
        this.questions = questions
    }

    // Add player to session
    addPlayer(address: `0x${string}`) {
        if(!this.players.has(address)) {
            this.players.set(address, 0)
        }
    }

    // get current question
    getCurrentQuestion() {
        return this.questions[this.currentIndex]
    }

    // submit answer
    submitAnswer(address: `0x${string}`, selectedIndex: number, timeLeft: number) {
        const question = this.getCurrentQuestion()
        if(!question) return

        if(selectedIndex === question.correctIndex) {
            // fastest answer gets more point
            const score = 1000 + timeLeft * 10
            const prev = this.players.get(address) || 0
            this.players.set(address, prev + score)

        }
    }

    nextQuestion() {
        this.currentIndex++
        if(this.currentIndex >= this.questions.length) {
            this.isActive = false
        }
    }

    getLeaderboard() {
        return [...this.players.entries()]
            .map(([player, score]) => ({ player, score}))
            .sort((a, b) => b.score - a.score)
    }
}
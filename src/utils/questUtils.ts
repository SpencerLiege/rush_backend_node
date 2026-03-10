import { Question } from "../types/off-chain";

export function pickRandomQuestions(pool: Question[], count: number): Question[] {
    const shuffled = [...pool].sort(() => 0.5 - Math.random())

    return shuffled.slice(0, count)
}
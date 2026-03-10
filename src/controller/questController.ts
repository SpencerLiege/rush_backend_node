import { Server } from "socket.io";
import { GameEngine } from "../helper/gameEngine";
import { questionsPool } from "../helper/questions";
import asyncHandler from "../middleware/errors/asyncErrorMiddleware";
import { pickRandomQuestions } from "../utils/questUtils";
import { gameEngine } from "../server";
import { questContract } from "../config/blockchain";
import { Quest } from "../types/on-chain";

const createQuest = asyncHandler(async (req, res) => {
    const { category, questId, noq } = req.body

    if (!category || !questId || !noq) {
        res.status(400).json({
            ok: false,
            message: "A required field is missing"
        })
        return
    }

    try {
        // get random question
        const questionsCategory = questionsPool.filter(e => e.category === category)

        if (questionsCategory.length === 0) {
            res.status(404).json({
                ok: false,
                message: "No questions found for this category"
            })

            return
        }

        const questions = pickRandomQuestions(questionsCategory, noq)

        gameEngine.createSession(Number(questId), category, questions)

        res.status(201).json({
            ok: true,
            message: `Session for quest: ${questId} created`
        })

    } catch (error: any) {
        res.status(500).json({
            ok: false,
            message: error.message || "Failed to crated game session"
        })

        return
    }


})

const startQuest = asyncHandler(async (req, res) => {
    const { questId } = req.body

    if (!questId) {
        res.status(400).json({
            ok: false,
            message: "QuestId is required"
        })

    }

    try {
        const quest: Quest = await questContract.get_quest(Number(questId))

        if(quest.id === 0 || !quest) {
            res.status(404).json({
                ok: false,
                message: "Quest not found"
            })

            return
        }

        const session = gameEngine.getSession(Number(questId))

        if (!session) {
            res.status(404).json({
                ok: false,
                message: "Session not found"
            })

            return
        }

        gameEngine.startGame(Number(questId))

        res.status(200).json({
            ok: true,
            message: `Quest ${questId} started`,
            started: quest.started,
            participants: quest.participants
        })

    } catch (error: any) {
        res.status(500).json({
            ok: false,
            message: error.message || "Failed to start quest"
        })
    }

})

const endQuest = asyncHandler(async (req, res) => {
    const  { questId } = req.body

    if(!questId) {
        res.status(400).json({
            ok: false,
            message: "QuestId is required"
        })

        return
    }

    try {
        const quest: Quest = await questContract.get_quest(Number(questId))

        if(!quest.started) {
            res.status(400).json({ 
                ok: false,
                message: "Quest has not started"
            })

            return
        }

        // get game session to check active state
        const session = gameEngine.getSession(Number(questId))

        if(!session?.isActive) {
            await questContract.end_quest(Number(questId))

            res.status(200).json({
                ok: true,
                message: "Quest ended"
            })
        }

    } catch (error: any) {
        res.status(500).json({
            ok: false,
            message: error.message || `Failed to end quest: ${questId}`
        })
    }
})

const joinQuest = asyncHandler(async (req, res) => {
    const { questId, user } = req.body

    // check if status is started and not ended then add player to game 
    const quest: Quest = questContract.get_quest(Number(questId))

    if(quest.started || !quest.ended) {
        res.status(401).json({
            ok: false,
            message: "Event not playable"
        })
        
        return
    }

    try {

        const session = gameEngine.getSession(Number(questId))
        session?.addPlayer(user as `0x${string}`)

        res.status(201).json({
            ok: true,
            message: `Player ${user} added`
        })

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Failed to add player"
        })

        return
    }


})

const claimReward = asyncHandler(async (req, res) => {

})

export { createQuest, startQuest, endQuest, joinQuest, claimReward }
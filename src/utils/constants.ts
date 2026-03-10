import { CairoCustomEnum } from "starknet";
import { Price, PriceBet } from "../types/on-chain";
import { makePriceEnum } from "./converter";

export const defaultPriceRound: Price = {
    id: 0,
    bear_pool: 0,
    bull_pool: 0,
    total_pool: 0,
    start_time: 0,
    lock_time: 0,
    end_time: 0,
    start_price: 0,
    lock_price: 0,
    end_price: 0,
    started: false,
    locked: false,
    ended: false,
    executed: false,
    result: "",
    participants: 0
}

export const defaultPriceBet: PriceBet = {
    user: "",
    id: 0,
    amount: 0,
    direction: "",
    won: false,
    reward: 0,
    claimed: false,
    profit: 0,
    refund: false
}
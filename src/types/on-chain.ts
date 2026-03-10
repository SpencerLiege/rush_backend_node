import { CairoCustomEnum, CairoOption, Uint256 } from "starknet";


export interface Config {
    admin: string,
    treasury_fee: bigint | number | Uint256,
    treasury_address: string,
    id: number | bigint,
    token: string
}


export interface Quest {
    id: number | bigint,
    user: string,
    title: string,
    entry_fee: number | bigint | Uint256
    stake: number | bigint | Uint256,
    participants: number | bigint,
    started: boolean,
    ended: boolean
}

// export interface Price {
export interface Price {
    id: number | bigint,
    bull_pool: number | bigint | Uint256,
    bear_pool: number | bigint | Uint256,
    total_pool: number | bigint | Uint256,
    start_time: number | bigint,
    lock_time: number | bigint,
    end_time: number | bigint,
    start_price: number | bigint,
    lock_price: number | bigint,
    end_price: number | bigint,
    started: boolean | bigint,
    locked: boolean | bigint,
    ended: boolean,
    executed: boolean,
    result: CairoOption<CairoCustomEnum> | string,
    participants: number | bigint
}

export interface PriceBet {
    user: string,
    id: bigint | number,
    amount: bigint | number | Uint256,
    direction: CairoCustomEnum | string,
    won: boolean,
    reward: bigint | number | Uint256,
    claimed: boolean,
    profit: bigint | number | Uint256,
    refund: boolean
}

export interface Leaderboard {
    user: string,
    total_amount: number,
    total_won: number,
    total_lost: number,
    total_up: number,
    total_down: number,
    profit: number
}


export interface Event {
    event_id: number | bigint,
    name: string,
    home_team: string,
    away_team: string,
    binary: boolean,
    category: string,
    start_time: number | bigint,
    end_time: number | bigint,
    resolved: boolean,
    yes_pool: number | bigint | Uint256,
    no_pool: number | bigint | Uint256,
    total_pool: number | bigint | Uint256,
    result: CairoOption<CairoCustomEnum>,
    started: boolean,
    ended: boolean,
    archived: boolean,
    participants: number | bigint,
    option_a: string,
    option_b: string,
    option_c: string,
    option_d: string,
    option_a_pool: number | bigint | Uint256,
    option_b_pool: number | bigint | Uint256,
    option_c_pool: number | bigint | Uint256,
    option_d_pool: number | bigint | Uint256,
}

export interface EventBet {
    user: string,
    event_id: number | bigint,
    amount: number | bigint | Uint256,
    pick: CairoCustomEnum,
    won: boolean,
    reward: number | bigint | Uint256,
    profit: number | bigint | Uint256,
    refund: boolean,
    claimed: boolean
}

export type EventHistory = Event & EventBet
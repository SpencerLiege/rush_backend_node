import { config } from "dotenv";

config()

export const ENV = {
    PORT: process.env.PORT || 6000,
    VERSION: process.env.VERSION,
    STORK_ENDPOINT: process.env.STORK_ENDPOINT,
    STORK_AUTH_TOKEN: process.env.STORK_AUTH_TOKEN,
    ADMIN_ADDRESS: process.env.ADMIN_ADDRESS as `0x${string}`,
    ADMIN_PRIVATE_KEY: process.env.ADMIN_PRIVATE_KEY as `0x${string}`,
    EVENTS: process.env.EVENTS_CONTRACT_ADDRESS as `0x${string}`,
    PRICE: process.env.PRICE_CONTRACT_ADDRESS as `0x${string}`
}
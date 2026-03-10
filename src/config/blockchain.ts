import { configDotenv } from "dotenv";
import { Account, Contract, RpcProvider } from "starknet";
import { eventAbi, priceAbi, questAbi } from "../helper/abi";
import { ENV } from "../utils/env";


configDotenv()

const address = ENV.ADMIN_ADDRESS
const privateKey = ENV.ADMIN_PRIVATE_KEY
const eventsContractAddress = ENV.EVENTS
const priceContractAddress = ENV.PRICE
const questContractAddress = ""


// Zan node RPC 0.10.0 
const rpc = new RpcProvider({
    nodeUrl: 'https://api.zan.top/public/starknet-sepolia/rpc/v0_10'
})

// create private account 
const adminAccount = new Account({
    provider: rpc,
    address,
    signer: privateKey
})

// for read-write access (EVENT)
export const eventContract = new Contract({
    abi: eventAbi,
    address: eventsContractAddress,
    providerOrAccount: adminAccount
})

// for read-write access (PRICE)
export const priceContract = new Contract({
    abi: priceAbi,
    address: priceContractAddress,
    providerOrAccount: adminAccount
})

// for read-write access (QUEST)
export const questContract = new Contract({
    abi: questAbi,
    address: questContractAddress,
    providerOrAccount: adminAccount
})
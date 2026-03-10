export type PollingCallback = () => Promise<void>

class Polling {
    private intervals : Map<string, NodeJS.Timeout> = new Map()

    globalPoling(key: string, callbabck: PollingCallback, intervalMs: number) {
        if(this.intervals.has(key)) return

        const intervalId = setInterval(async () => {
            try {
                await callbabck()

            } catch (err: any) {
                console.error(`Global pooling error`, err)
            }
        }, intervalMs)

        this.intervals.set(key, intervalId)
        console.log("Globall pooling started")
    }

    start(key: string, callbabck: PollingCallback, intervalMs: number) {
        // avoid duplicate for a user
        if(this.intervals.has(key)) {
            console.log(`Pooling already running for ${key}`)
            return
        }

        const intervalId = setInterval(async () => {
            try{
                await callbabck()
            } catch (err: any) {
                console.error('Pooling error', err.message)
            }
        }, intervalMs)

        this.intervals.set(key, intervalId)
        console.log(`Pooling started for key ${key}`)

    }
    
    stop(key: string) {
        const intervalId = this.intervals.get(key)
        if(intervalId) {
            clearInterval(intervalId)
            this.intervals.delete(key)
            console.log(`Pooling stopped for ${key}`)
        }
    }

    stopAll() {
        for (const intervalId of this.intervals.values()) {
            clearInterval(intervalId)
        }

        this.intervals.clear()
        console.log("All pooling clear")
    }
}

export const polling = new Polling()
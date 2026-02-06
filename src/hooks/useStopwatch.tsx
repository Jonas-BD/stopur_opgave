import { useEffect, useState } from "react"

export function useStopwatch() {
    const [time, setTime] = useState<number>(0)
    const [isRunning, setIsRunning] = useState<boolean>(false)

    useEffect(() => {
        let interval: number | undefined

        if (isRunning) {
            interval = window.setInterval(() => {
                setTime((prevTime) => prevTime + 1)
            }, 1000)
        }
        
        return () => {
            if (interval) {
                clearInterval(interval)
            }
        }
    }, [isRunning])

    return { time, isRunning, setIsRunning, setTime }
}
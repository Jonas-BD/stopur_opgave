import { Button } from "../Button/Button";
import { useStopwatch } from "../../hooks/useStopwatch";
import { TimeDisplay } from "../timeDisplay/timeDisplay";
import style from './Stopwatch.module.scss'

export function Stopwatch() {
    const { time, setIsRunning, setTime } = useStopwatch()

    return (
        <div className={style.container}>
            <TimeDisplay time={time} />
            <div className={style.buttons}>
                <Button text="Start" onClick={() => setIsRunning(true)} />
                <Button text="Stop" onClick={() => setIsRunning(false)} />
                <Button text="Reset" onClick={() => setTime(0)} />
            </div>
        </div>
    )
}
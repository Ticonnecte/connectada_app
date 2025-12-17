import { createContext, useContext, useState } from "react"

// Define o tipo do timer
interface IuseTimers {
    startTime: number
    endTime: number
}

// Cria o contexto para o timer
const TimerContext = createContext<
    | {
        timers: Map<string, IuseTimers>
        startCooldown: (flag: string, cooldownTime: number) => void
        resetCooldown: (flag: string) => void
        getTimer: (flag: string) => { timeRemaining: number; isEnd: boolean }
    }
    | undefined
>(undefined)

interface TimerProviderProps {
    children: React.ReactNode
}

export function TimerProvider({ children }: TimerProviderProps) {
    const [timers, setTimers] = useState<Map<string, IuseTimers>>(new Map())

    const startCooldown = (flag: string, cooldownTime: number) => {
        const startTime = new Date().getTime() // Marca o horário de início
        const endTime = startTime + cooldownTime * 60 * 1000 // Define o tempo de fim

        const timerData: IuseTimers = {
            startTime,
            endTime,
        }

        setTimers((prevTimers) => {
            const newTimers = new Map(prevTimers)
            newTimers.set(flag, timerData)
            return newTimers
        })
    }

    const resetCooldown = (flag: string) => {
        const timerData: IuseTimers = { startTime: 0, endTime: 0 }

        setTimers((prevTimers) => {
            const newTimers = new Map(prevTimers)
            newTimers.set(flag, timerData)
            return newTimers
        })
    }

    const getTimer = (flag: string) => {
        const timer = timers.get(flag)
        if (!timer) return { timeRemaining: 0, isEnd: true }

        const currentTime = new Date().getTime()
        const timeRemaining = Math.max(timer.endTime - currentTime, 0)
        const isEnd = currentTime > timer.endTime

        return { timeRemaining, isEnd }
    }

    return (
        <TimerContext.Provider value={{ timers, startCooldown, resetCooldown, getTimer }}>{children}</TimerContext.Provider>
    )
}

// Hook customizado para acessar o contexto
export const useTimers = () => {
    const context = useContext(TimerContext)
    if (!context) {
        throw new Error("useTimers deve ser usado dentro do TimerProvider")
    }
    return context
}

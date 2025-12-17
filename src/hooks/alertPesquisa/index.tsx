import { createContext } from "react";

export function AlertProvider({ children }: { children: React.ReactNode }) {
    const AlertContext = createContext<
        | {
            state: boolean;
            setState: () => void;
        }
        | undefined
    >(undefined);
    return (
        <AlertContext.Provider
            value={{
                state,
                setState
            }}
        >
            {children}
        </AlertContext>
    )
}
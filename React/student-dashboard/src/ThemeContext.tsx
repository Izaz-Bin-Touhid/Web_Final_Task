import { createContext, useState } from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'

type themeContextType = {
    theme: string,
    toggleTheme: () => void
}

export const ThemeContext = createContext<themeContextType>({
    theme: "light",
    toggleTheme: () => { }
})

interface themeProviderProps {
    children: ReactNode
}

export default function ThemeProvider({ children }: themeProviderProps) {

    let [theme, setTheme] = useState<string>("light")

    function toggleTheme() {
        if (theme === "light") {
            setTheme("dark")
        }
        else {
            setTheme("light")
        }
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

ThemeProvider.propTypes = {
    children: PropTypes.node.isRequired
}

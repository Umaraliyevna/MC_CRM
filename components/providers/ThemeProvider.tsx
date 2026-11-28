"use client"
import { createContext, useContext, useEffect, useState } from "react"

type Theme = "light" | "dark"
type ThemeContextValue = { theme: Theme; toggleTheme: () => void }
const ThemeContext = createContext<ThemeContextValue>({
	theme: "light",
	toggleTheme: () => {},
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const [theme, setTheme] = useState<Theme>("light")
	useEffect(() => {
		const saved = localStorage.getItem("nexus-theme") as Theme | null
		if (saved === "dark" || saved === "light") setTheme(saved)
	}, [])
	useEffect(() => {
		document.documentElement.classList.toggle("dark", theme === "dark")
		document.documentElement.style.colorScheme = theme
		localStorage.setItem("nexus-theme", theme)
	}, [theme])
	return (
		<ThemeContext.Provider
			value={{
				theme,
				toggleTheme: () => setTheme((v) => (v === "light" ? "dark" : "light")),
			}}
		>
			{children}
		</ThemeContext.Provider>
	)
}
export const useTheme = () => useContext(ThemeContext)

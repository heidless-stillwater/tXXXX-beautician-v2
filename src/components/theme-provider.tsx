
"use client"

import * as React from "react"
import { allThemes, defaultTheme, type ThemeCategory, type ThemeDefinition, type ThemeMode } from '@/lib/themes'

type ThemeProviderProps = {
  children: React.ReactNode
  storageKey?: string
}

type ThemeProviderState = {
  mode: ThemeMode
  colorTheme: string
  category: ThemeCategory
  currentThemeDef?: ThemeDefinition
  setColorTheme: (category: ThemeCategory, name:string) => void
  toggleMode: () => void
}

const initialState: ThemeProviderState = {
  mode: defaultTheme.mode,
  colorTheme: defaultTheme.name,
  category: defaultTheme.category,
  setColorTheme: () => null,
  toggleMode: () => null,
}

const ThemeProviderContext = React.createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  storageKey = 'app-ui-theme',
  ...props
}: ThemeProviderProps) {
  const [themeState, setThemeState] = React.useState(() => {
    try {
      const stored = localStorage.getItem(storageKey)
      if (stored) {
        return JSON.parse(stored)
      }
    } catch (e) {
      console.warn("Failed to load theme from localStorage", e)
    }
    return {
      mode: defaultTheme.mode,
      colorTheme: defaultTheme.name,
      category: defaultTheme.category,
    }
  })

  React.useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(themeState.mode)

    const themeToClassName = (themeName: string) => themeName.toLowerCase().replace(/[\s_&]+/g, '-')

    const allThemeClassNames = allThemes.map(t => themeToClassName(t.name))
    root.classList.remove(...allThemeClassNames)
    root.classList.add(themeToClassName(themeState.colorTheme))
    
    try {
        localStorage.setItem(storageKey, JSON.stringify(themeState))
    } catch(e) {
        console.warn("Failed to save theme to localStorage", e)
    }
  }, [themeState, storageKey])

  const setColorTheme = (category: ThemeCategory, colorTheme: string) => {
    setThemeState((prevState: Omit<ThemeProviderState, 'setColorTheme' | 'toggleMode' | 'currentThemeDef'>) => ({ ...prevState, category, colorTheme }))
  }

  const toggleMode = () => {
    setThemeState((prevState: Omit<ThemeProviderState, 'setColorTheme' | 'toggleMode' | 'currentThemeDef'>) => ({
      ...prevState,
      mode: prevState.mode === "light" ? "dark" : "light",
    }))
  }

  const currentThemeDef = allThemes.find(
    (t) => t.name === themeState.colorTheme && t.category === themeState.category
  )

  const value = {
    ...themeState,
    currentThemeDef,
    setColorTheme,
    toggleMode,
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = React.useContext(ThemeProviderContext)

  if (context === undefined)
    throw new Error('useTheme must be used within a ThemeProvider')

  return context
}

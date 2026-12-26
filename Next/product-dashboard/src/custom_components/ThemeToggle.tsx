"use client"

export default function ThemeToggle() {

    function toggleTheme() {
        // html e "dark" class thakle sorabe, na thakle lagabe
        const isDark = document.documentElement.classList.toggle("dark")
        localStorage.setItem("theme", (isDark) ? ("dark") : ("light"))
    }

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="rounded-md bg-brand-dark px-3 py-2 text-sm font-semibold text-white hover:bg-white hover:text-brand cursor-pointer"
        >
            {/* light mode e "Dark" dekhay, dark mode e "Light" */}
            <span className="dark:hidden">🌙 Dark</span>
            <span className="hidden dark:inline">☀️ Light</span>
        </button>
    )
}

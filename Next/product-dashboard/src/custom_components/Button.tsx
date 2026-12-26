type ButtonProps = {
    children: React.ReactNode,
    variant?: "primary" | "secondary" | "danger",
    type?: "button" | "submit",
    disabled?: boolean,
    onClick?: () => void
}

// variant onujayi color
const variantClasses = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    secondary: "bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600",
    danger: "bg-red-600 text-white hover:bg-red-700"
}

export default function Button({ children, variant = "primary", type = "button", disabled = false, onClick }: ButtonProps) {
    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]}`}
        >
            {children}
        </button>
    )
}

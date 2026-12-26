// backend er message "price must be a positive number" er moto field name diye shuru hoy
// tai message er shuru dekhe bujhi kon field e vul
export function inputClass(errorMsg: string, field: string) {
    const hasError = errorMsg.split(", ").some((m) => m.startsWith(field + " "))

    const base = "w-full rounded-md border px-3 py-2 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2"

    if (hasError) {
        return `${base} border-red-500 focus:ring-red-400`
    }
    return `${base} border-slate-300 dark:border-slate-600 focus:ring-brand`
}

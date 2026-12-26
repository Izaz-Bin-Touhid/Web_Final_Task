// "use client" nai, tai eta Server Component (shudhu label ar time dekhay)
type RenderInfoProps = {
    label: string,
    time: string,
    note: string
}

export default function RenderInfo({ label, time, note }: RenderInfoProps) {
    return (
        <div className="my-6 rounded-lg border-l-4 border-brand bg-brand-light p-4 text-slate-800 dark:bg-slate-800 dark:text-slate-100">
            <p className="text-lg font-bold">{label}</p>
            <p>Time: <span className="font-mono font-semibold">{time}</span></p>
            <p className="text-sm text-slate-600 dark:text-slate-300">{note}</p>
        </div>
    )
}

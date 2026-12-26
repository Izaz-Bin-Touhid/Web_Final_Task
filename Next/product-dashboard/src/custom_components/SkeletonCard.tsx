// loading er shomoy dhushor box, animate-pulse diye halka kape
export default function SkeletonCard() {
    return (
        <div className="animate-pulse rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-3 h-5 w-2/3 rounded bg-slate-200 dark:bg-slate-700"></div>
            <div className="mb-2 h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-700"></div>
            <div className="mb-2 h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-700"></div>
            <div className="mb-2 h-4 w-full rounded bg-slate-200 dark:bg-slate-700"></div>
            <div className="h-6 w-20 rounded-full bg-slate-200 dark:bg-slate-700"></div>
        </div>
    )
}

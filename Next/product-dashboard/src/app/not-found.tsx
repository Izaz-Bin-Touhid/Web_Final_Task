import Link from "next/link"

export default function NotFound() {
    return (
        <main className="mx-auto max-w-5xl px-4 py-8">
            <h1 className="mb-4 text-3xl font-bold">404 - Not Found</h1>
            <p className="mb-6 text-slate-500 dark:text-slate-400">Your requested page or product is not found.</p>

            <Link className="font-semibold text-brand hover:underline dark:text-blue-400" href="/products">Back to products</Link>
        </main>
    )
}

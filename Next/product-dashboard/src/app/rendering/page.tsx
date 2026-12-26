import Link from "next/link"

const pages = [
    {
        href: "/rendering/csr",
        title: "CSR - Client Side Rendering",
        text: "Browser e JavaScript chole, tarpor useEffect e Axios diye data ane."
    },
    {
        href: "/rendering/ssr",
        title: "SSR - Server Side Rendering",
        text: "Protita request e server data ane, tarpor HTML banay pathay."
    },
    {
        href: "/rendering/ssg",
        title: "SSG - Static Site Generation",
        text: "Build er shomoy ekbar data ane, HTML cache kore rakhe."
    }
]

export default function RenderingPage() {
    return (
        <main className="mx-auto max-w-5xl px-4 py-8">
            <h1 className="mb-2 text-3xl font-bold">Rendering</h1>
            <p className="mb-6 text-slate-500 dark:text-slate-400">Same product list, three different ways of rendering</p>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {
                    pages.map((p) => (
                        <Link
                            key={p.href}
                            href={p.href}
                            className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
                        >
                            <h2 className="mb-2 text-lg font-bold text-brand dark:text-blue-400">{p.title}</h2>
                            <p className="text-sm text-slate-600 dark:text-slate-300">{p.text}</p>
                        </Link>
                    ))
                }
            </div>
        </main>
    )
}

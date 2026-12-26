import Link from "next/link"

export default function NotFound() {
    return (
        <main className="pageContainer">
            <h1 className="pageTitle">404 - Not Found</h1>
            <p className="tagline">Your requested page or product is not found.</p>

            <Link className="link" href="/products">Back to products</Link>
        </main>
    )
}

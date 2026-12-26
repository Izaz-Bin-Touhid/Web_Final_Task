"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import ThemeToggle from "./ThemeToggle"

export default function Navbar() {

    // current page er URL, jemon "/products"
    const pathname = usePathname()

    // mobile e menu khola na bondho
    const [menuOpen, setMenuOpen] = useState<boolean>(false)

    const links = [
        { href: "/", label: "Home", active: pathname === "/" },
        { href: "/products", label: "Products", active: pathname.startsWith("/products") },
        { href: "/rendering", label: "Rendering", active: pathname.startsWith("/rendering") },
        { href: "/about", label: "About", active: pathname === "/about" },
        { href: "/help", label: "Help", active: pathname === "/help" }
    ]

    return (
        <nav className="bg-brand text-white shadow-md">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
                <span className="text-lg font-bold">Product Inventory</span>

                {/* shudhu mobile e dekhay */}
                <button
                    type="button"
                    className="rounded-md border border-white/50 px-3 py-1 hover:bg-brand-dark md:hidden cursor-pointer"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Open menu"
                >
                    {(menuOpen) ? ("✕") : ("☰")}
                </button>

                {/* mobile e menuOpen hole dekhay, md theke shob shomoy dekhay */}
                <div className={`${(menuOpen) ? ("flex") : ("hidden")} w-full flex-col gap-1 md:flex md:w-auto md:flex-row md:items-center md:gap-2`}>
                    {
                        links.map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                onClick={() => setMenuOpen(false)}
                                className={(l.active)
                                    ? ("rounded-md bg-white px-3 py-2 font-semibold text-brand")
                                    : ("rounded-md px-3 py-2 hover:bg-brand-dark")}
                            >{l.label}</Link>
                        ))
                    }

                    <ThemeToggle></ThemeToggle>
                </div>
            </div>
        </nav>
    )
}

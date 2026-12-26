"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import styles from "./Navbar.module.css"

export default function Navbar() {

    // current page er URL, jemon "/products"
    const pathname = usePathname()

    return (
        <nav className={styles.navbar}>
            <span className={styles.brand}>Product Inventory</span>

            <Link
                className={(pathname === "/") ? (styles.activeLink) : (styles.link)}
                href="/"
            >Home</Link>

            <Link
                className={(pathname.startsWith("/products")) ? (styles.activeLink) : (styles.link)}
                href="/products"
            >Products</Link>

            <Link
                className={(pathname === "/about") ? (styles.activeLink) : (styles.link)}
                href="/about"
            >About</Link>

            <Link
                className={(pathname === "/help") ? (styles.activeLink) : (styles.link)}
                href="/help"
            >Help</Link>
        </nav>
    )
}

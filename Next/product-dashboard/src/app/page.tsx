"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { Product, ProductListResponse } from "@/types/product"
import { getErrorMessage } from "@/lib/getErrorMessage"
import ErrorAlert from "@/custom_components/ErrorAlert"

export default function Home() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await axios.get<ProductListResponse>("http://localhost:4000/products")
                setProducts(response.data.data)
            }
            catch (error) {
                setErrorMsg(getErrorMessage(error))
            }
            finally {
                setLoading(false)
            }
        }

        loadProducts()
    }, [])

    const totalProducts = products.length

    const activeProducts = products.filter((p) => p.isActive).length

    let totalStock = 0
    for (const p of products) {
        totalStock = totalStock + p.stock
    }

    const stats = [
        { label: "Total Products", value: totalProducts },
        { label: "Active Products", value: activeProducts },
        { label: "Total Stock", value: totalStock }
    ]

    return (
        <main className="mx-auto max-w-5xl px-4 py-8">
            {/* Task 1: boro, bold, blue heading */}
            <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400">Product Inventory Dashboard</h1>
            <p className="mt-2 mb-6 text-slate-500 dark:text-slate-400">Keep track of your products and stock in one place</p>

            {
                (errorMsg) ? (<ErrorAlert message={errorMsg}></ErrorAlert>) : ("")
            }

            {
                (loading) ? (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {
                            [1, 2, 3].map((n) => (
                                <div key={n} className="h-28 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700"></div>
                            ))
                        }
                    </div>
                ) : (errorMsg) ? (
                    ""
                ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {
                            stats.map((s) => (
                                <div key={s.label} className="rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800">
                                    <p className="text-4xl font-bold text-brand dark:text-blue-400">{s.value}</p>
                                    <p className="mt-1 text-slate-600 dark:text-slate-300">{s.label}</p>
                                </div>
                            ))
                        }
                    </div>
                )
            }
        </main>
    )
}

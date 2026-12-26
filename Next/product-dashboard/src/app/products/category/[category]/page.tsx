"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import axios from "axios"
import { Product, ProductListResponse } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
import ErrorAlert from "@/custom_components/ErrorAlert"
import SkeletonCard from "@/custom_components/SkeletonCard"
import { getErrorMessage } from "@/lib/getErrorMessage"

export default function CategoryPage() {

    const params = useParams<{ category: string }>()

    // "Home%20Appliances" -> "Home Appliances"
    const category = decodeURIComponent(params.category)

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadCategory() {
            try {
                const response = await axios.get<ProductListResponse>(
                    `http://localhost:4000/products/category/${encodeURIComponent(category)}`
                )
                setProducts(response.data.data)
            }
            catch (error) {
                setErrorMsg(getErrorMessage(error))
            }
            finally {
                setLoading(false)
            }
        }

        loadCategory()
    }, [category])

    return (
        <main className="mx-auto max-w-5xl px-4 py-8">
            <h1 className="mb-4 text-3xl font-bold">Category: {category}</h1>

            <Link className="font-semibold text-brand hover:underline dark:text-blue-400" href="/products">Back to products</Link>

            {
                (errorMsg) ? (<ErrorAlert message={errorMsg}></ErrorAlert>) : ("")
            }

            {
                (loading) ? (
                    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {
                            [1, 2, 3, 4, 5, 6].map((n) => (
                                <SkeletonCard key={n}></SkeletonCard>
                            ))
                        }
                    </div>
                ) : (products.length === 0 && !errorMsg) ? (
                    <p className="mt-6 text-slate-500 dark:text-slate-400">No products in this category</p>
                ) : (
                    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {
                            products.map((p) => (
                                <ProductCard key={p.id} product={p}></ProductCard>
                            ))
                        }
                    </div>
                )
            }
        </main>
    )
}

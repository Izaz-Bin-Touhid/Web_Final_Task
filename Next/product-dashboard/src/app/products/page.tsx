"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import { Product, ProductListResponse, ProductResponse } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
import Button from "@/custom_components/Button"
import ErrorAlert from "@/custom_components/ErrorAlert"
import SkeletonCard from "@/custom_components/SkeletonCard"
import { getErrorMessage } from "@/lib/getErrorMessage"

export default function ProductsPage() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")
    const [keyword, setKeyword] = useState<string>("")

    // eta barale useEffect abar chole, mane shob product abar load hoy
    const [reloadCount, setReloadCount] = useState<number>(0)

    // GET /products (backend notun product age pathay)
    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await axios.get<ProductListResponse>("http://localhost:4000/products")
                setProducts(response.data.data)
                setErrorMsg("")
            }
            catch (error) {
                setErrorMsg(getErrorMessage(error))
            }
            finally {
                setLoading(false)
            }
        }

        loadProducts()
    }, [reloadCount])

    // GET /products/search?keyword=...
    async function searchProducts() {
        // box khali hole shob product abar load
        if (keyword.trim() === "") {
            setReloadCount(reloadCount + 1)
            return
        }

        try {
            const response = await axios.get<ProductListResponse>("http://localhost:4000/products/search", {
                params: { keyword: keyword }
            })
            setProducts(response.data.data)
            setErrorMsg("")
        }
        catch (error) {
            setErrorMsg(getErrorMessage(error))
        }
    }

    // PATCH /products/:id/toggle
    async function toggleActive(id: number) {
        try {
            const response = await axios.patch<ProductResponse>(`http://localhost:4000/products/${id}/toggle`)
            const updatedProduct = response.data.data

            // reload chhara shudhu oi product ta bodlano
            setProducts(products.map((p) => (p.id === id) ? (updatedProduct) : (p)))
            setErrorMsg("")
        }
        catch (error) {
            setErrorMsg(getErrorMessage(error))
        }
    }

    // DELETE /products/:id
    async function deleteProduct(id: number) {
        if (!confirm("Are you sure you want to delete this product?")) {
            return
        }

        try {
            await axios.delete(`http://localhost:4000/products/${id}`)

            // reload chhara screen theke sorano
            setProducts(products.filter((p) => p.id !== id))
            setErrorMsg("")
        }
        catch (error) {
            setErrorMsg(getErrorMessage(error))
        }
    }

    // list theke category gulo, ekta kore (Set duplicate bad dey)
    const categories = [...new Set(products.map((p) => p.category))]

    return (
        <main className="mx-auto max-w-5xl px-4 py-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-3xl font-bold">Products</h1>
                    <p className="text-slate-500 dark:text-slate-400">All products in the inventory</p>
                </div>

                <Link className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark" href="/products/new">+ Add Product</Link>
            </div>

            <form className="my-6 flex flex-col gap-2 sm:flex-row sm:items-center" onSubmit={(e) => {
                e.preventDefault()
                searchProducts()
            }}>
                <label className="text-sm font-semibold" htmlFor="keyword">Search</label>
                <input
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand sm:max-w-xs dark:border-slate-600 dark:bg-slate-800"
                    type="text" id="keyword" placeholder="Product name" value={keyword} onChange={(e) => {
                        setKeyword(e.target.value)
                    }}></input>
                <Button type="submit">Search</Button>
            </form>

            <div className="mb-6 flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold">Categories:</span>
                {
                    categories.map((c) => (
                        <Link
                            className="rounded-full bg-brand-light px-3 py-1 text-sm font-semibold text-brand-dark hover:bg-brand hover:text-white dark:bg-slate-700 dark:text-blue-300 dark:hover:bg-brand dark:hover:text-white"
                            key={c} href={`/products/category/${encodeURIComponent(c)}`}
                        >{c}</Link>
                    ))
                }
            </div>

            {
                (errorMsg) ? (<ErrorAlert message={errorMsg}></ErrorAlert>) : ("")
            }

            {
                (loading) ? (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {
                            [1, 2, 3, 4, 5, 6].map((n) => (
                                <SkeletonCard key={n}></SkeletonCard>
                            ))
                        }
                    </div>
                ) : (products.length === 0 && !errorMsg) ? (
                    <p className="text-slate-500 dark:text-slate-400">No products yet</p>
                ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {
                            products.map((p) => (
                                <ProductCard key={p.id} product={p}>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        <Button variant="secondary" onClick={() => toggleActive(p.id)}>Toggle Active</Button>
                                        <Button variant="danger" onClick={() => deleteProduct(p.id)}>Delete</Button>
                                    </div>
                                </ProductCard>
                            ))
                        }
                    </div>
                )
            }
        </main>
    )
}

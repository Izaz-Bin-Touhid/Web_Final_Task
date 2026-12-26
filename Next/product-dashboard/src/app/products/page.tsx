"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import { Product, ProductListResponse, ProductResponse } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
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
        <main className="pageContainer">
            <h1 className="pageTitle">Products</h1>
            <p className="tagline">All products in the inventory</p>

            <Link className="link" href="/products/new">+ Add Product</Link>

            <form className="searchRow" onSubmit={(e) => {
                e.preventDefault()
                searchProducts()
            }}>
                <label htmlFor="keyword">Search:</label>
                <input type="text" id="keyword" placeholder="Product name" value={keyword} onChange={(e) => {
                    setKeyword(e.target.value)
                }}></input>
                <input className="button" type="submit" value="Search"></input>
            </form>

            <div className="categoryRow">
                <span>Categories:</span>
                {
                    categories.map((c) => (
                        <Link className="link" key={c} href={`/products/category/${encodeURIComponent(c)}`}>{c}</Link>
                    ))
                }
            </div>

            {
                (errorMsg) ? (<p className="errorText">{errorMsg}</p>) : ("")
            }

            {
                (loading) ? (
                    <p>Loading...</p>
                ) : (products.length === 0 && !errorMsg) ? (
                    <p>No products yet</p>
                ) : (
                    <div className="productGrid">
                        {
                            products.map((p) => (
                                <div key={p.id}>
                                    <ProductCard product={p}></ProductCard>

                                    <div className="cardActions">
                                        <button className="button" onClick={() => toggleActive(p.id)}>Toggle Active</button>
                                        <button className="button dangerButton" onClick={() => deleteProduct(p.id)}>Delete</button>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                )
            }
        </main>
    )
}

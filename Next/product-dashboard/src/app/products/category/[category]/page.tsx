"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import axios from "axios"
import { Product, ProductListResponse } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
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
        <main className="pageContainer">
            <h1 className="pageTitle">Category: {category}</h1>

            <Link className="link" href="/products">Back to products</Link>

            {
                (errorMsg) ? (<p className="errorText">{errorMsg}</p>) : ("")
            }

            {
                (loading) ? (
                    <p>Loading...</p>
                ) : (products.length === 0 && !errorMsg) ? (
                    <p>No products in this category</p>
                ) : (
                    <div className="productGrid">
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

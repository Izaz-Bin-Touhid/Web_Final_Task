"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { Product, ProductListResponse } from "@/types/product"
import { getErrorMessage } from "@/lib/getErrorMessage"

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

    return (
        <main className="pageContainer">
            <h1 className="pageTitle">Product Inventory Dashboard</h1>
            <p className="tagline">Keep track of your products and stock in one place</p>

            {
                (errorMsg) ? (<p className="errorText">{errorMsg}</p>) : ("")
            }

            {
                (loading) ? (
                    <p>Loading...</p>
                ) : (errorMsg) ? (
                    ""
                ) : (
                    <div className="statGrid">
                        <div className="statBox">
                            <p className="statNumber">{totalProducts}</p>
                            <p>Total Products</p>
                        </div>

                        <div className="statBox">
                            <p className="statNumber">{activeProducts}</p>
                            <p>Active Products</p>
                        </div>

                        <div className="statBox">
                            <p className="statNumber">{totalStock}</p>
                            <p>Total Stock</p>
                        </div>
                    </div>
                )
            }
        </main>
    )
}

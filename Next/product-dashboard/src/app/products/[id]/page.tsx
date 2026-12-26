"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import axios from "axios"
import { Product, ProductResponse } from "@/types/product"
import PriceStockForm from "@/custom_components/PriceStockForm"
import { getErrorMessage } from "@/lib/getErrorMessage"

export default function ProductDetails() {

    // URL theke id, string hishebe ("1")
    const params = useParams<{ id: string }>()
    const id = params.id

    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")

    // eta barale useEffect abar chole, mane product abar load hoy
    const [reloadCount, setReloadCount] = useState<number>(0)

    // GET /products/:id
    useEffect(() => {
        async function loadProduct() {
            try {
                const response = await axios.get<ProductResponse>(`http://localhost:4000/products/${id}`)
                setProduct(response.data.data)
                setErrorMsg("")
            }
            catch (error) {
                // 404 hole backend er message: "Product with id 999 not found"
                setErrorMsg(getErrorMessage(error))
            }
            finally {
                setLoading(false)
            }
        }

        loadProduct()
    }, [id, reloadCount])

    // PATCH /products/:id/toggle
    async function toggleActive() {
        try {
            const response = await axios.patch<ProductResponse>(`http://localhost:4000/products/${id}/toggle`)
            setProduct(response.data.data)
            setErrorMsg("")
        }
        catch (error) {
            setErrorMsg(getErrorMessage(error))
        }
    }

    if (loading) {
        return (
            <main className="pageContainer">
                <p>Loading...</p>
            </main>
        )
    }

    if (!product) {
        return (
            <main className="pageContainer">
                <h1 className="pageTitle">Product not found</h1>
                <p className="errorText">{errorMsg}</p>
                <Link className="link" href="/products">Back to products</Link>
            </main>
        )
    }

    return (
        <main className="pageContainer">
            <h1 className="pageTitle">{product.name}</h1>

            {
                (errorMsg) ? (<p className="errorText">{errorMsg}</p>) : ("")
            }

            <div className="detailBox">
                <p>Id: {product.id}</p>
                <p>Name: {product.name}</p>
                <p>Description: {(product.description) ? (product.description) : ("No description")}</p>
                <p>Price: Tk {product.price}</p>
                <p>Stock: {product.stock}</p>
                <p>Category: {product.category}</p>
                <p>Status: {(product.isActive) ? ("Active") : ("Inactive")}</p>
                <p>Created At: {product.createdAt}</p>
                <p>Updated At: {product.updatedAt}</p>
            </div>

            <div className="cardActions">
                <button className="button" onClick={toggleActive}>Toggle Active</button>
                <Link className="button" href={`/products/${product.id}/edit`}>Edit</Link>
            </div>

            <PriceStockForm
                productId={product.id}
                price={product.price}
                stock={product.stock}
                onUpdated={() => setReloadCount(reloadCount + 1)}
            ></PriceStockForm>

            <p className="backLink">
                <Link className="link" href="/products">Back to products</Link>
            </p>
        </main>
    )
}

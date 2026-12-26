"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import axios from "axios"
import { Product, ProductResponse } from "@/types/product"
import PriceStockForm from "@/custom_components/PriceStockForm"
import Button from "@/custom_components/Button"
import ErrorAlert from "@/custom_components/ErrorAlert"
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
            <main className="mx-auto max-w-5xl px-4 py-8">
                <div className="h-64 max-w-lg animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700"></div>
            </main>
        )
    }

    if (!product) {
        return (
            <main className="mx-auto max-w-5xl px-4 py-8">
                <h1 className="mb-4 text-3xl font-bold">Product not found</h1>
                <ErrorAlert message={errorMsg}></ErrorAlert>
                <Link className="font-semibold text-brand hover:underline dark:text-blue-400" href="/products">Back to products</Link>
            </main>
        )
    }

    return (
        <main className="mx-auto max-w-5xl px-4 py-8">
            <h1 className="mb-4 text-3xl font-bold">{product.name}</h1>

            {
                (errorMsg) ? (<ErrorAlert message={errorMsg}></ErrorAlert>) : ("")
            }

            <div className="max-w-lg space-y-1 rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                <p>Id: {product.id}</p>
                <p>Name: {product.name}</p>
                <p>Description: {(product.description) ? (product.description) : ("No description")}</p>
                <p>Price: Tk {product.price}</p>
                <p>Stock: {product.stock}</p>
                <p>Category: {product.category}</p>
                <p>
                    Status:{" "}
                    <span className={(product.isActive)
                        ? ("rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900 dark:text-green-200")
                        : ("rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-700 dark:text-slate-300")}>
                        {(product.isActive) ? ("Active") : ("Inactive")}
                    </span>
                </p>
                <p>Created At: {product.createdAt}</p>
                <p>Updated At: {product.updatedAt}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="secondary" onClick={toggleActive}>Toggle Active</Button>
                <Link className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark" href={`/products/${product.id}/edit`}>Edit</Link>
            </div>

            <PriceStockForm
                productId={product.id}
                price={product.price}
                stock={product.stock}
                onUpdated={() => setReloadCount(reloadCount + 1)}
            ></PriceStockForm>

            <p className="mt-6">
                <Link className="font-semibold text-brand hover:underline dark:text-blue-400" href="/products">Back to products</Link>
            </p>
        </main>
    )
}

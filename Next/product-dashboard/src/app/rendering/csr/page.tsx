"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { Product, ProductListResponse } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
import RenderInfo from "@/custom_components/RenderInfo"
import Button from "@/custom_components/Button"
import ErrorAlert from "@/custom_components/ErrorAlert"
import { getErrorMessage } from "@/lib/getErrorMessage"

export default function CSR() {

    const [products, setProducts] = useState<Product[]>([])
    const [loadedAt, setLoadedAt] = useState<string>("")
    const [errorMsg, setErrorMsg] = useState<string>("")

    // button chaple bare, tai useEffect abar chole
    const [reloadCount, setReloadCount] = useState<number>(0)

    // page browser e asar POR data ana hoy
    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get<ProductListResponse>("http://localhost:4000/products")
                setProducts(response.data.data)
                setErrorMsg("")
            }
            catch (error) {
                setErrorMsg(getErrorMessage(error))
            }
            finally {
                // browser kokhon data pelo
                setLoadedAt(new Date().toLocaleString())
            }
        }

        loadData()
    }, [reloadCount])

    return (
        <main className="mx-auto max-w-5xl px-4 py-8">
            <h1 className="text-3xl font-bold">CSR Products</h1>

            <RenderInfo
                label="CSR - Client Side Rendering"
                time={(loadedAt) ? (loadedAt) : ("Loading...")}
                note="Browser data pawar time. View Source e product nai, Network tab e localhost:4000/products request dekha jay."
            ></RenderInfo>

            <Button onClick={() => setReloadCount(reloadCount + 1)}>Load again</Button>

            {
                (errorMsg) ? (<ErrorAlert message={errorMsg}></ErrorAlert>) : ("")
            }

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {
                    products.map((p) => (
                        <ProductCard key={p.id} product={p}></ProductCard>
                    ))
                }
            </div>
        </main>
    )
}

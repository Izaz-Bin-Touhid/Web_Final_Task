import axios from "axios"
import { Product, ProductListResponse } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
import RenderInfo from "@/custom_components/RenderInfo"
import ErrorAlert from "@/custom_components/ErrorAlert"
import { getErrorMessage } from "@/lib/getErrorMessage"

// sample er moto: ei page protita request e server e chole
export const instant = false

export default async function SSR() {

    let products: Product[] = []
    let errorMsg = ""

    try {
        const response = await axios.get<ProductListResponse>("http://localhost:4000/products")
        products = response.data.data
    }
    catch (error) {
        errorMsg = getErrorMessage(error)
    }

    // data anar POR time, tai protita request e notun time
    const renderedAt = new Date().toLocaleString()

    return (
        <main className="mx-auto max-w-5xl px-4 py-8">
            <h1 className="text-3xl font-bold">SSR Products</h1>

            <RenderInfo
                label="SSR - Server Side Rendering"
                time={renderedAt}
                note="Server e HTML banano time. Refresh korle time bodlay. View Source e product ache."
            ></RenderInfo>

            {
                (errorMsg) ? (<ErrorAlert message={errorMsg}></ErrorAlert>) : ("")
            }

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {
                    products.map((p) => (
                        <ProductCard key={p.id} product={p}></ProductCard>
                    ))
                }
            </div>
        </main>
    )
}

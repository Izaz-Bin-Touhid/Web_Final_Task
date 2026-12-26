import axios from "axios"
import { cacheLife } from "next/cache"
import { Product, ProductListResponse } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
import RenderInfo from "@/custom_components/RenderInfo"

export default async function SSG() {

    // sample er moto: result cache hoy, build er shomoy ekbar chole
    'use cache'
    cacheLife('max')

    const response = await axios.get<ProductListResponse>("http://localhost:4000/products")
    const products: Product[] = response.data.data

    // cache er vitore, tai eta build er time
    const builtAt = new Date().toLocaleString()

    return (
        <main className="mx-auto max-w-5xl px-4 py-8">
            <h1 className="text-3xl font-bold">SSG Products</h1>

            <RenderInfo
                label="SSG - Static Site Generation"
                time={builtAt}
                note="Build er time. Refresh korleo time bodlay na. Notun product dekhte abar build korte hobe."
            ></RenderInfo>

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

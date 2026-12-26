import { products } from "@/data/products"
import ProductCard from "@/custom_components/ProductCard"

export default function ProductsPage() {
    return (
        <main className="pageContainer">
            <h1 className="pageTitle">Products</h1>
            <p className="tagline">All products in the inventory</p>

            <div className="productGrid">
                {
                    products.map((p) => (
                        <ProductCard key={p.id} product={p}></ProductCard>
                    ))
                }
            </div>
        </main>
    )
}

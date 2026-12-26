import { products } from "@/data/products"

export default function Home() {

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
        </main>
    )
}

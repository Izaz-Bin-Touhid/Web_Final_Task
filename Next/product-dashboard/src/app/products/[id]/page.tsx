import Link from "next/link"
import { notFound } from "next/navigation"
import { products } from "@/data/products"

export default async function ProductDetails({ params }: {
    params: Promise<{
        id: string,
    }>
}) {
    const { id } = await params

    // URL theke id ashe string hishebe ("1"), tai Number() diye number banano
    const product = products.find((p) => p.id === Number(id))

    if (!product) {
        notFound()
    }

    return (
        <main className="pageContainer">
            <h1 className="pageTitle">{product.name}</h1>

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

            <Link className="link" href="/products">Back to products</Link>
        </main>
    )
}

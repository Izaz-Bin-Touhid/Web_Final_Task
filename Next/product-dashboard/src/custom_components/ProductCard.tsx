import Link from "next/link"
import { Product } from "@/types/product"

type ProductCardProps = {
    product: Product,
    children?: React.ReactNode
}

export default function ProductCard({ product, children }: ProductCardProps) {
    return (
        <div className={`flex flex-col rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800 ${(product.isActive) ? ("") : ("opacity-60")}`}>
            <h2 className="text-lg font-bold">{product.name}</h2>
            <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">Category: {product.category}</p>

            <p>Price: Tk {product.price}</p>
            <p>Stock: {product.stock}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
                Description: {(product.description) ? (product.description) : ("No description")}
            </p>

            <div className="my-3 flex flex-wrap gap-2">
                <span className={(product.isActive)
                    ? ("rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900 dark:text-green-200")
                    : ("rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-700 dark:text-slate-300")}>
                    {(product.isActive) ? ("Active") : ("Inactive")}
                </span>

                {
                    (product.stock < 10) ? (
                        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700 dark:bg-red-900 dark:text-red-200">Low stock</span>
                    ) : ("")
                }
            </div>

            <Link className="mt-auto font-semibold text-brand hover:underline dark:text-blue-400" href={`/products/${product.id}`}>
                View details
            </Link>

            {children}
        </div>
    )
}

"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import axios from "axios"
import { ProductBody, ProductFormData } from "@/types/product"
import ProductForm from "@/custom_components/ProductForm"
import { getErrorMessage } from "@/lib/getErrorMessage"

const emptyForm: ProductFormData = {
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    isActive: true
}

export default function NewProductPage() {

    const router = useRouter()
    const [errorMsg, setErrorMsg] = useState<string>("")

    // POST /products
    async function createProduct(values: ProductFormData) {

        // input theke text ashe, tai price number banano
        const body: ProductBody = {
            name: values.name,
            price: Number(values.price),
            category: values.category,
            isActive: values.isActive
        }

        // khali optional field pathano hobe na
        if (values.description.trim() !== "") {
            body.description = values.description
        }
        if (values.stock.trim() !== "") {
            body.stock = Number(values.stock)
        }

        try {
            await axios.post("http://localhost:4000/products", body)
            router.push("/products")
        }
        catch (error) {
            // 400 hole DTO er validation message
            setErrorMsg(getErrorMessage(error))
        }
    }

    return (
        <main className="pageContainer">
            <h1 className="pageTitle">Add Product</h1>

            <ProductForm
                initialValues={emptyForm}
                submitText="Add Product"
                onSubmit={createProduct}
            ></ProductForm>

            {
                (errorMsg) ? (<p className="errorText">{errorMsg}</p>) : ("")
            }

            <p className="backLink">
                <Link className="link" href="/products">Back to products</Link>
            </p>
        </main>
    )
}

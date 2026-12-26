"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import axios from "axios"
import { ProductBody, ProductFormData, ProductResponse } from "@/types/product"
import ProductForm from "@/custom_components/ProductForm"
import { getErrorMessage } from "@/lib/getErrorMessage"

export default function EditProductPage() {

    const params = useParams<{ id: string }>()
    const id = params.id
    const router = useRouter()

    const [formValues, setFormValues] = useState<ProductFormData | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")

    // GET /products/:id, tarpor form er value banano
    useEffect(() => {
        async function loadProduct() {
            try {
                const response = await axios.get<ProductResponse>(`http://localhost:4000/products/${id}`)
                const p = response.data.data

                setFormValues({
                    name: p.name,
                    description: (p.description) ? (p.description) : (""),
                    price: String(p.price),
                    stock: String(p.stock),
                    category: p.category,
                    isActive: p.isActive
                })
            }
            catch (error) {
                setErrorMsg(getErrorMessage(error))
            }
            finally {
                setLoading(false)
            }
        }

        loadProduct()
    }, [id])

    // PUT /products/:id (shob editable field, id/createdAt/updatedAt chhara)
    async function updateProduct(values: ProductFormData) {
        const body: ProductBody = {
            name: values.name,
            description: (values.description.trim() !== "") ? (values.description) : (null),
            price: Number(values.price),
            stock: Number(values.stock),
            category: values.category,
            isActive: values.isActive
        }

        try {
            await axios.put(`http://localhost:4000/products/${id}`, body)
            router.push(`/products/${id}`)
        }
        catch (error) {
            setErrorMsg(getErrorMessage(error))
        }
    }

    return (
        <main className="pageContainer">
            <h1 className="pageTitle">Edit Product</h1>

            {
                (loading) ? (
                    <p>Loading...</p>
                ) : (formValues) ? (
                    <ProductForm
                        initialValues={formValues}
                        submitText="Save Changes"
                        onSubmit={updateProduct}
                    ></ProductForm>
                ) : ("")
            }

            {
                (errorMsg) ? (<p className="errorText">{errorMsg}</p>) : ("")
            }

            <p className="backLink">
                <Link className="link" href={`/products/${id}`}>Back to details</Link>
            </p>
        </main>
    )
}

"use client"

import { useState } from "react"
import { ProductFormData } from "@/types/product"
import { inputClass } from "@/lib/inputClass"
import Button from "./Button"
import ErrorAlert from "./ErrorAlert"

type ProductFormProps = {
    initialValues: ProductFormData,
    submitText: string,
    errorMsg: string,
    onSubmit: (values: ProductFormData) => Promise<void>
}

export default function ProductForm({ initialValues, submitText, errorMsg, onSubmit }: ProductFormProps) {

    const [formData, setFormData] = useState<ProductFormData>(initialValues)

    // submit cholar shomoy button disabled thakbe
    const [submitting, setSubmitting] = useState<boolean>(false)

    const labelClass = "mb-1 block text-sm font-semibold"

    return (
        <form className="flex max-w-lg flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800" onSubmit={async (e) => {
            e.preventDefault()
            setSubmitting(true)
            await onSubmit(formData)
            setSubmitting(false)
        }}>

            <div>
                <label className={labelClass} htmlFor="name">Name</label>
                <input className={inputClass(errorMsg, "name")} type="text" id="name" value={formData.name} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            name: e.target.value
                        }
                    )
                }}></input>
            </div>

            <div>
                <label className={labelClass} htmlFor="description">Description (optional)</label>
                <input className={inputClass(errorMsg, "description")} type="text" id="description" value={formData.description} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            description: e.target.value
                        }
                    )
                }}></input>
            </div>

            <div>
                <label className={labelClass} htmlFor="price">Price</label>
                <input className={inputClass(errorMsg, "price")} type="number" step="0.01" id="price" value={formData.price} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            price: e.target.value
                        }
                    )
                }}></input>
            </div>

            <div>
                <label className={labelClass} htmlFor="stock">Stock (optional)</label>
                <input className={inputClass(errorMsg, "stock")} type="number" id="stock" value={formData.stock} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            stock: e.target.value
                        }
                    )
                }}></input>
            </div>

            <div>
                <label className={labelClass} htmlFor="category">Category</label>
                <input className={inputClass(errorMsg, "category")} type="text" id="category" value={formData.category} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            category: e.target.value
                        }
                    )
                }}></input>
            </div>

            <label className="flex items-center gap-2 text-sm font-semibold" htmlFor="isActive">
                <input className="h-4 w-4 accent-brand" type="checkbox" id="isActive" checked={formData.isActive} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            isActive: e.target.checked
                        }
                    )
                }}></input>
                Active
            </label>

            {
                (errorMsg) ? (<ErrorAlert message={errorMsg}></ErrorAlert>) : ("")
            }

            <Button type="submit" disabled={submitting}>
                {(submitting) ? ("Saving...") : (submitText)}
            </Button>
        </form>
    )
}

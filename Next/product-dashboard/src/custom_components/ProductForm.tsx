"use client"

import { useState } from "react"
import { ProductFormData } from "@/types/product"
import styles from "./ProductForm.module.css"

type ProductFormProps = {
    initialValues: ProductFormData,
    submitText: string,
    onSubmit: (values: ProductFormData) => void
}

export default function ProductForm({ initialValues, submitText, onSubmit }: ProductFormProps) {

    const [formData, setFormData] = useState<ProductFormData>(initialValues)

    return (
        <form className={styles.form} onSubmit={(e) => {
            e.preventDefault()
            onSubmit(formData)
        }}>

            <label htmlFor="name">Name:</label>
            <input type="text" id="name" value={formData.name} onChange={(e) => {
                setFormData(
                    {
                        ...formData,
                        name: e.target.value
                    }
                )
            }}></input>

            <label htmlFor="description">Description (optional):</label>
            <input type="text" id="description" value={formData.description} onChange={(e) => {
                setFormData(
                    {
                        ...formData,
                        description: e.target.value
                    }
                )
            }}></input>

            <label htmlFor="price">Price:</label>
            <input type="number" step="0.01" id="price" value={formData.price} onChange={(e) => {
                setFormData(
                    {
                        ...formData,
                        price: e.target.value
                    }
                )
            }}></input>

            <label htmlFor="stock">Stock (optional):</label>
            <input type="number" id="stock" value={formData.stock} onChange={(e) => {
                setFormData(
                    {
                        ...formData,
                        stock: e.target.value
                    }
                )
            }}></input>

            <label htmlFor="category">Category:</label>
            <input type="text" id="category" value={formData.category} onChange={(e) => {
                setFormData(
                    {
                        ...formData,
                        category: e.target.value
                    }
                )
            }}></input>

            <label className={styles.checkboxRow}>
                <input type="checkbox" checked={formData.isActive} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            isActive: e.target.checked
                        }
                    )
                }}></input>
                Active
            </label>

            <input className={styles.submitBtn} type="submit" value={submitText}></input>
        </form>
    )
}

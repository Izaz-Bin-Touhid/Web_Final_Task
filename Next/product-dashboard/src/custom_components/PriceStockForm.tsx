"use client"

import { useState } from "react"
import axios from "axios"
import { getErrorMessage } from "@/lib/getErrorMessage"
import { inputClass } from "@/lib/inputClass"
import Button from "./Button"
import ErrorAlert from "./ErrorAlert"

type PriceStockFormProps = {
    productId: number,
    price: number | string,
    stock: number,
    onUpdated: () => void
}

export default function PriceStockForm({ productId, price, stock, onUpdated }: PriceStockFormProps) {

    const [newPrice, setNewPrice] = useState<string>(String(price))
    const [newStock, setNewStock] = useState<string>(String(stock))
    const [errorMsg, setErrorMsg] = useState<string>("")
    const [submitting, setSubmitting] = useState<boolean>(false)

    async function updatePriceStock() {
        setSubmitting(true)
        try {
            // shudhu price ar stock pathano hocche
            await axios.patch(`http://localhost:4000/products/${productId}`, {
                price: Number(newPrice),
                stock: Number(newStock)
            })
            setErrorMsg("")
            onUpdated()
        }
        catch (error) {
            setErrorMsg(getErrorMessage(error))
        }
        finally {
            setSubmitting(false)
        }
    }

    return (
        <form className="mt-6 flex max-w-lg flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800" onSubmit={(e) => {
            e.preventDefault()
            updatePriceStock()
        }}>
            <h2 className="text-xl font-bold">Update Price and Stock</h2>

            <div>
                <label className="mb-1 block text-sm font-semibold" htmlFor="newPrice">Price</label>
                <input className={inputClass(errorMsg, "price")} type="number" step="0.01" id="newPrice" value={newPrice} onChange={(e) => {
                    setNewPrice(e.target.value)
                }}></input>
            </div>

            <div>
                <label className="mb-1 block text-sm font-semibold" htmlFor="newStock">Stock</label>
                <input className={inputClass(errorMsg, "stock")} type="number" id="newStock" value={newStock} onChange={(e) => {
                    setNewStock(e.target.value)
                }}></input>
            </div>

            {
                (errorMsg) ? (<ErrorAlert message={errorMsg}></ErrorAlert>) : ("")
            }

            <Button type="submit" disabled={submitting}>
                {(submitting) ? ("Updating...") : ("Update")}
            </Button>
        </form>
    )
}

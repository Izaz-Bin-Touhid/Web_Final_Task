"use client"

import { useState } from "react"
import axios from "axios"
import { getErrorMessage } from "@/lib/getErrorMessage"
import styles from "./ProductForm.module.css"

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

    async function updatePriceStock() {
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
    }

    return (
        <form className={styles.form} onSubmit={(e) => {
            e.preventDefault()
            updatePriceStock()
        }}>
            <h2>Update Price and Stock</h2>

            <label htmlFor="newPrice">Price:</label>
            <input type="number" step="0.01" id="newPrice" value={newPrice} onChange={(e) => {
                setNewPrice(e.target.value)
            }}></input>

            <label htmlFor="newStock">Stock:</label>
            <input type="number" id="newStock" value={newStock} onChange={(e) => {
                setNewStock(e.target.value)
            }}></input>

            <input className={styles.submitBtn} type="submit" value="Update"></input>

            {
                (errorMsg) ? (<p className="errorText">{errorMsg}</p>) : ("")
            }
        </form>
    )
}

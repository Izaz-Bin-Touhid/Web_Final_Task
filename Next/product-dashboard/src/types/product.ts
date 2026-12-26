export type Product = {
    id: number,
    name: string,
    description: string | null,
    price: number | string, // decimal, tai backend text hishebe pathay ("999.99")
    stock: number,
    category: string,
    isActive: boolean,
    createdAt: string,
    updatedAt: string
}

// backend er response: { message, count, data }
export type ProductListResponse = {
    message: string,
    count: number,
    data: Product[]
}

export type ProductResponse = {
    message: string,
    data: Product
}

// form er value (input theke shob text hishebe ashe)
export type ProductFormData = {
    name: string,
    description: string,
    price: string,
    stock: string,
    category: string,
    isActive: boolean
}

// POST / PUT e backend e ja pathano hoy
export type ProductBody = {
    name: string,
    description?: string | null,
    price: number,
    stock?: number,
    category: string,
    isActive: boolean
}

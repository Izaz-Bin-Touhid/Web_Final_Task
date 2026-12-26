import { Product } from "@/types/product"

export const products: Product[] = [
    {
        id: 1,
        name: "iPhone 15",
        description: "Apple smartphone with 128GB storage",
        price: 999.99,
        stock: 25,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-01T10:00:00.000Z",
        updatedAt: "2026-12-01T10:00:00.000Z"
    },
    {
        id: 2,
        name: "Samsung Galaxy S24",
        description: "Android smartphone with AMOLED display",
        price: 849.5,
        stock: 8,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-02T10:00:00.000Z",
        updatedAt: "2026-12-02T10:00:00.000Z"
    },
    {
        id: 3,
        name: "Clean Code",
        description: "A book about writing readable code",
        price: 35,
        stock: 40,
        category: "Books",
        isActive: true,
        createdAt: "2026-12-03T10:00:00.000Z",
        updatedAt: "2026-12-03T10:00:00.000Z"
    },
    {
        id: 4,
        name: "Learning TypeScript",
        description: null,
        price: 42.75,
        stock: 15,
        category: "Books",
        isActive: true,
        createdAt: "2026-12-04T10:00:00.000Z",
        updatedAt: "2026-12-04T10:00:00.000Z"
    },
    {
        id: 5,
        name: "Cotton T-Shirt",
        description: "Plain white t-shirt, size M",
        price: 12.99,
        stock: 100,
        category: "Clothing",
        isActive: true,
        createdAt: "2026-12-05T10:00:00.000Z",
        updatedAt: "2026-12-05T10:00:00.000Z"
    },
    {
        id: 6,
        name: "Winter Jacket",
        description: "Warm jacket for cold weather",
        price: 79.9,
        stock: 0,
        category: "Clothing",
        isActive: false,
        createdAt: "2026-12-06T10:00:00.000Z",
        updatedAt: "2026-12-06T10:00:00.000Z"
    }
]

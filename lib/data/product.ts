import { ProductRequest } from "../produce";

const baseAPI = process.env.NEXT_PUBLIC_API

export async function fetchAllProducts() {
    const data = await fetch(`${baseAPI}/api/v1/products`, {
        method: "GET",
        headers:
        {
            "Content-Type": "application/json"
        }
    })
    const response = await data.json()
    return response;
}


//insert product to api
// Insert product to API
export async function insertProduct(product: ProductRequest) {
    try {
        const response = await fetch(`${baseAPI}/api/v1/products`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(product),
        });

        if (!response.ok) {
            // Throw an error if status is not 2xx
            const errorText = await response.text();
            throw new Error(`Failed to insert product: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error inserting product:", error);
        throw error; // rethrow so caller can handle it
    }
}

//insert image to server
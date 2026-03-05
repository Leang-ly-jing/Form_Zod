import ProductForm from "@/components/form/product-form"
import { getCategories } from "@/lib/data/category";
import Link from "next/link"
export default async function Page() {
    const categories = await getCategories();
    return (
        <>
            <main>
                <h1>Dashboard</h1>
                <Link href={"/photos/1"}>View Photos</Link>
                <ProductForm categories={categories} />
            </main>
        </>
    )
}

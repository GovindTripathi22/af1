import { productService } from "@/services/productService";
import ProductClient from "./ProductClient";
import { notFound } from "next/navigation";

export default async function ProductPage({
    params,
    searchParams,
}: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ type?: string }>;
}) {
    const { id } = await params;
    const { type } = await searchParams;
    const product = await productService.getProductById(id);

    if (!product) {
        notFound();
    }

    const mappedProduct = {
        ...product,
        title: product.name,
        image: product.images?.[0] || '',
        defaultKids: type === 'kids',
    };

    return <ProductClient product={mappedProduct} />;
}

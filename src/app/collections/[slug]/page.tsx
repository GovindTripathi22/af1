"use client";

import { use } from "react";
import { motion, LayoutGroup } from "framer-motion";
import { COLLECTIONS } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { ProductModal } from "@/components/ProductModal";

import { ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const COLLECTION_MAP: Record<string, keyof typeof COLLECTIONS> = {
    club: "Club",
    limerick: "Limerick",
    tipperary: "Tipperary",
    irish: "Irish",
};

const CREST_MAP: Record<string, string | undefined> = {
    limerick: "/assets/limerick_crest_final.png",
    tipperary: "/assets/tipperary_crest_final.png",
};

interface SelectedProduct {
    id: number;
    title: string;
    price: string;
    image?: string;
    category: string;
}

export default function CollectionPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = use(params);
    const [selectedProduct, setSelectedProduct] = useState<SelectedProduct | null>(null);

    const collectionKey = COLLECTION_MAP[slug];
    const collection = collectionKey ? COLLECTIONS[collectionKey] : null;
    const crest = CREST_MAP[slug];

    // Theme #1: Kinetic Poster Settings for Limerick
    const isLimerick = slug === "limerick";

    if (!collection) {
        return (
            <main className="min-h-screen bg-background flex flex-col items-center justify-center">
                <h1 className="text-4xl font-display font-black text-white uppercase mb-4">
                    Collection Not Found
                </h1>
                <Link
                    href="/#shop"
                    className="text-primary font-bold uppercase tracking-widest text-sm hover:text-white transition-colors"
                >
                    ← Back to Shop
                </Link>
            </main>
        );
    }

    return (
        <LayoutGroup>
            <main className="min-h-screen bg-background selection:bg-primary selection:text-black overflow-hidden">
                {/* Parallax Background Text (Theme #1) */}
                {isLimerick && (
                    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
                        <motion.div
                            initial={{ opacity: 0, x: -100 }}
                            animate={{ opacity: 0.03, x: 0 }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            style={{
                                position: 'absolute',
                                top: '15%',
                                left: '-5%',
                                transition: 'transform 0.1s linear'
                            }}
                            className="text-[25vw] font-display font-black text-white leading-none whitespace-nowrap hidden lg:block"
                        >
                            TREATY CITY
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 0.05, x: 0 }}
                            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                            style={{
                                position: 'absolute',
                                top: '55%',
                                right: '-5%',
                                transition: 'transform 0.1s linear'
                            }}
                            className="text-[20vw] font-display font-black text-primary leading-none whitespace-nowrap hidden lg:block"
                        >
                            LIMERICK
                        </motion.div>
                    </div>
                )}

                {/* Hero */}
                <section className="relative pt-36 pb-16 px-4 md:px-8">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/8 blur-[150px] rounded-full pointer-events-none" />

                    <div className="relative max-w-[1600px] mx-auto">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Link
                                href="/#shop"
                                className="inline-flex items-center gap-2 text-muted hover:text-primary text-xs font-bold uppercase tracking-widest mb-12 transition-colors group"
                            >
                                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                                Back to Shop
                            </Link>
                        </motion.div>

                        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                className="flex items-center gap-6 md:gap-10"
                            >
                                {crest && (
                                    <motion.div
                                        initial={{ opacity: 0, rotate: -15, scale: 0.8 }}
                                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                        transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                                        className="relative"
                                    >
                                        <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
                                        <img
                                            src={crest}
                                            alt=""
                                            className="relative w-24 h-24 md:w-32 md:h-32 object-contain filter drop-shadow-[0_0_15px_rgba(var(--primary-rgb),0.3)]"
                                        />
                                    </motion.div>
                                )}
                                <div className="max-w-2xl">
                                    <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-display font-black text-white uppercase leading-[0.8] tracking-tighter">
                                        {collection.title}
                                    </h1>
                                    <p className="text-muted text-xl md:text-2xl mt-8 font-medium border-l-2 border-primary/30 pl-6 lowercase italic">
                                        {collection.subtitle}
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 }}
                                className="flex items-center gap-4 h-fit"
                            >
                                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/90 bg-white/5 backdrop-blur-md px-6 py-4 rounded-full border border-white/10 flex items-center gap-4">
                                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                    {collection.products.length} Exclusive Pieces
                                </span>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Product Grid (Theme #1: Bento/Editorial Flow) */}
                <section className="px-4 md:px-8 pb-32 relative">
                    <div className="max-w-[1600px] mx-auto">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className={isLimerick
                                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
                                : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                            }
                        >
                            {collection.products.map((product, i) => {
                                // Bento item spanning logic
                                const isFeatured = isLimerick && (i === 0 || i === 5);
                                const spanClass = isLimerick
                                    ? (isFeatured ? "lg:col-span-6 lg:row-span-2" : "lg:col-span-3")
                                    : "";

                                return (
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, y: 40 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.1 * (i % 4), duration: 0.6 }}
                                        className={`cursor-pointer group flex flex-col ${spanClass}`}
                                    >
                                        <div className="flex-grow flex flex-col">
                                            <ProductCard
                                                id={product.id}
                                                title={product.title}
                                                category={product.category}
                                                price={product.price}
                                                image={product.image}
                                                status={product.status}
                                                // @ts-ignore - handled inside card
                                                isFeatured={isFeatured}
                                                onQuickAdd={() => setSelectedProduct(product)}
                                            />
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </div>
                </section>
            </main>

            <ProductModal
                product={selectedProduct}
                isOpen={!!selectedProduct}
                onClose={() => setSelectedProduct(null)}
            />
        </LayoutGroup>
    );
}

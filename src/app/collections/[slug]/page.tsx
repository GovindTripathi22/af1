"use client";

import { use } from "react";
import { motion, LayoutGroup } from "framer-motion";
import { COLLECTIONS } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { ProductModal } from "@/components/ProductModal";

import { ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useScroll, useTransform } from "framer-motion";

const COLLECTION_MAP: Record<string, keyof typeof COLLECTIONS> = {
    club: "Club",
    limerick: "Limerick",
    tipperary: "Tipperary",
    irish: "Irish",
};

const TAGLINE_MAP: Record<string, string> = {
    club: "CLUB GEAR",
    limerick: "TREATY CITY",
    tipperary: "PREMIER COUNTY",
    irish: "GAEILGE",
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
    const tagline = TAGLINE_MAP[slug] || "AF GEAR";

    const { scrollY } = useScroll();
    const fillHeight = useTransform(scrollY, [0, 300], ["0%", "100%"]);
    const parallaxY = useTransform(scrollY, [0, 1000], ["0%", "30%"]);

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
            <main className="min-h-screen bg-background selection:bg-primary selection:text-black relative">

                {/* Parallax Background Text */}
                <motion.div
                    style={{ y: parallaxY }}
                    className="fixed top-[15%] w-full overflow-hidden whitespace-nowrap opacity-[0.02] select-none pointer-events-none z-0 flex justify-center"
                >
                    <h2 className="text-[25vw] font-display font-black text-white leading-none tracking-tighter">
                        {tagline}
                    </h2>
                </motion.div>

                {/* Kinetic Hero */}
                <section className="relative pt-32 pb-20 px-4 md:px-8 min-h-[60vh] flex flex-col justify-center items-center z-10">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

                    <Link
                        href="/#shop"
                        className="absolute top-24 left-4 md:left-8 inline-flex items-center gap-2 text-muted hover:text-white text-xs font-bold uppercase tracking-widest mb-8 transition-colors z-20 backdrop-blur-md bg-white/5 px-4 py-2 rounded-full border border-white/10"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Shop
                    </Link>

                    {/* Kinetic Text Area */}
                    <div className="relative w-full max-w-[1600px] mx-auto flex flex-col items-center">
                        {crest ? (
                            <motion.img
                                src={crest}
                                alt=""
                                className="w-20 h-20 md:w-32 md:h-32 object-contain mb-8 filter drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                                initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
                                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                            />
                        ) : (
                            <div className="h-20" />
                        )}

                        <div className="relative inline-block text-center select-none group">
                            {/* Outline Text (Base) */}
                            <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-display font-black uppercase leading-[0.85] text-transparent transition-all duration-500" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.15)" }}>
                                {collection.title}
                            </h1>

                            {/* Filled Text (Liquid Reveal based on scroll) */}
                            <motion.div
                                className="absolute bottom-0 left-0 w-full overflow-hidden flex justify-center"
                                style={{ height: fillHeight }}
                            >
                                <h1 className="absolute bottom-0 text-6xl md:text-8xl lg:text-[10rem] font-display font-black uppercase leading-[0.85] text-primary whitespace-nowrap drop-shadow-[0_0_40px_rgba(74,222,128,0.3)]">
                                    {collection.title}
                                </h1>
                            </motion.div>
                        </div>

                        <p className="text-muted text-xl md:text-2xl mt-8 max-w-2xl text-center font-medium leading-relaxed">
                            {collection.subtitle}
                        </p>
                    </div>
                </section>

                {/* Product Grid - Bento Layout */}
                <section className="relative px-4 md:px-8 pb-32 z-10 mt-12">
                    <div className="max-w-[1600px] mx-auto bg-black/40 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] p-6 md:p-12 shadow-2xl">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-white/10 pb-8">
                            <h3 className="text-3xl font-display font-black text-white uppercase tracking-wider">The Collection</h3>
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary bg-primary/10 px-5 py-2.5 rounded-full border border-primary/20 whitespace-nowrap w-fit">
                                <ShoppingBag className="w-4 h-4 inline mr-2 -translate-y-0.5" />
                                {collection.products.length} Exclusive Items
                            </span>
                        </div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 auto-rows-auto"
                        >
                            {collection.products.map((product, i) => {
                                // Make the first product span 2 columns and 2 rows for the Bento effect
                                const isHero = i === 0;
                                return (
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, y: 40 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.1 }}
                                        transition={{ delay: 0.05 * i, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                                        className={isHero ? "col-span-2 row-span-2" : "col-span-1 lg:col-span-1"}
                                    >
                                        <ProductCard
                                            id={product.id}
                                            title={product.title}
                                            category={product.category}
                                            price={product.price}
                                            image={product.image}
                                            status={product.status}
                                            isHero={isHero}
                                            onQuickAdd={() => setSelectedProduct(product)}
                                        />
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

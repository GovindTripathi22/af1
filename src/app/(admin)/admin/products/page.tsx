import { createAdminClient } from '@/utils/supabase/admin'
import Link from 'next/link'
import Image from 'next/image'
import { Plus, Edit, Trash2, Eye, EyeOff, Package, Search } from 'lucide-react'
import { deleteProduct } from './actions'
import { AnimatedButton } from '@/components/ui/AnimatedButton'

export const dynamic = 'force-dynamic'

export default async function ProductsPage() {
    const supabase = createAdminClient()
    let products: any[] = []

    if (supabase) {
        const { data } = await supabase
            .from('products')
            .select('*')
            .order('created_at', { ascending: false })
        products = data || []
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <span className="text-[10px] font-bold tracking-[0.3em] text-primary uppercase mb-2 block">
                        Inventory Management
                    </span>
                    <h1 className="text-4xl font-display font-black text-white uppercase tracking-tight leading-none glow-text-subtle">
                        Products
                    </h1>
                    <p className="mt-2 text-sm text-white/60 tracking-wide">
                        Manage all products in your store. {products?.length || 0} total.
                    </p>
                </div>
                <AnimatedButton
                    href="/admin/products/new"
                    variant="primary"
                    className="!px-6 !py-3 rounded-sm"
                    animation="gloss"
                >
                    <Plus className="h-4 w-4" />
                    Add Product
                </AnimatedButton>
            </div>

            <div className="bg-white/5 rounded-xl border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.5)] overflow-hidden backdrop-blur-xl">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-white/10">
                        <thead className="bg-black/40">
                            <tr>
                                <th scope="col" className="py-4 pl-6 pr-3 text-left text-[10px] font-bold text-white/50 uppercase tracking-[0.2em]">
                                    Product
                                </th>
                                <th scope="col" className="px-3 py-4 text-left text-[10px] font-bold text-white/50 uppercase tracking-[0.2em]">
                                    Category
                                </th>
                                <th scope="col" className="px-3 py-4 text-left text-[10px] font-bold text-white/50 uppercase tracking-[0.2em]">
                                    Status
                                </th>
                                <th scope="col" className="px-3 py-4 text-left text-[10px] font-bold text-white/50 uppercase tracking-[0.2em]">
                                    Stock
                                </th>
                                <th scope="col" className="px-3 py-4 text-left text-[10px] font-bold text-white/50 uppercase tracking-[0.2em]">
                                    Visibility
                                </th>
                                <th scope="col" className="px-3 py-4 text-right text-[10px] font-bold text-white/50 uppercase tracking-[0.2em]">
                                    Price
                                </th>
                                <th scope="col" className="relative py-4 pl-3 pr-6 text-right text-[10px] font-bold text-white/50 uppercase tracking-[0.2em]">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {products?.map((product: {
                                id: string; name: string; product_status: string; stock_status: string;
                                visibility: string; price: number | null;
                                images: string[]; category: string
                            }) => (
                                <tr key={product.id} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="whitespace-nowrap py-4 pl-6 pr-3">
                                        <Link href={`/admin/products/${product.id}`} className="flex items-center gap-4 group">
                                            <div className="w-12 h-12 rounded-sm overflow-hidden bg-black flex-shrink-0 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                                                {product.images?.[0] ? (
                                                    <Image src={product.images[0]} alt={product.name} width={48} height={48} className="object-cover w-full h-full brightness-90 group-hover:brightness-110 transition-all duration-300 group-hover:scale-110" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-white/20">
                                                        <Package className="w-5 h-5" />
                                                    </div>
                                                )}
                                            </div>
                                            <span className="text-sm font-bold tracking-wide text-white group-hover:text-primary transition-colors">{product.name}</span>
                                        </Link>
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-4 text-xs font-medium text-white/70">
                                        {product.category || '—'}
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-4">
                                        <span className={`inline-flex items-center rounded-sm px-2.5 py-1 text-[10px] font-black uppercase tracking-wider border ${product.product_status === 'available' ? 'bg-primary/10 text-primary border-primary/30 shadow-[0_0_10px_rgba(102,187,106,0.2)]' :
                                            product.product_status === 'booking_only' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30' :
                                                'bg-red-500/10 text-red-500 border-red-500/30'
                                            }`}>
                                            {String(product.product_status || 'unknown').replace('_', ' ')}
                                        </span>
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-4 text-xs font-bold text-white/70">
                                        <span className="uppercase tracking-widest text-[10px]">{String(product.stock_status || 'in_stock').replace('_', ' ')}</span>
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-4">
                                        <div className="flex items-center gap-2">
                                            {product.visibility === 'published' ? (
                                                <Eye className="h-3.5 w-3.5 text-primary drop-shadow-[0_0_8px_rgba(102,187,106,0.6)]" />
                                            ) : (
                                                <EyeOff className="h-3.5 w-3.5 text-white/30" />
                                            )}
                                            <span className="text-xs font-bold text-white/70 tracking-wide">{product.visibility}</span>
                                        </div>
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-4 text-right text-sm font-black text-white glow-text-subtle">
                                        {product.price ? `€${Number(product.price).toFixed(2)}` : '—'}
                                    </td>
                                    <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right">
                                        <div className="flex justify-end gap-2">
                                            <Link href={`/admin/products/${product.id}`} className="p-2 text-white/50 hover:text-primary hover:bg-primary/10 rounded-sm transition-all duration-300" title="Edit">
                                                <Edit className="h-4 w-4" />
                                            </Link>
                                            <form action={deleteProduct.bind(null, product.id)}>
                                                <button type="submit" className="p-2 text-white/50 hover:text-red-500 hover:bg-red-500/10 hover:shadow-[0_0_15px_rgba(239,68,68,0.2)] rounded-sm transition-all duration-300 border border-transparent hover:border-red-500/30" title="Delete">
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </form>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {(!products || products.length === 0) && (
                        <div className="text-center py-20 px-4">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.02)]">
                                <Package className="h-8 w-8 text-white/30" />
                            </div>
                            <h3 className="text-lg font-bold text-white tracking-wide uppercase">No Products Found</h3>
                            <p className="mt-2 text-sm text-white/50 mb-6 max-w-sm mx-auto">Get started by adding your first premium gear to the inventory catalog.</p>
                            <AnimatedButton
                                href="/admin/products/new"
                                variant="outline"
                                className="!px-6 !py-3 rounded-sm"
                            >
                                <Plus className="w-4 h-4" />
                                Add First Product
                            </AnimatedButton>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

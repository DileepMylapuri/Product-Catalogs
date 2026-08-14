import React from 'react';

const ProductCard = ({ product }) => {
  const isLowStock = product.stock < 10;
  const imageSrc = product.thumbnail || (product.images && product.images[0]);

  return (
    <main className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="relative flex h-48 w-full items-center justify-center bg-slate-100 p-4">
        <img src={imageSrc} alt={product.title} loading="lazy" className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105"/>
        <span className={`absolute right-3 top-3 rounded-md px-2 py-0.5 text-xs font-semibold backdrop-blur-sm ${isLowStock? 'border border-rose-200 bg-rose-100/90 text-rose-700': 'border border-emerald-200 bg-emerald-100/90 text-emerald-700'}`}>{isLowStock ? `Only ${product.stock} left` : `In Stock: ${product.stock}`}</span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">{product.category}</span>
          <span className="flex items-center text-xs font-semibold text-amber-500">★ {product.rating ? product.rating.toFixed(1) : 'N/A'}</span>
        </div>

        <h2 className="line-clamp-1 text-sm font-semibold text-slate-900" title={product.title}>{product.title}</h2>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">{product.description}</p>
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
          <div>
            <span className="text-xs font-medium text-slate-400">$</span>
            <span className="text-lg font-bold text-slate-900">{product.price}</span>
          </div>
          <button className="rounded-lg cursor-pointer bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-indigo-700 active:scale-95">View Item</button>
        </div>
      </div>
    </main>
  );
};

export default ProductCard;
import React from 'react';

export const LoadingState = () => (
  <div className="flex flex-col items-center justify-center py-20">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
    <p className="mt-4 text-sm font-medium text-slate-500">Loading products...</p>
  </div>
);

export const ErrorState = ({ error, onRetry }) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
    <p className="text-sm font-semibold text-red-600">Error</p>
    <p className="mt-1 text-base text-slate-700">{error}</p>
    <button onClick={onRetry} className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-red-700 transition">
      Try Again
    </button>
  </div>
);

export const EmptyState = ({ searchTerm }) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
    <div className="text-4xl">🔍</div>
    <h3 className="mt-3 text-base font-semibold text-slate-800">No products found</h3>
    <p className="mt-1 text-sm text-slate-500">
      {searchTerm ? `No items matched "${searchTerm}".` : 'No products available.'}
    </p>
  </div>
);
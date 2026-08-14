import React from 'react'

const Header = ({ search, onSearchChange, total, page, totalPages }) => {
  return (
    <div className='bg-gray-50'>
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Product Catalog
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Showing {total} total items • Page {page} of {totalPages || 1}
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <input type="text" placeholder="Search products..." value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-sm shadow-sm transition placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-4 focus:ring-indigo-600/10"/>
            {search && (
              <button type="button" onClick={() => onSearchChange('')} className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600">
                ✕
              </button>
            )}
          </div>
        </header>
    </div>
  )
}

export default Header

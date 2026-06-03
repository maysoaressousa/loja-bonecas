import React from 'react';
import { products } from './data/products';
import ProductCard from './components/ProductCard';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header Simples */}
      <header className="bg-white border-b border-gray-100 py-6 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tight text-gray-800">Dolls Store</h1>
          <p className="text-sm text-gray-500">Peça direto pelo WhatsApp</p>
        </div>
      </header>

      {/* Grid de Produtos */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-xl font-semibold text-gray-700 mb-8">Nossas Criações</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
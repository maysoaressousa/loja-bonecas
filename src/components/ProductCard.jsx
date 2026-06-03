import React from 'react';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product }) => {
  const phoneNumber = "5585999999999"; // Coloque o seu número com DDD aqui
  const message = `Olá! Gostei muito da *${product.name}* e quero encomendar.`;
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group transition-all duration-300 hover:shadow-md">
      <div className="relative overflow-hidden bg-gray-50 h-72">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 right-4 bg-emerald-500 text-white p-3 rounded-full shadow-lg hover:bg-emerald-600 transition-all duration-200 transform hover:scale-110 z-10 flex items-center justify-center"
          title="Pedir no WhatsApp"
        >
          <ShoppingCart size={20} />
        </a>
      </div>
      <div className="p-4">
        <h3 className="font-medium text-gray-800 text-lg">{product.name}</h3>
        <p className="text-emerald-600 font-bold mt-1">
          R$ {product.price.toFixed(2).replace('.', ',')}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
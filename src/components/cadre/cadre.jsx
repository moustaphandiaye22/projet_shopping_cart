import React from 'react';
import { ShoppingCart, Minus, Plus, Trash2 } from 'lucide-react';



const Cadre = ({ products, cart, ModifierCommande, SupprimerCommande, ajoutCommande, total }) => {
  return (
    <div className="w-screen h-screen bg-gray-200 overflow-hidden items-center ">
      <div className="w-1/2 h-full flex flex-col overflow-hidden m-4 ml-96">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <ShoppingCart className="w-8 h-8 text-blue-500" />
            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart Example</h1>
          </div>
          <p className="text-gray-600">A practical example of React Context for state management</p>
        </div>

        {/* Products Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-4">
            {products && products.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-sm p-6 flex flex-col items-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">${product.price}</p>
                <button
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded font-medium"
                  onClick={() => ajoutCommande(product)}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Cart</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-8">Shopping Cart</h3>
              {cart.map((product) => (
                <div key={product.id} className="flex items-start justify-between mb-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{product.name}</h4>
                    <p className="text-gray-600">${product.price}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      className="text-gray-600 hover:text-gray-800 p-1"
                      disabled={product.quantity === 0}

                      onClick={() => ModifierCommande(product.id, -1)}
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="text-gray-900 font-medium min-w-[20px] text-center">{product.quantity}</span>
                    <button
                      className="text-gray-600 hover:text-gray-800 p-1"
                      onClick={() => ModifierCommande(product.id, 1)}
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                    <button
                      className="text-red-500 hover:text-red-600 ml-3 p-1"
                      onClick={() => SupprimerCommande(product.id)}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
              {/* Total */}
              <div className="flex justify-end mt-8">
                <p className="text-xl font-bold text-gray-900">
                  Total: ${total}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export { Cadre };
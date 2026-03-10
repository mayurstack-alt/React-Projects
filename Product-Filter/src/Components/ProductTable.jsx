import React, { useState } from 'react'
import products from '../Data/Products.js'

function ProductTable() {
    const [category,setCategory]=useState("All");
    const filteredProducts=category==="All" ? products : products.filter(item=>item.category===category);
    console.log("Current Category:", setCategory);
    console.log("Available Products:", products);
    console.log("Filtered Result:", filteredProducts);
  return (
   <div className="p-8 bg-gray-50 min-h-screen font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900">Store Inventory</h1>
          <p className="text-gray-500 mt-2">Filter products by their specific category</p>
        </div>

        {/* BUTTON BAR - You will connect your state logic here */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <button onClick={()=>setCategory("All")}
          className="px-6 py-2 rounded-full bg-indigo-600 text-white font-medium shadow-md hover:bg-indigo-700 transition">
            All
          </button>
          <button onClick={()=>setCategory("Electronics")}
          className="px-6 py-2 rounded-full bg-white border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition">
            Electronics
          </button>
          <button onClick={()=>setCategory("Stationary")}
            className="px-6 py-2 rounded-full bg-white border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition">
            Stationary
          </button>
          <button 
          onClick={()=>setCategory("Fitness")}
          className="px-6 py-2 rounded-full bg-white border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition">
            Fitness
          </button>
        </div>

        {/* TABLE SECTION */}
        <div className="bg-white shadow-xl rounded-xl overflow-hidden border border-gray-100">
          <table className="w-full text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider text-right">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
             {filteredProducts.map((item)=>(
                 <tr key={item.id}className="hover:bg-indigo-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-gray-900">{item.name} </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {item.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-gray-700 font-mono font-bold">{item.price}</td>
              </tr>
             ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
  
}

export default ProductTable

import React from "react";

interface Product {
  name: string;
  price: number;
}

interface ProductTableProps {
  products: Product[];
}

const ProductTable: React.FC<ProductTableProps> = ({ products }) => {
  const total = products.reduce((sum, p) => sum + p.price, 0);
  return (
    <table className="min-w-full border border-gray-300 mt-4">
      <thead>
        <tr>
          <th className="border px-4 py-2">Nombre</th>
          <th className="border px-4 py-2">Precio</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product, idx) => (
          <tr key={idx}>
            <td className="border px-4 py-2">{product.name}</td>
            <td className="border px-4 py-2">${product.price}</td>
          </tr>
        ))}
        <tr>
          <td className="border px-4 py-2 font-bold">Total</td>
          <td className="border px-4 py-2 font-bold">${total}</td>
        </tr>
      </tbody>
    </table>
  );
};

export default ProductTable;

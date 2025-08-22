import Table from "../components/Table";
import type { TableColumn } from "../components/Table";

type Product = {
  name: string;
  price: number;
};

const products: Product[] = [
  { name: "Producto A", price: 100 },
  { name: "Producto B", price: 200 },
];

const columns: TableColumn<Product>[] = [
  { key: "name", header: "Nombre" },
  { key: "price", header: "Precio" },
];

const HomePage = () => {
  const total = products.reduce((sum, p) => sum + p.price, 0);
  return (
    <div className="flex flex-col justify-center items-center px-4 py-40 p-15 ">
      <div className="p-6 bg-[#181F2A] text-base border-2 rounded-lg w-2xl">
        <h1 className="text-2xl font-bold mb-8 text-[#F3F4F6]">
          Lista de Productos
        </h1>
        <Table columns={columns} data={products} />
        <div className="flex justify-end mt-4">
          <span className="text-base font-semibold text-[#F3F4F6]">
            Total:&nbsp;
          </span>
          <span className="text-base font-bold text-[#F3F4F6]">${total}</span>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

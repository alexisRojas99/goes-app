import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="bg-gray-900 text-white md:ml-10 md:mr-10 m-5">
      <header className="sm:p-4 text-white text-left flex justify-between items-center gap-4">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
          👋 I'm glad you're here, Alexis!
        </h1>
      </header>

      <main className="md:p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;

const Navbar = () => {
  return (
    <div className="bg-white shadow-md p-4 flex items-center justify-between">
      <h2 className="text-xl font-semibold text-gray-800">
        Optic Shop Management
      </h2>
      <div className="flex items-center space-x-4">
        <span className="text-gray-600">Welcome, Admin</span>
      </div>
    </div>
  );
};

export default Navbar;

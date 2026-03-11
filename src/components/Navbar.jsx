const Navbar = () => {
  return (
    <div className="w-full bg-white shadow p-4 flex justify-between">
      <h2 className="font-semibold text-lg">Admin Panel</h2>

      <div className="flex items-center gap-4">
        <span className="text-gray-600">Welcome Admin</span>
        <img
          src="https://i.pravatar.cc/40"
          className="rounded-full"
        />
      </div>
    </div>
  );
};

export default Navbar;
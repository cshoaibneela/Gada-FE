import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-6">

      <h1 className="text-2xl font-bold mb-10">
        Gada Electronics
      </h1>

      <ul className="space-y-2 text-sm">
        <li>
          <Link
            to="/coupons"
            className="block px-3 py-2 rounded hover:bg-gray-800 transition"
          >
            Coupons
          </Link>
        </li>

      </ul>

    </div>
  );
};

export default Sidebar;
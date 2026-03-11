import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {

  const [couponCount, setcouponCount] = useState(0)
  const navigate = useNavigate();

  const fetchCoupons = async () => {
    try {
      const res = await axios.post(
        "https://x7c449yr36.execute-api.ap-south-1.amazonaws.com/Prod/get-all-coupons",
        {}
      );

      console.log(res.data.data.length);
      setcouponCount(res.data.data.length);
    } catch (error) {
      console.error("Error fetching coupons:", error);
    } finally {
    }
  };


  useEffect(() => {
    fetchCoupons();
  }, []);


  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <div className="bg-white p-6 rounded-lg shadow cursor-pointer" onClick={() => { navigate('/coupons') }}>
          <h3 className="text-lg font-semibold">Total Coupons Generated</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">{couponCount}</p>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
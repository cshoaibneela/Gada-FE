import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Leaderboard from "./pages/Leaderboard";
import Coupons from "./pages/Coupons";
import UserDetails from "./pages/UserDetails";

function App() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<Coupons />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/coupons" element={<Coupons />} />
         <Route path="/user/:email" element={<UserDetails />} />
      </Routes>
    </DashboardLayout>
  );
}

export default App;
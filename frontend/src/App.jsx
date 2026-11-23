
import { Routes, Route } from "react-router-dom";
import HomePage from './pages/public/HomePage';
import BuyerDashboard from './pages/buyer/BuyerDashboard';
import SellerDashboard from './pages/seller/SellerDashboard';

function Home() {
  return <h>Welcome to Wordook</h>;
}

function Login() {
  return <h1>Login Page</h1>;
}

function Register() {
  return <h1>Registration Page</h1>;
}

function Buyerdashboard() {
  return <h1>Buyer Dashboard</h1>;
}

function Sellerdashboard() {
  return <h1>Seller Dashboard</h1>;
}

function App() {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Buyer pages */}
     <Route path="/buyer/dashboard" element={<BuyerDashboard />} />

      {/* Seller pages */}
      <Route
        path="/seller/dashboard"
        element={<SellerDashboard />}
      />
    </Routes>
  );
}

export default App;

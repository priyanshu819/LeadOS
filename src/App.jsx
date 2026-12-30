import { BrowserRouter, Routes, Route } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import AuthLayout from "./layouts/AuthLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import About from "./pages/About";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import RefundPolicy from "./pages/RefundPolicy";
import CookiePolicy from "./pages/CookiePolicy";
import Documentation from "./pages/Documentation";

import ScrollManager from "./components/ScrollManager";

function App() {

  return (

    <BrowserRouter>

      <ScrollManager />

      <Routes>

        {/* Public Routes */}

        <Route element={<PublicLayout />}>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

        </Route>




        {/* Authentication Routes */}

        <Route element={<AuthLayout />}>

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/reset-password"
            element={<ResetPassword />}
          />

        </Route>

        {/* New Routes */}

        <Route path="/privacy" element={<PrivacyPolicy />} />

        <Route path="/terms" element={<Terms />} />

        <Route path="/refund" element={<RefundPolicy />} />

        <Route path="/cookies" element={<CookiePolicy />} />

        <Route path="/docs" element={<Documentation />} />

      

    </Routes>

    </BrowserRouter >

  );
}

export default App;
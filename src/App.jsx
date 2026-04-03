import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/layout/Navbar/Navbar";
import Footer from "./Components/layout/Footer/Footer";

import Home from "./Pages/Home/Home";
import Brand_CategoryListing from "./Pages/Sell/Brand_CategoryListing/Brand_CategoryListing";
import ModelListing from "./Pages/Sell/ModelListing/ModelListing";
import VariantListing from "./Pages/Sell/VariantListing/VariantListing";
import ValuePage from "./Pages/Sell/ValuePage/ValuePage";
import VariantDetailsPage from "./Pages/Sell/VariantDetails/VariantDetailsPage";
import EvaluatePage from "./Pages/Sell/Evaluate/EvaluatePage";
import CheckoutPage from "./Pages/Sell/CheckoutPage/CheckoutPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>

        <Route path="/" element={<Home />} />

        {/* CATEGORY → BRANDS */}
        <Route path="/sell/:category" element={<Brand_CategoryListing />} />

        {/* BRAND → MODELS */}
        <Route path="/sell/:category/:brand" element={<ModelListing />} />

        {/* MODEL → VARIANTS */}
        <Route path="/sell/:category/:brand/:model" element={<VariantListing />} />

        <Route
          path="/sell/:category/:brand/:model/:variant"
          element={<VariantDetailsPage />}
        />

        <Route
          path="/sell/:category/:brand/:model/:variant/evaluate"
          element={<EvaluatePage />}
        />
<Route
  path="/sell/:category/:brand/:model/:variant/checkout"
  element={<CheckoutPage />}
/>
        {/* FINAL VALUE PAGE */}
        <Route
          path="/sell/:category/:brand/:model/:variant/value"
          element={<ValuePage />}
        />

      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
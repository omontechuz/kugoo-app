import Home from "./pages/Home/home";
import Layout from "./components/layout/index";
import { Route, Routes } from "react-router";
import ProductInner from "./pages/Product";
import Cart from "./pages/Cart";
import CartContextProvider from "./context/cartContextProvider";
import Login from "./pages/Login";

function App() {
  return (
    <Layout>
      <CartContextProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:id" element={<ProductInner />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </CartContextProvider>
    </Layout>
  );
}

export default App;

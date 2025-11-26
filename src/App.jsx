import { Route, Routes } from "react-router-dom"
import Footer from "./components/Footer"
import Main from "./components/Main"
import Details from "./components/Details"
import { ProductProvider } from "./context/productContext"   // ✅ correct import
import SellProduct from "./components/sellProduct"
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
function App() {

  return (
    <>
      <ProductProvider>
      <ToastContainer />
      <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/details" element={<Details />} />
      <Route path="/sell" element={<SellProduct />} />
      </Routes>
      </ProductProvider>
    </>
  )
}

export default App

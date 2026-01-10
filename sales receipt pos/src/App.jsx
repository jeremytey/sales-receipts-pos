import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import POS from "./components/POS";
import ReceiptDetail from "./components/ReceiptDetail";
import Receipts from "./components/Receipts";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pos" element={<POS />} />
        <Route path="/receipts" element={<Receipts />} />
        <Route path="/receipts/:id" element={<ReceiptDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

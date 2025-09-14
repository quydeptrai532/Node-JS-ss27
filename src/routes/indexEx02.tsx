import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductList from "../components/PTIT_CNTT4_IT04_Ex02/ProductList";
import ProductDetail from "../components/PTIT_CNTT4_IT04_Ex02/ProductDetail";


export default function IndexEx02() {
    return (
        <Router>
            <Routes>
                <Route path="/products" element={<ProductList></ProductList>} />
                <Route path="/products/:id" element={<ProductDetail />} />
            </Routes>
        </Router>
    );
}

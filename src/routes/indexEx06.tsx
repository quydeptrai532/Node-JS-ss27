import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "../components/PTIT_CNTT4_IT04_Ex06/Header";
import Home from "../components/PTIT_CNTT4_IT04_Ex01/Home";
import Product from "../components/PTIT_CNTT4_IT04_Ex06/Product";
import Detail from "../components/PTIT_CNTT4_IT04_Ex06/Detail";


export default function IndexEx06() {
    return (
        <Router>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/product" element={<Product />} />
                <Route path="/detail" element={<Detail />} />
            </Routes>
        </Router>
    );
}

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "../components/PTIT_CNTT4_IT04_Ex01/Navbar";
import Home from "../components/PTIT_CNTT4_IT04_Ex01/Home";
import About from "../components/PTIT_CNTT4_IT04_Ex01/About";
import Contact from "../components/PTIT_CNTT4_IT04_Ex01/Contact";


export default function indexEx01() {
    return (
        <BrowserRouter>
            <Navbar></Navbar>
            <Routes>
                <Route path="/" element={<Home></Home>}></Route>
                <Route path="/about" element={<About></About>}></Route>
                <Route path="/contact" element={<Contact></Contact>}></Route>
            </Routes>
        </BrowserRouter >
    )
}

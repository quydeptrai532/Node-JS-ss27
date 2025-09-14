import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../components/PTIT_CNTT4_IT04_Ex07/Home";
import About from "../components/PTIT_CNTT4_IT04_Ex07/About";
import NotFound from "../components/PTIT_CNTT4_IT04_Ex07/NotFound";



export default function IndexEx07() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Router>
    );
}

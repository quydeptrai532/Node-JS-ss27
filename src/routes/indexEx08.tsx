import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "../components/PTIT_CNTT4_IT04_Ex08/Register";
import Login from "../components/PTIT_CNTT4_IT04_Ex08/Login";


export default function IndexEx08() {
    return (
        <Router>
            <Routes>
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
            </Routes>
        </Router>
    );
}

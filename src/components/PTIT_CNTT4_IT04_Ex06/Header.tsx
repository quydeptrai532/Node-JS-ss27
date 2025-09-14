import { NavLink } from "react-router-dom";
import "./Header.css"; // tạo file css riêng để style active

export default function Header() {
    return (
        <nav style={{ padding: "10px", background: "#f4f4f4" }}>
            <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? "active" : "")}
                style={{ marginRight: "20px" }}
            >
                Home
            </NavLink>

            <NavLink
                to="/product"
                className={({ isActive }) => (isActive ? "active" : "")}
                style={{ marginRight: "20px" }}
            >
                Product
            </NavLink>

            <NavLink
                to="/detail"
                className={({ isActive }) => (isActive ? "active" : "")}
            >
                Detail
            </NavLink>
        </nav>
    );
}

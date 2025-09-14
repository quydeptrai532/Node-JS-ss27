import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        if (!email || !password) {
            alert("Không được để trống dữ liệu!");
            return;
        }

        const users = JSON.parse(localStorage.getItem("users") || "[]");

        const user = users.find(
            (u: { email: string; password: string }) =>
                u.email === email && u.password === password
        );

        if (user) {
            alert("Đăng nhập thành công!");
        } else {
            alert("Sai email hoặc mật khẩu!");
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Login</h2>
            <div>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ display: "block", margin: "10px auto", padding: "5px" }}
                />
                <input
                    type="password"
                    placeholder="Mật khẩu"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ display: "block", margin: "10px auto", padding: "5px" }}
                />
                <button onClick={handleLogin} style={{ padding: "5px 10px" }}>
                    Đăng nhập
                </button>
            </div>
            <p>
                Chưa có tài khoản? <Link to="/register">Register here</Link>
            </p>
        </div>
    );
}

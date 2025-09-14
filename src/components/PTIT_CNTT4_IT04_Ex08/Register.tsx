import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = () => {
        if (!email || !password || !confirmPassword) {
            alert("Không được để trống dữ liệu!");
            return;
        }

        if (password !== confirmPassword) {
            alert("Mật khẩu nhập lại không khớp!");
            return;
        }

        const users = JSON.parse(localStorage.getItem("users") || "[]");

        const emailExists = users.some((user: { email: string }) => user.email === email);
        if (emailExists) {
            alert("Email đã tồn tại!");
            return;
        }

        const newUser = { email, password };
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        alert("Đăng ký thành công!");
        navigate("/login");
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Register</h2>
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
                <input
                    type="password"
                    placeholder="Nhập lại mật khẩu"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    style={{ display: "block", margin: "10px auto", padding: "5px" }}
                />
                <button onClick={handleRegister} style={{ padding: "5px 10px" }}>
                    Đăng ký
                </button>
            </div>
            <p>
                Đã có tài khoản? <Link to="/login">Login here</Link>
            </p>
        </div>
    );
}

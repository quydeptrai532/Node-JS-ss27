import { useNavigate } from "react-router-dom";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Trang bạn tìm không tồn tại.</h2>
            <div style={{ marginTop: "20px" }}>
                <button
                    onClick={() => navigate("/")}
                    style={{ marginRight: "10px", padding: "5px 10px" }}
                >
                    Quay về trang chủ
                </button>
                <button
                    onClick={() => navigate(-1)}
                    style={{ padding: "5px 10px" }}
                >
                    Quay lại
                </button>
            </div>
        </div>
    );
}

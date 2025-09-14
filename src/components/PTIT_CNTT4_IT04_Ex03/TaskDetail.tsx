import { useParams, useNavigate } from "react-router-dom";

type Task = {
    id: number;
    title: string;
    description: string;
};

const tasks: Task[] = [
    { id: 1, title: "Học React Router", description: "Tìm hiểu chi tiết cách sử dụng các hook như useParams, useNavigate." },
    { id: 2, title: "Viết báo cáo", description: "Viết chi tiết báo cáo về kiến trúc phần mềm và phân tích yêu cầu." },
    { id: 3, title: "Đi chợ", description: "Mua thực phẩm cho cả tuần, chú ý các đồ tươi sống." },
];

export default function TaskDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const task = tasks.find((t) => t.id === Number(id));

    if (!task) {
        return <h2>Công việc không tồn tại.</h2>;
    }

    return (
        <div>
            <h2>Chi tiết công việc</h2>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <button onClick={() => navigate(-1)}>Quay lại</button>
        </div>
    );
}

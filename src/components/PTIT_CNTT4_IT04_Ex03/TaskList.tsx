import { Link } from "react-router-dom";

type Task = {
    id: number;
    title: string;
    description: string;
};

const tasks: Task[] = [
    { id: 1, title: "Học React Router", description: "Tìm hiểu cách định tuyến trong React." },
    { id: 2, title: "Viết báo cáo", description: "Hoàn thành báo cáo môn Công nghệ phần mềm." },
    { id: 3, title: "Đi chợ", description: "Mua rau, thịt và hoa quả cho bữa tối." },
];

export default function TaskList() {
    return (
        <div>
            <h2>Danh sách công việc</h2>
            <ul>
                {tasks.map((task) => (
                    <li key={task.id} style={{ marginBottom: "10px" }}>
                        <h3>{task.title}</h3>
                        <p>{task.description}</p>
                        <Link to={`/task/${task.id}`}>Xem chi tiết</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TaskList from "../components/PTIT_CNTT4_IT04_Ex03/TaskList";
import TaskDetail from "../components/PTIT_CNTT4_IT04_Ex03/TaskDetail";


export default function IndexEx03() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<TaskList />} />
                <Route path="/task/:id" element={<TaskDetail />} />
            </Routes>
        </Router>
    );
}

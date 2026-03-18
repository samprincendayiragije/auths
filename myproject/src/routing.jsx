import "react-router-dom";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import ProtectedRoute from "./protectedRoute";
import Dashboard from "./pages/land";
import Register from "./pages/register";

export default function Routing() {
    return (
        <BrowserRouter>
            <Routes>
                <Route index element={<Login />} />
                <Route path="/register" element={<Register />} />
               <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            </Routes>
        </BrowserRouter>
    )
}
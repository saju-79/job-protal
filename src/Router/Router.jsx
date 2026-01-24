import { createBrowserRouter } from "react-router";
import Root from "../root/Root";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Jobs from "../pages/Jobs";
import Private from "../private/Private";



export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                path: '/',
                Component: Home,
                loader:()=>fetch("http://localhost:3000/jobs")
            },
            {
                path: '/login',
                Component: Login,
            },
            {
                path: "/register",
                Component: Register
            },
            {
                path: '/jobs',
                element: <Jobs></Jobs>
            }
        ]
    }
])
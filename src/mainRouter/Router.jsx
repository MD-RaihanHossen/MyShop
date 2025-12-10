import { createBrowserRouter } from "react-router";
import App from "../App";
import ErrorComponent from "../components/ErrorComponent";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Signup from "../pages/Signup";


const Router = createBrowserRouter([
    {
        path: '/',
        Component: App,
        errorElement: ErrorComponent,
        children: [
            {
                path: '/',
                Component: Home,
            },
        ]
    },
    {
        path:'/login',
        Component: Login,
    }, 
    {
        path:'/signup',
        Component: Signup,
    }
])

export default Router;
import { createBrowserRouter } from "react-router";
import App from "../App";
import ErrorComponent from "../components/ErrorComponent";
import Home from "../pages/Home";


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
    }
])

export default Router;
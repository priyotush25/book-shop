import { createBrowserRouter } from 'react-router';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import AddBook from '../pages/dashboard/AddBook';

const Routes = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout/>,
        children: [
            {
                path: "/",
                element: <Home/>
            },
            {
                path: "/login",
                element: <Login/>
            },
                        {
                path: "/register",
                element: <Register/>
            },
            {
                path: "/addbook",
                element: <AddBook/>
            }
        ]
    }
])

export default Routes;
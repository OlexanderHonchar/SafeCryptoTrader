import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/layout/Layout.tsx'
import Dashboard from '../pages/Dashboard/Dashboard.tsx'
import Crypto from "../pages/Crypto/Crypto.tsx";
import Stocks from "../pages/Stocks/Stocks.tsx";
import Portfolio from "../pages/Portfolio/Portfolio.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "dashboard", element: <Dashboard /> },
      { path: "crypto", element: <Crypto /> },
      { path: "stocks", element: <Stocks /> },
      { path: "portfolio", element: <Portfolio /> },
      {
        path: "*",
        element: <h1>404: Please use only existing path, page not found</h1>,
      },
    ],
  },
]);

export default router;
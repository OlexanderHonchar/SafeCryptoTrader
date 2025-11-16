import { Outlet } from "react-router-dom";
import NavBar from './NavBar.tsx'

const Layout: React.FC = () => {
  return (
    <div >

        <NavBar />
        <Outlet />
    </div>
  );
}

export default Layout;
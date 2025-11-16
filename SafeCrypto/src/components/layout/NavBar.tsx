import { NavLink} from "react-router-dom";

const NavBar: React.FC = () => {
  return (
    <nav className={'h-12 flex bg-amber-300 justify-between'}>
      <div className={'flex gap-5'}>
        <NavLink to="dashboard" className={'w-24 h-12 grid place-items-center '}>Dashboard</NavLink>
        <NavLink to="crypto" className={'w-24 h-12 grid place-items-center '}>Crypto</NavLink>
        <NavLink to="stocks" className={'w-24 h-12 grid place-items-center '}>Stocks</NavLink>
      </div>
      <div className={'flex'}>
        <NavLink to="/portfolio" className={'w-24 h-12 grid place-items-center '}>Portfolio</NavLink>
        <p className={'w-24 h-12 grid place-items-center '}>Logout</p>
      </div>
    </nav>
  )
}

export default NavBar;
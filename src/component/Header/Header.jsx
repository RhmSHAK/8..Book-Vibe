import { NavLink } from "react-router-dom"


const Header = () => {

    const Links =<>
        <li className="btn btn-outline btn-success mr-2"><NavLink to="/">Home</NavLink></li>
        <li className="btn btn-outline btn-success mr-2"><NavLink to="/listed">Listed Books</NavLink></li>
        <li className="btn btn-outline btn-success mr-2"><NavLink  to="/pageRead">Pages to Read</NavLink></li>
        <li className="btn btn-outline btn-success mr-2"><NavLink  to="/book">New Book</NavLink></li>
        <li className="btn btn-outline btn-success"><NavLink  to="/page">Education book</NavLink></li>
        </>

    return (
        <div className="navbar bg-base-100 ">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn- lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
      </div>
      <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow  rounded-box w-52 mx-4">
        {Links}
      </ul>
    </div>
    <a className="btn btn-ghost text-2xl font-bold text-green-500">Book Vibe</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {Links}
    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn btn-info hover:btn-success">Sign up</a>
  </div>
  <div className="ml-4">
    <a className="btn btn-info hover:btn-success">Sign up</a>
  </div>
</div>
    );
};

export default Header;
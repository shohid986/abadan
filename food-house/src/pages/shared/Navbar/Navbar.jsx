import React from "react";
import { Link } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { useContext } from "react";
import { AuthContext } from "../../../providers/AuthProvider";
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
// import axios from "axios";

const Navbar = () => {

  const {user} = useContext(AuthContext)
  console.log(user?.user.name)
  // const handleLogOut =()=> {
  //   setUser(null)
  // }
const [balance, setBalance] = useState()
   const userId = user?.user?._id
   console.log(userId)
  useEffect(() => {
    if (user && userId) {
    axios.post("http://localhost:5000/user/balance", {userId})
      .then((res) => setBalance(res.data));
    }
  }, [user]);

  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        {/* <div className="">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h7"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow font-bold"
            >
              <li>
                <a className="text-sm">Home</a>
              </li>
              <li>
                <a className="text-sm">Portfolio</a>
              </li>
              <li><button  onClick={handleLogOut} className="btn btn-soft">Logout</button></li>
            </ul>
          </div>
        </div> */}
        {/* here is some problem */}
        {/* <div className="navbar-center">
          <ul className="menu menu-horizontal space-x-5 font-bold">
            <Link to={"/"}>
              <li className="p-1 hover:text-green-600 focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700">
                Food Plan
              </li>
            </Link>
            <Link to={"/meal-history"}>
              <li className="p-1 hover:text-green-600 focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700">
                History
              </li>
            </Link>
            <Link to={"/dashboard"}>
              <li className="p-1 hover:text-green-600 focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700">
                Dashboard
              </li>
            </Link>

          </ul>
        </div> */}
        <div className="navbar-end">

<div className="badge badge-primary">Primary: {balance}</div>

        <div className="">
          {
            user ? <div className="flex"><span className="w-10">
            <CgProfile size="2rem"/>
          </span>
          <h4>{user?.user.name}</h4> </div>: <Link to={"/login"}><button className="btn btn-soft">Login</button></Link>
          }
        </div>
        </div>

      </div>
    </div>
  );
};

export default Navbar;

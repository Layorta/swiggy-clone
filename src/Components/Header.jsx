import { useState } from "react";
import { Link } from "react-router-dom";
Link;

const Header = () => {
  const [isLoggeIn, setisLoggeIn] = useState("Login");

  const handleClick = () => {
    isLoggeIn === "Login" ? setisLoggeIn("Logout") : setisLoggeIn("Login");
  };

  return (
    <div className="flex  justify-between items-center h-[96px] bo py-0 px-[48px] font-medium bg-[#FF5200] ">
      <img className="h-10" src="./Images/Logo.png" alt="food" />

      <nav className="flex gap-10">
        <ul className="flex gap-10 items-center text-[#FFFFFF] font-[16px] ">
          <li>
            {" "}
            <Link to="/">Home</Link>{" "}
          </li>
          <li>
            {" "}
            <Link to="/about">AboutUs</Link>{" "}
          </li>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
          <li>Cart</li>
        </ul>
        <button
          onClick={handleClick}
          className="px-[20px] py-[10px] bg-purple-600 cursor-pointer rounded-md"
        >
          {isLoggeIn}
        </button>
      </nav>
    </div>
  );
};
export default Header;

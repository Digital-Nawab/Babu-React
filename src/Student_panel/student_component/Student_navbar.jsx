import React from "react";
import {
  Navbar,
  Collapse,
  Typography,
  IconButton,
  Button,
} from "@material-tailwind/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUserEdit,
  FaMapMarkerAlt,
  FaBell,
  FaMoneyBillWave,
  FaUpload,
  FaRegChartBar,
  FaSignOutAlt,
} from "react-icons/fa";
import toast from "react-hot-toast";

function NavList() {
  const navigate = useNavigate();
  const logout = () => {
    const id = toast.loading("Logging Out ...");
    localStorage.removeItem("panelToken");
    localStorage.removeItem("panelData");
    setTimeout(() => {
      toast.success("Logged Out Successfully ...", { id });
      navigate('/student_login')
    }, 1000);
  };
  return (
    <ul className="my-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-col lg:items-start lg:gap-6 student_nav">
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="w-full font-medium "
      >
        <NavLink
          to="/student_panel"
          className="flex text-white text-[14px] px-4 py-2   items-center hover:text-blue-500 transition-colors"
        >
          <FaTachometerAlt className="mr-2" /> Dashboard
        </NavLink>
      </Typography>
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="w-full font-medium "
      >
        <NavLink
          to="/update_personal_info"
          className="flex text-white text-[14px] px-4 py-2  items-center hover:text-blue-500 transition-colors"
        >
          <FaUserEdit className="mr-2" /> Update Personal Info
        </NavLink>
      </Typography>
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="w-full font-medium "
      >
        <NavLink
          to="/update_address"
          className="flex text-white text-[14px] px-4 py-2  items-center hover:text-blue-500 transition-colors"
        >
          <FaMapMarkerAlt className="mr-2" /> Update Address
        </NavLink>
      </Typography>
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="w-full font-medium "
      >
        <NavLink
          to="/student_notice"
          className="flex text-white text-[14px] px-4 py-2  items-center hover:text-blue-500 transition-colors"
        >
          <FaBell className="mr-2" /> Notices
        </NavLink>
      </Typography>
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="w-full font-medium "
      >
        <NavLink
          to="/student_fees"
          className="flex text-white text-[14px] px-4 py-2  items-center hover:text-blue-500 transition-colors"
        >
          <FaMoneyBillWave className="mr-2" /> Fees
        </NavLink>
      </Typography>
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="w-full font-medium "
      >
        <NavLink
          to="/upload_docs"
          className="flex text-white text-[14px] px-4 py-2  items-center hover:text-blue-500 transition-colors"
        >
          <FaUpload className="mr-2" /> Upload Document
        </NavLink>
      </Typography>
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="w-full font-medium "
      >
        <NavLink
          to="/student_result"
          className="flex text-white text-[14px] px-4 py-2  items-center hover:text-blue-500 transition-colors"
        >
          <FaRegChartBar className="mr-2" /> Result
        </NavLink>
      </Typography>
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="w-full font-medium "
      >
        <NavLink
          to="/update_password"
          className="flex text-white text-[14px] px-4 py-2  items-center hover:text-blue-500 transition-colors"
        >
          <FaRegChartBar className="mr-2" /> Update Password
        </NavLink>
      </Typography>
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="w-full font-medium flex justify-center"
      >
        <Button
          onClick={logout}
          color="red"
          className="flex text-white text-[14px] px-4 py-2 p-2 items-center hover:text-blue-500 transition-colors"
        >
          <FaSignOutAlt className="mr-2" /> Logout
        </Button>
      </Typography>
    </ul>
  );
}

function Student_navbar() {
  const [openNav, setOpenNav] = React.useState(false);

  const handleWindowResize = () =>
    window.innerWidth >= 960 && setOpenNav(false);

  React.useEffect(() => {
    window.addEventListener("resize", handleWindowResize);

    return () => {
      window.removeEventListener("resize", handleWindowResize);
    };
  }, []);

  return (
    <Navbar className="md:w-fit bg-gray-900 text-white rounded-none md:col-span-2 p-0">
      <div className="flex md:flex-col items-center md:items-start justify-between text-white ">
        <IconButton
          variant="text"
          className=" h-6 w-6 text-inherit hover:bg-transparent focus:bg-transparent active:bg-transparent lg:hidden"
          ripple={false}
          onClick={() => setOpenNav(!openNav)}
        >
          {openNav ? (
            <XMarkIcon className="h-6 w-6" strokeWidth={2} />
          ) : (
            <Bars3Icon className="h-6 w-6" strokeWidth={2} />
          )}
        </IconButton>
        <Typography
          as="p"
          variant="p"
          className="mr-4 border-b p-3 w-full text-center text-black bg-yellow-900 text-xl font-semibold  cursor-pointer py-1.5"
        >
          <NavLink to="/student_panel">Student Panel</NavLink>
        </Typography>
        <div className="hidden lg:block">
          <NavList />
        </div>
      </div>
      <Collapse open={openNav}>
        <NavList />
      </Collapse>
    </Navbar>
  );
}

export default Student_navbar;

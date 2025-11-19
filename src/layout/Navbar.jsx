import React, { useEffect, useState } from "react";
import {
  Collapse,
  Typography,
  Button,
  IconButton,
  List,
  ListItem,
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
} from "@material-tailwind/react";
import {
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronUpIcon,
} from "@heroicons/react/24/outline";
import { NavLink, useNavigate } from "react-router-dom";

function NavListMenu() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [openNestedMenu, setopenNestedMenu] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <React.Fragment>
      <Menu
        open={isMenuOpen}
        handler={setIsMenuOpen}
        placement="bottom"
        allowHover={true}
      >
        <MenuHandler>
          <Typography as="div" variant="small" className="font-medium">
            <ListItem
              className="flex items-center gap-2 py-2 px-2 font-medium text-gray-900"
              selected={isMenuOpen || isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((cur) => !cur)}
            >
              About US
              <ChevronDownIcon
                strokeWidth={2.5}
                className={`hidden h-3 w-3 transition-transform lg:block ${
                  isMenuOpen ? "rotate-180" : ""
                }`}
              />
              <ChevronDownIcon
                strokeWidth={2.5}
                className={`block h-3 w-3 transition-transform lg:hidden ${
                  isMobileMenuOpen ? "rotate-180" : ""
                }`}
              />
            </ListItem>
          </Typography>
        </MenuHandler>
        <MenuList className="hidden rounded-xl lg:block">
          <NavLink to="/about">
            <MenuItem>About Babu Group Of Colleges</MenuItem>
          </NavLink>
          <NavLink to="/about-director">
            <MenuItem>About Director</MenuItem>
          </NavLink>
          {/* <NavLink to="/about-principal">
            <MenuItem>About Principal</MenuItem>
          </NavLink> */}
        </MenuList>
      </Menu>
      <div className="block lg:hidden">
        <Collapse open={isMobileMenuOpen}>
          <NavLink to="/about">
            <MenuItem>About Babu Group Of Colleges</MenuItem>
          </NavLink>
          <NavLink to="/about-director">
            <MenuItem>About Director</MenuItem>
          </NavLink>
          <NavLink to="/about-principal">
            <MenuItem>About Principal</MenuItem>
          </NavLink>
        </Collapse>
      </div>
    </React.Fragment>
  );
}
function NavListMenu2() {
  const [isMenuOpen3, setIsMenuOpen3] = React.useState(false);
  const [openNestedMenu3, setopenNestedMenu3] = React.useState(false);
  const [isMobileMenuOpen3, setIsMobileMenuOpen3] = React.useState(false);

  return (
    <React.Fragment>
      <Menu
        open={isMenuOpen3}
        handler={setIsMenuOpen3}
        placement="bottom"
        allowHover={true}
      >
        <MenuHandler>
          <Typography as="div" variant="small" className="font-medium">
            <ListItem
              className="flex items-center gap-2 py-2 px-2 font-medium text-gray-900"
              selected={isMenuOpen3 || isMobileMenuOpen3}
              onClick={() => setIsMobileMenuOpen3((cur) => !cur)}
            >
              Admission
              <ChevronDownIcon
                strokeWidth={2.5}
                className={`hidden h-3 w-3 transition-transform lg:block ${
                  isMenuOpen3 ? "rotate-180" : ""
                }`}
              />
              <ChevronDownIcon
                strokeWidth={2.5}
                className={`block h-3 w-3 transition-transform lg:hidden ${
                  isMobileMenuOpen3 ? "rotate-180" : ""
                }`}
              />
            </ListItem>
          </Typography>
        </MenuHandler>
        <MenuList className="hidden rounded-xl lg:block">
          <NavLink to="/about">
            <MenuItem>About Babu Group Of Colleges</MenuItem>
          </NavLink>
          <NavLink to="/about-director">
            <MenuItem>About Director</MenuItem>
          </NavLink>
          {/* <NavLink to="/about-principal">
            <MenuItem>About Principal</MenuItem>
          </NavLink> */}
        </MenuList>
      </Menu>
      <div className="block lg:hidden">
        <Collapse open={isMobileMenuOpen3}>
          <NavLink to="/about">
            <MenuItem>About Babu Group Of Colleges</MenuItem>
          </NavLink>
          <NavLink to="/about-director">
            <MenuItem>About Director</MenuItem>
          </NavLink>
          <NavLink to="/about-principal">
            <MenuItem>About Principal</MenuItem>
          </NavLink>
        </Collapse>
      </div>
    </React.Fragment>
  );
}
function NavListMenuAcademics() {
  const [isMenuOpen2, setIsMenuOpen2] = React.useState(false);
  const [openNestedMenu2, setopenNestedMenu2] = React.useState(false);
  const [isMobileMenuOpen2, setIsMobileMenuOpen2] = React.useState(false);

  return (
    <React.Fragment>
      <Menu
        open={isMenuOpen2}
        handler={setIsMenuOpen2}
        placement="bottom"
        allowHover={true}
      >
        <MenuHandler>
          <Typography as="div" variant="small" className="font-medium">
            <ListItem
              className="flex items-center gap-2 py-2 px-2 font-medium text-gray-900"
              selected={isMenuOpen2 || isMobileMenuOpen2}
              onClick={() => setIsMobileMenuOpen2((cur) => !cur)}
            >
              Academics
              <ChevronDownIcon
                strokeWidth={2.5}
                className={`hidden h-3 w-3 transition-transform lg:block ${
                  isMenuOpen2 ? "rotate-180" : ""
                }`}
              />
              <ChevronDownIcon
                strokeWidth={2.5}
                className={`block h-3 w-3 transition-transform lg:hidden ${
                  isMobileMenuOpen2 ? "rotate-180" : ""
                }`}
              />
            </ListItem>
          </Typography>
        </MenuHandler>
        <MenuList className="hidden rounded-xl lg:block">
          <Menu
            placement="right-start"
            allowHover
            offset={15}
            open={openNestedMenu2}
            handler={setopenNestedMenu2}
          >
            <MenuHandler className="flex items-center justify-between">
              <MenuItem>
                Courses
                <ChevronUpIcon
                  strokeWidth={2.5}
                  className={`h-3.5 w-3.5 transition-transform ${
                    isMenuOpen2 ? "rotate-90" : ""
                  }`}
                />
              </MenuItem>
            </MenuHandler>
            <MenuList className="rounded-xl">
              <MenuItem>Bachelor of Arts</MenuItem>
              <MenuItem>Bachelor of Science</MenuItem>
              <MenuItem>Bachelor of Science in Agriculture</MenuItem>
              <MenuItem>Master of Arts</MenuItem>
              <MenuItem>Master of Science</MenuItem>
              <MenuItem>Bachelor of Commerce</MenuItem>
              <MenuItem>Master of Commerce</MenuItem>
              <MenuItem>Bachelor of Computer Applications</MenuItem>
              <MenuItem>Bachelor of Business Administration</MenuItem>
              <MenuItem>Bachelor of Education</MenuItem>
              <MenuItem>Bachelor of Elementary Education</MenuItem>
              <MenuItem>Bachelor of Physical Education</MenuItem>
            </MenuList>
          </Menu>
          <NavLink to="/student_panel">
            <MenuItem>Student Panel</MenuItem>
          </NavLink>
          <NavLink to="/gallery">
            <MenuItem>Gallery</MenuItem>
          </NavLink>
        </MenuList>
      </Menu>
      <div className="block lg:hidden">
        <Collapse open={isMobileMenuOpen2}>
          <Menu
            placement="bottom"
            allowHover
            offset={6}
            open={openNestedMenu2}
            handler={setopenNestedMenu2}
          >
            <MenuHandler className="flex items-center justify-between">
              <MenuItem>
                Courses
                <ChevronUpIcon
                  strokeWidth={2.5}
                  className={`h-3.5 w-3.5 transition-transform ${
                    isMenuOpen2 ? "rotate-90" : ""
                  }`}
                />
              </MenuItem>
            </MenuHandler>
            <MenuList className="block rounded-xl lg:hidden">
              <MenuItem>Bachelor of Arts</MenuItem>
              <MenuItem>Bachelor of Science</MenuItem>
              <MenuItem>Bachelor of Science in Agriculture</MenuItem>
              <MenuItem>Master of Arts</MenuItem>
              <MenuItem>Master of Science</MenuItem>
              <MenuItem>Bachelor of Commerce</MenuItem>
              <MenuItem>Master of Commerce</MenuItem>
              <MenuItem>Bachelor of Computer Applications</MenuItem>
              <MenuItem>Bachelor of Business Administration</MenuItem>
              <MenuItem>Bachelor of Education</MenuItem>
              <MenuItem>Bachelor of Elementary Education</MenuItem>
              <MenuItem>Bachelor of Physical Education</MenuItem>
            </MenuList>
          </Menu>
          {/* <NavLink to="/student_panel">
            <MenuItem>Student Panel</MenuItem>
          </NavLink> */}
          <NavLink to="/gallery">
            <MenuItem className="flex items-center gap-2 py-2 px-2">
              Gallery
            </MenuItem>
          </NavLink>
        </Collapse>
      </div>
    </React.Fragment>
  );
}

function NavList() {
  return (
    <List className="  p-0 lg:mb-0 lg:mt-0 lg:flex-row lg:p-1">
      <Typography variant="small" color="blue-gray" className="font-medium">
        <NavLink to="/">
          <ListItem className="flex items-center gap-2 py-2 px-2">
            Home
          </ListItem>
        </NavLink>
      </Typography>
      <Typography variant="small" color="blue-gray" className="font-medium">
        <NavLink to="/institutes">
          <ListItem className="flex items-center gap-2 py-2 px-2">
            Our Institutes
          </ListItem>
        </NavLink>
      </Typography>

      <NavListMenu />
      <NavListMenuAcademics />
      {/* <NavListMenu2/> */}
      <Typography variant="small" color="blue-gray" className="font-medium">
        <NavLink to="/contact">
          <ListItem className="flex items-center gap-2 py-2 px-2">
            Contact
          </ListItem>
        </NavLink>
      </Typography>
      <Typography
        variant="small"
        color="blue-gray"
        className="font-medium underline"
      >
        <NavLink to="/notice">
          <ListItem className=" flex items-center gap-2 py-2 px-2">
            Notices
          </ListItem>
        </NavLink>
      </Typography>
      <Typography variant="small" color="blue-gray" className="font-medium ">
        <NavLink
          to={
            sessionStorage.getItem("token")
              ? "/basic_info"
              : "/application_login"
          }
        >
          <Button color="amber" className=" flex items-center gap-2 py-2 px-2">
            Application Form
          </Button>
        </NavLink>
      </Typography>
    </List>
  );
}

function Navbar() {
  const navigate = useNavigate();
  const [openNav, setOpenNav] = React.useState(false);

  const [isLogin, setIsLogin] = useState(false);

  useEffect(() => {
    window.addEventListener(
      "resize",
      () => window.innerWidth >= 960 && setOpenNav(false)
    );
    const token = window.localStorage.getItem("panelToken");
    if (token) {
      setIsLogin(true);
    } else {
      setIsLogin(false);
    }
  }, []);



  return (
    <div className="sticky top-0 z-[40] bg-white/[0.98]  shadow-md">
      <div className="mx-auto px-4  ">
        <div className="flex items-center justify-between text-blue-gray-900">
          <Typography
            as="h6"
            variant="h6"
            className="mr-4 cursor-pointer py-1.5 lg:ml-2 flex items-center gap-2  "
          >
            <NavLink
              to="/"
              className="flex items-center gap-2 font-bold md:text-xl"
            >
              <img
                className="md:w-[70px]  w-[50px]"
                src="/assets/img/logo/logo.png"
                alt
              />
              <div>
                <h1 className="">Babu Group of Institutions</h1>
                <p className="text-xs">Under the Aegis of Raja Rao Ram Bux Singh Shiksha Prasar Samiti</p>
              </div>
              
            </NavLink>
          </Typography>
          <div className="hidden lg:block">
            <NavList />
          </div>

          {isLogin ? (
            <div className="hidden gap-2 lg:flex">
              <NavLink to={"/student_panel"}>
                <Button className="p-2" size="sm" fullWidth>
                  Student Panel
                </Button>
              </NavLink>
            </div>
          ) : (
            <div className="hidden gap-2 lg:flex">
              <NavLink to={"/student_login"}>
                <Button className="p-2" size="sm" fullWidth>
                  Login To Student Panel
                </Button>
              </NavLink>
            </div>
          )}

          <IconButton
            variant="text"
            className="lg:hidden"
            onClick={() => setOpenNav(!openNav)}
          >
            {openNav ? (
              <XMarkIcon className="h-6 w-6" strokeWidth={2} />
            ) : (
              <Bars3Icon className="h-6 w-6" strokeWidth={2} />
            )}
          </IconButton>
        </div>
        <Collapse open={openNav}>
          <NavList />
          <div className="flex w-full flex-nowrap items-center gap-2 lg:hidden">
            <NavLink to={"/signup"}>
              <Button size="sm" fullWidth>
                Sign Up
              </Button>
            </NavLink>
            <NavLink to={"/login"}>
              <Button variant="outlined" size="sm" fullWidth>
                Log In
              </Button>
            </NavLink>
          </div>
        </Collapse>
      </div>
    </div>
  );
}

export default Navbar;

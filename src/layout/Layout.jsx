import React, { useEffect } from "react";
import NavBar from "./Navbar";
import Footer from "./Footer";
import Social from "./Social";
import { useLocation } from "react-router-dom";

function Layout({ children }) {
  const location = useLocation();
  // console.log(location);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <>
      {/* <Social/> */}
      <NavBar />
      {children}
      <Footer />
    </>
  );
}

export default Layout;

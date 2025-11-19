import React from "react";
import Layout from "../layout/Layout";
import Hero from "../component/hero/Hero";
import Director from "../component/home/Director";
import Institutes from "../component/home/Institutes";
import Notification from "../component/home/Notification";
import Feedback from "../component/home/Feedback";
import FandQ from "../component/home/FandQ";

function Home() {
  return (
    <Layout>
      <Hero/>
      <Director/>
      
      <Institutes/>
      <Notification/>
      {/* <Feedback/> */}
      {/* <FandQ/> */}
    </Layout>
  );
}

export default Home;

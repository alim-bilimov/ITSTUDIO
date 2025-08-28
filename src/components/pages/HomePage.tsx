"use client";
import React from "react";
import OurProjects from "./HomeSections/OurProjects";
import Hero from "./HomeSections/Hero";
import OurService from "./HomeSections/OurService";
import WhyUs from "./HomeSections/WhyUs";
import FAQ from "./HomeSections/FAQ";

export const HomePage = () => {
  return (
    <div>
      <Hero />
      <OurService />
      {/* <WhyUs />
      <OurProjects /> */}
      <FAQ/>
    </div>
  );
};

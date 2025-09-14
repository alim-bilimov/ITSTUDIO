"use client";
import React from "react";
import OurProjects from "./homeSections/OurProjects";
import Hero from "./homeSections/Hero";
import OurService from "./homeSections/OurService";
import WhyUs from "./homeSections/WhyUs";
import FAQ from "./homeSections/FAQ";

export const HomePage = () => {
  return (
    <div>
      <Hero />
      <OurService />
      <WhyUs />
      <OurProjects />
      <FAQ />
    </div>
  );
};

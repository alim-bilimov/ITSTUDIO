"use client";
import React from "react";
import OurService from "./homeSections/OurService";
import WhyUs from "./homeSections/WhyUs";
import Hero from "./homeSections/Hero";

export const HomePage = () => {
  return (
    <div>
      <Hero />
      <OurService />
      <WhyUs />
    </div>
  );
};

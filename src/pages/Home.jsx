import React from "react";
import Hero from "../components/Hero";
import FraturdSection from "../components/FraturdSection";
import { Banner } from "../components/Banner";
import Testimonial from "../components/Testimonial";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
    <Hero/>
    <FraturdSection/>
    <Banner/>
    <Testimonial/>
    <Newsletter/>
    
    </>
  );
}

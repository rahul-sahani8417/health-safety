import React from 'react';
import Hero from '../components/Hero';
import ValueStrip from '../components/ValueStrip';
import Categories from '../components/Categories';
import FunnelSteps from '../components/FunnelSteps';
import SafetyChallenge from '../components/SafetyChallenge';
import ProductShowcase from '../components/ProductShowcase';
import FreeCourse from '../components/FreeCourse';
import Testimonials from '../components/Testimonials';
import FinalCTA from '../components/FinalCTA';

import B2BSection from '../components/B2BSection';

const Home = () => {
  return (
    <>
      <Hero />
      <ValueStrip />
      <Categories />
      <FunnelSteps />
      <SafetyChallenge />
      <ProductShowcase />
      <FreeCourse />
      <B2BSection />
      <Testimonials />
      <FinalCTA />
    </>
  );
};

export default Home;

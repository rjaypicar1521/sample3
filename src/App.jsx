import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import WhyChooseUs from './components/WhyChooseUs';
import Facts from './components/Facts';
import Team from './components/Team';
import FAQ from './components/FAQ';
import Blog from './components/Blog';
import Testimonials from './components/Testimonials';
import Clients from './components/Clients';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans">
      <Header />
      <Hero />
      <About />
      <Services />
      <Projects />
      <WhyChooseUs />
      <Facts />
      <Team />
      <FAQ />
      <Blog />
      <Testimonials />
      <Clients />
      <Footer />
    </div>
  );
}

export default App;
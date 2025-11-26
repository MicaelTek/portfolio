import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Certificates from './components/Certificates';

function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <Experience />
      <Certificates />
    </Layout>
  );
}

export default App;

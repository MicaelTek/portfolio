import React from "react";
import Layout from "./components/Layout";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certificates from "./components/Certificates";
import Footer from "./components/Footer";
import { LanguageProvider } from "./contexts/LanguageContext";

function App() {
  return (
    <LanguageProvider>
      <Layout>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Certificates />
        <Footer />
      </Layout>
    </LanguageProvider>
  );
}

export default App;

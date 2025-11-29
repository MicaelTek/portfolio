import React, { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Layout from "./components/Layout";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Certificates from "./components/Certificates";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import { LanguageProvider } from "./contexts/LanguageContext";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Previne a rolagem da página enquanto a tela de carregamento estiver ativa
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isLoading]);

  return (
    <LanguageProvider>
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <Layout>
        <Hero isActive={!isLoading} />
        <About />
        <Experience />
        <Certificates />
        <Footer />
      </Layout>
    </LanguageProvider>
  );
}

export default App;

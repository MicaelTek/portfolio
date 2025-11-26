import React from 'react';
import { motion } from 'framer-motion';
import { FaUniversity, FaAws, FaCertificate } from 'react-icons/fa';

const certificates = [
  { title: "Ciênc. Comp.", issuer: "Universita University of University", icon: FaUniversity },
  { title: "AWS Solution Arc.", issuer: "AWS Certificad Request Program", icon: FaAws },
  { title: "Fullstack Dev", issuer: "Coursera", icon: FaCertificate },
  { title: "Ciênc. Comp.", issuer: "Universita University of University", icon: FaUniversity },
  { title: "AWS Solution Arc.", issuer: "AWS Certificad Request Program", icon: FaAws },
  { title: "Fullstack Dev", issuer: "Coursera", icon: FaCertificate },
  { title: "Ciênc. Comp.", issuer: "Universita University of University", icon: FaUniversity },
  { title: "AWS Solution Arc.", issuer: "AWS Certificad Request Program", icon: FaAws },
  { title: "Fullstack Dev", issuer: "Coursera", icon: FaCertificate },
];

const ChipCard = ({ title, issuer, Icon }) => (
  <div className="relative p-2">
    {/* Pins - Top/Bottom */}
    <div className="absolute top-0 left-4 right-4 h-1 flex justify-between">
      {[...Array(10)].map((_, i) => <div key={i} className="w-1 h-2 -mt-2 bg-current opacity-50"></div>)}
    </div>
    <div className="absolute bottom-0 left-4 right-4 h-1 flex justify-between">
      {[...Array(10)].map((_, i) => <div key={i} className="w-1 h-2 -mb-2 bg-current opacity-50"></div>)}
    </div>
    
    {/* Pins - Left/Right */}
    <div className="absolute left-0 top-4 bottom-4 w-1 flex flex-col justify-between">
      {[...Array(6)].map((_, i) => <div key={i} className="w-2 h-1 -ml-2 bg-current opacity-50"></div>)}
    </div>
    <div className="absolute right-0 top-4 bottom-4 w-1 flex flex-col justify-between">
      {[...Array(6)].map((_, i) => <div key={i} className="w-2 h-1 -mr-2 bg-current opacity-50"></div>)}
    </div>

    <div className="border-2 border-current rounded-lg p-6 flex flex-col items-center text-center bg-white dark:bg-black relative z-10 h-full justify-center hover:scale-105 transition-transform duration-300">
      <div className="absolute top-2 left-2 w-2 h-2 border border-current rounded-full"></div>
      <div className="absolute top-2 right-2 w-2 h-2 border border-current rounded-full"></div>
      <div className="absolute bottom-2 left-2 w-2 h-2 border border-current rounded-full"></div>
      <div className="absolute bottom-2 right-2 w-2 h-2 border border-current rounded-full"></div>
      
      <Icon className="text-4xl mb-4" />
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-xs font-mono opacity-70">{issuer}</p>
    </div>
  </div>
);

const Certificates = () => {
  return (
    <section className="py-20 min-h-screen">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-bold flex items-center justify-center gap-4">
          CERTIFICADOS <span className="text-gray-400 font-mono text-3xl">&lt;/&gt;</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {certificates.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <ChipCard {...cert} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;

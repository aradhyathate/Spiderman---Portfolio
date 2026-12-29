import React from "react";
import { Navbar, Hero, About, Skills, Experience, Projects, Contact } from "./spydy";

const App: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-white text-gray-900 overflow-x-hidden font-['Outfit',sans-serif]">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </div>
  );
};

export default App;

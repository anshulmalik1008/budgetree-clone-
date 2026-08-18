import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
import About from "./components/About";
import Brands from "./components/Brands";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar/>

      <div id="home">
        <Hero/>
      </div>
      
      <div id="stats">
      <Stats/>
      </div>

      <div id="services">
        
         <Services/>
      
      </div>

      <div id="about">
        <About/>
      </div>
      <Brands/>
      <Contact/>
      <Footer/>


      
    </>
   
    
  );
}


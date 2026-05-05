import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WorkExperience from "@/components/WorkExperience";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Expertise from "@/components/Expertise";
import Results from "@/components/Results";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WorkExperience />
        <Projects />
        <Certifications />
        <Expertise />
        <Results />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

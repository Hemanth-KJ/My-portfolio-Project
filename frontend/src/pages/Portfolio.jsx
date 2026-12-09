
import Home from "./Home";
import About from "./About";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";
import Resume from "./Resume";
import Contact from "./Contact";

function Portfolio() {
  return (
    <>
      <section id="home" data-scroll-section>
        <Home />
      </section>

      <section id="about" data-scroll-section>
        <About />
      </section>

      <section id="education" data-scroll-section>
        <Education />
      </section>

      <section id="skills" data-scroll-section>
        <Skills />
      </section>

      <section id="projects" data-scroll-section>
        <Projects />
      </section>

      <section id="resume" data-scroll-section>
        <Resume />
      </section>

      <section id="contact" data-scroll-section>
        <Contact />
      </section>
    </>
  );
}

export default Portfolio;

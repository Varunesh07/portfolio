import HeroActions from "../components/HeroActions";
import VenomButton from "../components/VenomButton";
import Image from "next/image";
import { name, email } from "../data/profile";
import { recent } from "../data/skills";
import Projects from "../components/Projects";
export default function Home() {
  return (
    <main id="content" className="fillHeight">
      <section className="HeroSection" id="top">
        <div>
          <span className="intro">Hi, my name is</span>
        </div>
        <div>
          <h1 className="big-heading">{name}.</h1>
        </div>
        <div>
          <p className="big-heading tagline">I build software systems.</p>
        </div>
        <div>
          <p>
            I’m a Software Systems student at PSG College of Technology
            interested in backend engineering, software architecture, and
            applied AI. I build reliable software for practical problems.
          </p>
        </div>
        <HeroActions />
      </section>
      <section id="about" className="AboutSection" data-reveal="">
        <h2 className="numbered-heading">About Me</h2>
        <div className="inner">
          <div className="Text">
            <p>
              Hello! I’m {name.split(" ")[0]}, a third-year Software Systems
              student at <em>PSG College of Technology</em>. I enjoy
              understanding how systems work beneath the surface, from
              authentication and database design to retrieval pipelines.
            </p>
            <p>
              My interests include backend engineering, software architecture,
              databases, and applied AI. I’ve explored geospatial search,
              agentic AI, graph neural networks, mobile development, and
              embedded systems through <a href="#work">my projects</a>.
            </p>
            <p>
              I like learning a technology by building a complete application
              and seeing how the pieces fit together.
            </p>
            <p>Here are a few technologies I’ve been working with recently:</p>
            <ul className="skills-list">
              {recent.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="Pic">
            <div className="wrapper">
              <Image
                className="img"
                src="/images/varun.jpg"
                alt={"Portrait of " + name}
                width={413}
                height={531}
                sizes="(max-width:480px) 65vw, 300px"
              />
            </div>
          </div>
        </div>
      </section>
      <Projects />
      <section id="contact" className="ContactSection" data-reveal="">
        <h2 className="numbered-heading contact-label">What’s Next?</h2>
        <h3 className="title">Get In Touch</h3>
        <p>
          I’m currently looking for software engineering internship
          opportunities from May to December 2027. If you’d like to discuss an
          opportunity, a project, or simply get in touch, feel free to reach
          out.
        </p>
        <VenomButton href={"mailto:" + email}>Say Hello</VenomButton>
      </section>
      <footer className="site-footer">
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}

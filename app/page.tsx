import HeroScene from "@/components/hero-scene";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Braces,
  Check,
  Code2,
  Layers3,
  Lightbulb,
  Network,
  Workflow,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Digital experiences",
    description:
      "Websites and applications that make your business easier to understand, use, and choose.",
    tags: ["Web development", "Product interfaces", "E-commerce"],
  },
  {
    number: "02",
    icon: Workflow,
    title: "Business automation",
    description:
      "We connect the moving parts of your business and reduce the manual work slowing your team down.",
    tags: ["Workflow automation", "CRM integration", "Process design"],
  },
  {
    number: "03",
    icon: Network,
    title: "Software & systems",
    description:
      "Reliable digital foundations designed around the way your people and customers actually work.",
    tags: ["Backend systems", "APIs", "Database architecture"],
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "Technology direction",
    description:
      "Clear technical thinking that helps you make confident decisions before investing in a build.",
    tags: ["Product strategy", "Technical consulting", "UI/UX direction"],
  },
];

const steps = [
  ["01", "Listen first", "We learn about your business, your people, and the problem behind the brief."],
  ["02", "Find the signal", "We turn what we learn into a clear direction, priorities, and a practical plan."],
  ["03", "Make it real", "We design, engineer, and test a solution with care at every layer."],
  ["04", "Move forward", "We launch, learn from real use, and keep improving what matters."],
];

const technologies = [
  "Next.js", "React", "TypeScript", "Node.js", "Express",
  "Three.js", "MongoDB", "PostgreSQL", "REST APIs", "Cloud platforms",
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#" aria-label="MOORE-TECH home">
          <span className="brand-mark">M<span>.</span></span>
          <span>MOORE<span className="brand-dash">—</span>TECH</span>
        </a>
        <div className="nav-links">
          <a href="#story">Our story</a>
          <a href="#solutions">Solutions</a>
          <a href="#approach">Approach</a>
          <a href="#founder">Founder</a>
        </div>
        <a className="nav-cta" href="#contact">Start a conversation <ArrowUpRight size={15} /></a>
      </nav>

      <section className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> TECHNOLOGY WITH INTENTION</div>
          <h1>Good ideas<br />deserve to <span className="accent-word">move.</span></h1>
          <p className="hero-lede">
            We turn ambitious ideas into thoughtful digital products,
            connected systems, and experiences built for what comes next.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#solutions">Explore what we do <ArrowRight size={17} /></a>
            <a className="text-link" href="#story">Discover our story <ArrowDown size={15} /></a>
          </div>
          <div className="hero-footnote"><span className="line" /> INDEPENDENT THINKING. ENGINEERED FOR IMPACT.</div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-label label-top">IDEAS IN MOTION <span>↗</span></div>
          <HeroScene />
          <div className="visual-coordinate">06° 27' N&nbsp; / &nbsp;03° 24' E</div>
          <div className="visual-caption"><span className="caption-dot" /> THE NEXT VERSION STARTS HERE</div>
        </div>
        <div className="hero-index">01 / 04</div>
      </section>

      <section className="story-section" id="story">
        <div className="shell story-grid">
          <div className="section-kicker"><span>01</span> THE REASON WE EXIST</div>
          <div className="story-content">
            <p className="overline">EVERY BUSINESS HAS A NEXT CHAPTER.</p>
            <h2>But getting there shouldn’t feel <span className="muted-word">complicated.</span></h2>
            <div className="story-bottom">
              <p>
                The right technology can make a good idea clearer, a hard process
                simpler, and a growing business more capable. But technology only
                matters when it solves something real.
              </p>
              <p>
                That is where we begin. Not with a template or a trend—with a
                conversation about where you are, what is holding you back, and
                what moving forward could look like.
              </p>
            </div>
            <div className="story-signature"><span className="signature-line" /> LESS FRICTION. MORE POSSIBILITY.</div>
          </div>
        </div>
      </section>

      <section className="solutions-section shell" id="solutions">
        <div className="section-heading">
          <div>
            <div className="section-kicker"><span>02</span> WHAT WE BRING TO THE TABLE</div>
            <h2>Make technology<br /><span className="muted-word">work for you.</span></h2>
          </div>
          <p>From the first sketch to the systems behind the screen, we bring the right thinking and engineering together.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.number}>
                <div className="service-top"><span>{service.number} / SOLUTION</span><Icon size={22} strokeWidth={1.4} /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="tag-list">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className="service-arrow"><ArrowUpRight size={18} /></div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="manifesto">
        <div className="shell manifesto-inner">
          <div className="manifesto-symbol"><Blocks size={32} strokeWidth={1.1} /></div>
          <p className="overline">OUR POINT OF VIEW</p>
          <h2>Technology should<br />open doors, <span>not add walls.</span></h2>
          <p className="manifesto-note">We believe the best solutions feel simple on the surface because someone cared about the complexity underneath.</p>
        </div>
      </section>

      <section className="approach-section shell" id="approach">
        <div className="section-heading approach-heading">
          <div>
            <div className="section-kicker"><span>03</span> HOW WE MAKE IT HAPPEN</div>
            <h2>Thoughtful by design.<br /><span className="muted-word">Intentional at every step.</span></h2>
          </div>
          <p>A good outcome is rarely an accident. It comes from asking better questions, making clear decisions, and staying close to the details.</p>
        </div>
        <div className="steps-list">
          {steps.map(([number, title, description]) => (
            <div className="step-row" key={number}>
              <span className="step-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <Check className="step-check" size={18} />
            </div>
          ))}
        </div>
      </section>

      <section className="stack-section">
        <div className="shell stack-inner">
          <div className="section-kicker"><span>04</span> THE TOOLS BEHIND THE THINKING</div>
          <div className="stack-grid">
            <div>
              <h2>Built on a foundation<br />that can <span className="accent-word">grow.</span></h2>
              <p>We choose technology for the job it needs to do—balancing performance, maintainability, and the room your idea needs to evolve.</p>
            </div>
            <div className="tech-cloud">
              {technologies.map((tech) => <span key={tech}><Braces size={13} />{tech}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="founder-section shell" id="founder">
        <div className="founder-visual">
          <div className="founder-monogram">E<span>.</span>O</div>
          <div className="founder-visual-caption">THE PERSON BEHIND THE PROCESS</div>
        </div>
        <div className="founder-copy">
          <div className="section-kicker"><span>05</span> A HUMAN BEHIND THE TECHNOLOGY</div>
          <p className="overline">FOUNDER & LEAD SOFTWARE ENGINEER</p>
          <h2>Built with curiosity.<br /><span className="muted-word">Led by purpose.</span></h2>
          <p>
            I’m Emmanuel Ose. I started MOORE-TECH around a simple belief:
            technology should help people do meaningful things better.
          </p>
          <p>
            I bring a full-stack engineering perspective to the work—from
            thoughtful interfaces to the backend systems and integrations that
            make them useful. And I believe the best work starts by listening.
          </p>
          <a className="text-link founder-link" href="https://www.linkedin.com/in/emma-ose-43ab84385/" target="_blank" rel="noreferrer">Connect with Emmanuel <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="shell contact-inner">
          <div className="section-kicker"><span>06</span> YOUR NEXT CHAPTER</div>
          <p className="overline">HAVE AN IDEA, A CHALLENGE, OR A SYSTEM TO IMPROVE?</p>
          <h2>Let’s make<br />something <span>matter.</span></h2>
          <p className="contact-description">Tell us what you’re working on. We’ll bring curiosity, clear thinking, and the engineering to help move it forward.</p>
          <a className="button button-primary contact-button" href="mailto:hello@mooretech.dev?subject=Let%27s%20build%20something%20meaningful">Start a conversation <ArrowUpRight size={17} /></a>
          <div className="contact-bottom"><span>LAGOS, NIGERIA · WORKING EVERYWHERE</span><span>GOOD THINGS ARE BUILT TOGETHER.</span></div>
        </div>
      </section>

      <footer className="footer shell">
        <a className="brand" href="#"><span className="brand-mark">M<span>.</span></span><span>MOORE<span className="brand-dash">—</span>TECH</span></a>
        <span>© {new Date().getFullYear()} MOORE-TECH. BUILT FOR WHAT’S NEXT.</span>
        <a href="#top" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
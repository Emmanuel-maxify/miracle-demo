import React, { useEffect, useRef, useState } from "react";
import { me, services, projects, booksText, reviews, intro, about } from "./content";
import photo from "./img/hero.webp";
import flyers from "./img/flyers.webp";
import books from "./img/books.webp";
import person from "./img/person.webp";
import handshake from "./img/handshake.webp";

const NAV = ["home", "about", "services", "projects", "reviews", "contact"];
const DARK = ["services"];

const ICONS = {
  facebook: <path fill="currentColor" d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V10H7.8v3h2.7v8z" />,
  instagram: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r=".6" /></g>,
  tiktok: <path fill="currentColor" d="M14 3h3c.3 2.2 1.700 3.600 4 3.900v3c-1.500 0-2.800-.500-4-1.300V15a6 6 0 1 1-6-6h.700v3.100A3 3 0 1 0 14 15z" />,
  linkedin: <path fill="currentColor" d="M4 9h3.500v11H4zM5.750 3.700a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.300v1.600c.600-1 1.800-1.900 3.500-1.900 2.700 0 3.700 1.700 3.700 4.500V20H17v-6c0-1.400-.300-2.400-1.600-2.400-1.500 0-1.900 1.100-1.900 2.500V20H10z" />,
};

function R({ from = "up", delay = 0, className = "", children }) {
  return <div className={`r ${from} ${className}`} style={{ "--d": `${delay}ms` }}>{children}</div>;
}

function Zoomable({ src, alt, open }) {
  return <button className="zoom" onClick={() => open({ src, alt })}><img src={src} alt={alt} /></button>;
}

export default function App() {
  const [active, setActive] = useState("home");
  const [zoom, setZoom] = useState(null);
  const [menu, setMenu] = useState(false);
  const [big, setBig] = useState(false);
  const bar = useRef(null);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12 });
    document.querySelectorAll(".r").forEach((el) => seen.observe(el));

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.current.style.transform = `scaleX(${max ? scrollY / max : 0})`;
      let current = "home";
      document.querySelectorAll("[data-nav]").forEach((s) => {
        const box = s.getBoundingClientRect();
        if (box.top <= innerHeight * 0.4) current = s.dataset.nav;
        const p = (box.top + box.height / 2 - innerHeight / 2) / innerHeight;
        s.style.setProperty("--p", Math.max(-1.5, Math.min(1.5, p)).toFixed(3));
      });
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    const esc = (e) => { if (e.key === "Escape") { setZoom(null); setMenu(false); } };
    addEventListener("keydown", esc);
    return () => {
      seen.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      removeEventListener("keydown", esc);
    };
  }, []);

  const go = (id) => { setMenu(false); document.getElementById(id).scrollIntoView({ behavior: "smooth" }); };

  // lock the page behind the full-screen viewer
  useEffect(() => {
    document.documentElement.style.overflow = zoom ? "hidden" : "";
    setBig(false);
  }, [zoom]);
  return (
    <>
      <nav className={`${DARK.includes(active) ? "on-dark" : ""} ${menu ? "open" : ""}`}>
        <div ref={bar} className="progress" />
        <span className="brand">{me.handle}</span>
        <button className="burger" aria-expanded={menu} aria-label="Menu" onClick={() => setMenu(!menu)}><i /><i /><i /></button>
        <div className="links">
          {NAV.map((n) => <button key={n} aria-current={active === n} onClick={() => go(n)}>{n}</button>)}
        </div>
      </nav>

      <main>
        <section id="home" data-nav="home" className="cream full hero">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <h1 className="ink"><R from="left"><span>My Design</span></R><R from="left" delay={140}>PORT</R><R from="left" delay={260}>FOLIO</R></h1>
              <R delay={380}><p className="intro">{intro}</p></R>
            </div>
            <div className="hero-photo">
              <div className="bars" aria-hidden="true"><i /><i /><i /></div>
              <R delay={250}><img src={photo} alt={me.name} /></R>
            </div>
          </div>
        </section>

        <section id="about" data-nav="about" className="cream full about">
          <div className="wrap about-grid">
            <div className="about-text">
              <R from="left"><h2 className="ink">About Me</h2></R>
              {about.map((t, i) => <R key={i} delay={150 + i * 150}><p>{t}</p></R>)}
              <R from="zoom" delay={450}><button className="work" onClick={() => go("contact")}>Open for Work</button></R>
              <R delay={550}><div className="stat"><b>100+</b><span>Completed Projects</span></div></R>
            </div>
            <R from="right" delay={200} className="about-photo"><img src={photo} alt={me.name} /></R>
          </div>
        </section>

        <section id="services" data-nav="services" className="wine full">
          <div className="wrap services">
            <R from="left"><h2>My Services</h2></R>
            <ul>
              {services.map((s, i) => (
                <li key={s.title} style={{ "--c": s.color }}>
                  <R from="right" delay={i * 180}><h3>{s.title}</h3><p>{s.text}</p></R>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="projects" data-nav="projects" className="gold full">
          <div className="wrap recent">
            <div>
              <R from="left"><p className="tag arrow">Some of my</p></R>
              <R delay={150}><h2 className="light">Recent<br />Projects</h2></R>
            </div>
            <R from="spin" delay={250}><img className="flyers" src={flyers} alt="Three flyer mockups in blue, yellow and pink" /></R>
          </div>
        </section>

        <div data-nav="projects" className="cream">
          {projects.map((p, i) => (
            <section key={p.client} className="project">
              <div className="wrap showcase">
                <R from={i % 2 ? "right" : "left"}><h3><span>{p.client}</span>Social Media Designs</h3></R>
                <R from="zoom" delay={120}><Zoomable open={setZoom} src={p.img} alt={`${p.client} social media designs`} /></R>
              </div>
            </section>
          ))}
          <section className="project">
            <div className="wrap showcase">
              <R from="right"><h3><span>Learning Resources</span>Workbook, Playbook &amp; Guide</h3></R>
              <R from="zoom" delay={120}>
                <div className="frame"><Zoomable open={setZoom} src={books} alt="Purpose-Driven Children, The Curious Reader's Playbook and Productivity Made Easy book covers" /><p>{booksText}</p></div>
              </R>
            </div>
          </section>
        </div>

        <section id="reviews" data-nav="reviews" className="cream full">
          <div className="wrap reviews">
            <R from="left"><h2 className="ink">Clients<br />Reviews <span className="stars" aria-label="five stars">
              {[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ "--i": i }}>★</i>)}</span></h2></R>
            <div className="chats">
              {reviews.map((r, i) => (
                <R key={r.alt} from={i % 2 ? "right" : "left"} delay={(i % 2) * 150}><Zoomable open={setZoom} src={r.img} alt={r.alt} /></R>
              ))}
              <R from="spin"><div className="thumb">👍</div></R>
            </div>
          </div>
        </section>

        <section id="contact" data-nav="contact" className="cream full">
          <div className="wrap contact">
            <div>
              <R><h2 className="ink">Contact Me</h2></R>
              <R delay={150}><div className="socials">
                {Object.entries(me.socials).map(([k, url]) => {
                  const Tag = url ? "a" : "span";
                  return <Tag key={k} href={url || undefined} aria-label={k}><svg viewBox="0 0 24 24">{ICONS[k]}</svg></Tag>;
                })}
              </div></R>
              <R delay={250}><h3>{me.name}</h3></R>
              <R delay={350}>{me.phones.map((p) => <a className="phone" key={p} href={`tel:${p.replace(/\s/g, "")}`}><span>☎</span> {p}</a>)}</R>
            </div>
            <R from="right" delay={200}><img className="person" src={person} alt="Silhouette of a woman working on a laptop at a desk" /></R>
          </div>
        </section>

        <section data-nav="contact" className="cream full end">
          <div className="wrap center">
            <R from="zoom"><h2 className="lets">Let's Work<br /><strong>Together</strong></h2></R>
            <R delay={150}><p>Let's create designs that make your brand stand out and connect with the right audience.</p></R>
            <R from="spin" delay={250}><img className="shake" src={handshake} alt="Handshake" /></R>
            <R delay={350}><small>{me.name} | {me.role}</small></R>
          </div>
        </section>
      </main>

      <footer><span>{me.year} Portfolio</span><i /><span>{me.role}</span><i /><span>{me.handle}</span><i /><span>Created by <a href="https://mirellix.vercel.app" target="_blank" rel="noreferrer" style={{ color: "inherit" }}>Mirellix</a></span></footer>

      {zoom && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setZoom(null)}>
          <div className={`pan ${big ? "big" : ""}`}>
            <img src={zoom.src} alt={zoom.alt} onClick={(e) => { e.stopPropagation(); setBig(!big); }} />
          </div>
          <p className="hint">Tap the picture to {big ? "shrink" : "enlarge"}</p>
          <button autoFocus aria-label="Close">×</button>
        </div>
      )}
    </>
  );
}

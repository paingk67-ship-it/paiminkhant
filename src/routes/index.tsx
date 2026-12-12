import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Download, Github, Linkedin, Mail, Menu, X, Network, ShieldCheck, Workflow, Globe2, Router, Cable, MoveRight, Check, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { Topology } from "@/components/portfolio/Topology";
import { profile, projects, languages } from "@/data/portfolio";
import cover from "@/assets/network-room.png.asset.json";
import portrait from "@/assets/ko-paing-portrait.jpg.asset.json";

const title = "KO Paing — Aspiring Network Engineer | Paing Min Khant";
const description = "Explore Paing Min Khant’s hands-on Cisco networking practice, infrastructure project, and journey toward a Network Engineer role.";
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});
const navigation = [{ id: "home", label: "Home" }, { id: "about", label: "About" }, { id: "expertise", label: "Expertise" }, { id: "projects", label: "Projects" }, { id: "contact", label: "Contact" }];
const pillars = [
  { number: "01", icon: Network, title: "Cisco Networking & Infrastructure", copy: "Network design, device configuration, and topology planning through hands-on practice with Cisco technologies and simulation tools.", level: "HANDS-ON PRACTICE" },
  { number: "02", icon: ShieldCheck, title: "Network Security & Troubleshooting", copy: "Foundational security knowledge, systematic troubleshooting, and a focus on strengthening network reliability and protection.", level: "FOUNDATIONAL KNOWLEDGE" },
  { number: "03", icon: Workflow, title: "Network Automation & Cloud", copy: "Developing familiarity with automation concepts and cloud networking to understand how modern infrastructure can be managed efficiently.", level: "CURRENTLY DEVELOPING" },
];
function Brand() { return <span className="brand"><span className="brand-mark"><Network size={27} strokeWidth={1.6} /></span><span>KO Paing<span className="brand-dot">.</span></span></span>; }
function CvButton() { return <div className="cv-group">{profile.cvUrl ? <Button asChild variant="portfolio" className="hero-button"><a href={profile.cvUrl} download="Pai_Min_Khant_CV.pdf"><Download />Download My CV</a></Button> : <Button disabled variant="portfolio" className="hero-button"><Download />Download My CV</Button>}{!profile.cvUrl && <span className="cv-caption">CV coming soon</span>}</div>; }
function Social({ type }: { type: "github" | "linkedin" }) {
  const url = type === "github" ? profile.githubUrl : profile.linkedinUrl;
  const Icon = type === "github" ? Github : Linkedin;
  const label = type === "github" ? "GitHub" : "LinkedIn";
  return url ? <a href={url} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="social-live" aria-label={`Open my ${label} profile`}><span className="live-dot" /><Icon size={14} />{label}<ArrowUpRight size={12} /></a> : <span className="unavailable-social" title={`${label} profile not provided`}><Icon size={14} />{label}<span className="sr-only"> — profile not provided</span></span>;
}
function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id); }, { rootMargin: "-15% 0px -55% 0px" });
    for (const item of navigation) { const section = document.getElementById(item.id); if (section) observer.observe(section); }
    return () => observer.disconnect();
  }, []);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="page-width header-inner">
      <a href="#home" aria-label="KO Paing home"><Brand /></a>
      <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.id} href={`#${item.id}`} className={active === item.id ? "active" : ""} aria-current={active === item.id ? "location" : undefined}>{item.label}</a>)}</nav>
      <Button asChild variant="portfolio" className="header-contact"><a href="#contact">Let’s connect<ArrowUpRight /></a></Button>
      <Button variant="ghost" size="icon" className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen ? <X /> : <Menu />}</Button>
    </div>{menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navigation.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav>}</header>
    <main id="main">
      <section id="home" className="hero" aria-labelledby="hero-name">
        <img className="hero-image" src={cover.url} alt="An empty network server room with detailed racks and subtle blue lighting" fetchPriority="high" />
        <div className="page-width hero-inner">
          <figure className="hero-portrait"><span className="portrait-frame"><img src={portrait.url} alt="Portrait of Paing Min Khant (KO Paing)" /></span><figcaption><span className="status-dot" />PAING MIN KHANT · ASPIRING NETWORK ENGINEER</figcaption></figure>
          <p className="eyebrow">Aspiring Network Engineer · Cisco & Infrastructure</p>
          <h1 id="hero-name">KO Paing<span className="brand-dot">.</span></h1>
          <h2>Building networks that<br className="hidden sm:block" /> keep the world <span>connected.</span></h2>
          <p className="hero-copy">I’m Paing Min Khant, an aspiring Network Engineer focused on Cisco networking, network infrastructure, and foundational security. Building practical skills for reliable, secure, and scalable networks.</p>
          <div className="hero-actions"><Button asChild className="hero-button"><a href="#contact">Contact Me<ArrowUpRight /></a></Button><CvButton /></div>
          <div className="hero-socials"><a href="#projects">View projects<MoveRight size={13} /></a><span className="divider" /><Social type="github" /><Social type="linkedin" /></div>
        </div>
        <span className="hero-side-note">CONNECTING PEOPLE. SYSTEMS. POSSIBILITIES.</span>
        <div className="hero-bottom"><div className="page-width flex items-center justify-between gap-4"><span className="available"><span className="status-dot" />Open to Network Engineer opportunities</span><a href="#about" className="scroll-link">SCROLL TO EXPLORE<ArrowDown size={15} /></a></div></div>
      </section>
      <div className="skills-strip"><div className="page-width skills-inner">
        {[{ icon: Router, name: "Cisco Networking", sub: "Hands-on practice" }, { icon: Network, name: "Network Infrastructure", sub: "Design & configuration" }, { icon: ShieldCheck, name: "Network Security", sub: "Foundational knowledge" }, { icon: Workflow, name: "Automation & Cloud", sub: "Developing skills" }].map(skill => <div className="skill-item" key={skill.name}><skill.icon size={23} strokeWidth={1.5} /><div><strong>{skill.name}</strong><small>{skill.sub}</small></div></div>)}
      </div></div>
      <section id="about" className="section"><div className="page-width mission-layout">
        <div><p className="eyebrow">01 / The mission</p><h2 className="section-heading">Reliable networks create<br className="hidden lg:block" /> room for growth.</h2><p className="section-copy">My mission is to help businesses build more secure networks, solve complex connectivity problems, and design dependable infrastructure that supports their growth.</p><p className="section-copy mt-4">I’m working toward this through hands-on practice, continuous learning, and thoughtful engineering.</p><a className="inline-link" href="#story">The story behind the ambition<ArrowUpRight size={15} /></a></div>
        <Topology />
      </div></section>
      <section id="expertise" className="section"><div className="page-width">
        <div className="section-topline"><div><p className="eyebrow">02 / My foundations</p><h2 className="section-heading">A connected skill set.</h2></div><p className="section-copy">Built through curiosity. Strengthened through practice. Always evolving.</p></div>
        <div className="pillars">{pillars.map(pillar => <article key={pillar.number} className="pillar"><span className="pillar-number">{pillar.number}</span><pillar.icon className="pillar-icon" size={32} strokeWidth={1.4} /><h3>{pillar.title}</h3><p>{pillar.copy}</p><span className="small-tag"><span className="size-1 rounded-full bg-primary" />{pillar.level}</span></article>)}</div>
        <div className="languages-panel">
          <p className="languages-title"><Languages size={14} strokeWidth={1.6} />LANGUAGES</p>
          <div className="languages-list">{languages.map(language => <div className="language-item" key={language.name}><div className="language-name"><strong>{language.name}</strong><small>{language.level}</small></div><span className="language-bar" aria-hidden="true"><i style={{ width: `${Math.round(language.proficiency * 100)}%` }} /></span></div>)}</div>
        </div>
      </div></section>
      <section id="story" className="section story-section"><div className="page-width story-layout">
        <div><p className="eyebrow">03 / Behind the networks</p><h2 className="section-heading">A question that<br />connected my world.</h2><blockquote className="story-quote">“How can people communicate from one end of the world to the other without being physically connected?”</blockquote></div>
        <div className="story-text"><p className="section-copy">It started with a simple childhood question. That curiosity grew into a passion for understanding the technology behind global connectivity—and the invisible infrastructure that makes it possible.</p><p className="section-copy">Through my ICT education, I’ve explored networking, Cisco technologies, enterprise tools, and the foundations of network security. I’ve also practiced designing a large-scale network infrastructure in Cisco Packet Tracer.</p><p className="section-copy">Now, I’m ready to grow as a Network Engineer: to keep learning, contribute thoughtfully, and help build dependable networks.</p><div className="story-signature"><span className="signature-mark">PK</span><div><strong>Paing Min Khant</strong><small>Curious by nature. Connected by purpose.</small></div></div></div>
      </div></section>
      <section id="projects" className="section"><div className="page-width">
        <div className="section-topline"><div><p className="eyebrow">04 / Practice into possibility</p><h2 className="section-heading">Featured work & learning.</h2></div><span className="small-tag">HANDS-ON NETWORKING</span></div>
        <div className="project-stack">{projects.map(project => <article className="project-layout" key={project.id}><div className="project-visual">{project.image ? <img src={project.image} alt={`${project.title} project view`} loading="lazy" /> : <Topology compact />}</div><div className="project-content"><p className="project-category">{project.category}</p><h3>{project.title}</h3><p>{project.summary}</p>{project.technologies.length > 0 && <div className="project-tags mt-5">{project.technologies.map(technology => <span className="small-tag" key={technology}>{technology}</span>)}</div>}<div className="project-actions">{project.demoUrl ? <Button asChild variant="portfolio" className="project-action"><a href={project.demoUrl} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer"><Globe2 />Open live demo<ArrowUpRight /></a></Button> : <Button asChild variant="portfolio" className="project-action"><a href={project.githubUrl ?? profile.githubUrl ?? "#projects"} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer"><Github />Explore project on GitHub<ArrowUpRight /></a></Button>}<Dialog><DialogTrigger asChild><Button variant="ghost" className="project-action">Project details</Button></DialogTrigger><DialogContent className="project-dialog"><DialogTitle>{project.title}</DialogTitle><DialogDescription>{project.summary}</DialogDescription>{project.image && <img src={project.image} alt={`${project.title} project view`} />}{project.details ? <p className="section-copy">{project.details}</p> : <><h3>Project details awaiting owner input</h3><ul><li>What the project does and the goal behind it</li><li>Tools and technologies used</li><li>Design decisions and challenges</li><li>Lessons learned</li><li>Repository or documentation link</li></ul>{!project.image && <p className="project-footnote">The illustration shown on this page is conceptual, not the actual project topology.</p>}</>}{project.githubUrl && <Button asChild variant="portfolio"><a href={project.githubUrl} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer"><Github />View repository</a></Button>}{project.demoUrl && <Button asChild><a href={project.demoUrl} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">View demo<ArrowUpRight /></a></Button>}</DialogContent></Dialog></div>{project.image ? <span className="project-footnote">Screenshot taken from the live demo.</span> : <span className="project-footnote">The illustration shown here is conceptual, not the actual project topology.</span>}</div></article>)}</div>
        <div className="growth-list">{[{ icon: Cable, title: "Network infrastructure", copy: "Practice designing organized, scalable network topologies." }, { icon: ShieldCheck, title: "Secure connectivity", copy: "Apply foundational security principles and troubleshooting methods." }, { icon: Globe2, title: "Continuous growth", copy: "Develop automation and cloud networking skills." }].map(item => <div className="growth-item" key={item.title}><item.icon size={21} strokeWidth={1.5} /><div><h3>{item.title}</h3><p>{item.copy}</p></div></div>)}</div>
      </div></section>
      <div className="opportunity-band"><div className="page-width opportunity-inner"><p className="available"><span className="status-dot" />Open to Network Engineer opportunities.</p><a href="#contact" className="inline-link">Let’s talk about what’s next<ArrowUpRight size={15} /></a></div></div>
      <section id="contact" className="section"><div className="page-width contact-layout">
        <div><p className="eyebrow">05 / The next connection</p><h2 className="section-heading">Let’s build better-connected systems.</h2><p className="section-copy">I’m looking for a Network Engineer role where I can contribute, learn from experienced teams, and help build reliable infrastructure.</p><div className="contact-links">{profile.email ? <a href={`mailto:${profile.email}`}><Mail size={17} />{profile.email}</a> : <span><Mail size={17} />Email address awaiting setup</span>}<Social type="linkedin" /><a href="#projects"><Network size={17} />View projects<ArrowUpRight size={13} /></a></div><div className="mt-7"><CvButton /></div></div>
        <ContactForm />
      </div></section>
    </main>
    <footer className="site-footer"><div className="page-width"><div className="footer-main"><div className="footer-identity"><a href="#home" aria-label="KO Paing home"><Brand /></a><p>Paing Min Khant · Aspiring Network Engineer</p></div><div className="footer-right"><Social type="github" /><Social type="linkedin" /><a href="#home" className="back-top">Back to top<ArrowUp size={14} /></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} KO Paing. All rights reserved.</span><span>Connecting people, systems, and possibilities.</span></div></div></footer>
  </>;
}

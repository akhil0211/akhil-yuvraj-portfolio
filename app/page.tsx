import Image from "next/image";
import {
  ArrowDownRight, ArrowUpRight, Award, BarChart3, BriefcaseBusiness,
  ChartNoAxesCombined, Download, ExternalLink, GraduationCap, Mail,
  MapPin, Menu, Microscope, Phone, Sparkles, TrendingUp, Users
} from "lucide-react";

const linkedin = "https://www.linkedin.com/in/akhil-yuvraj-86002b430";
const email = "akhilyuvraj11aug@gmail.com";
const assetBase = process.env.NODE_ENV === "production" ? "/akhil-yuvraj-portfolio" : "";

const courses = [
  "Understanding Capital Markets",
  "Financial Portfolio Management Fundamentals",
  "Equity, Foreign Exchange (FX), and Rate Futures",
  "A Guide to Understanding Financial Statements",
  "Forecasting Using Financial Statements",
  "Financial Accounting Foundations",
  "Understanding Financial Ratios",
  "Measuring Business Performance",
  "Presenting Financial Information",
  "Excel for Finance: Three-Statement Operating Model",
  "Excel: Financial Functions in Depth",
  "Excel: Scenario Planning and Analysis",
  "Microsoft Excel to Power BI",
  "Creating Interactive Tableau Dashboards"
];

const eyCourses = [
  "AI in Spreadsheets", "AI for Productivity", "AI for Career Readiness",
  "Prompt Engineering for Study and Work", "Agentic AI",
  "Responsible AI and Ethics", "AI Literacy Essentials",
  "AI Powered Cybersecurity", "AI in Creativity",
  "Design Thinking & UX/UI Fundamentals", "Information & Media Literacy"
];

function SectionTitle({ eyebrow, title, number }: { eyebrow: string; title: string; number: string }) {
  return (
    <div className="section-title">
      <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
      <span className="section-number">{number}</span>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home">AY<span>.</span></a>
        <nav>
          <a href="#about">About</a><a href="#experience">Work</a><a href="#research">Research</a>
          <a href="#certifications">Certifications</a><a href="#achievements">Achievements</a>
        </nav>
        <a className="nav-cta" href={`mailto:${email}`}>Let&apos;s connect <ArrowUpRight size={15}/></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="availability"><span className="pulse"/> OPEN TO FINANCE & MARKETING INTERNSHIPS</div>
            <p className="hero-kicker">MBA CANDIDATE · FINANCE · BUSINESS</p>
            <h1>Curious mind.<br/><em>Analytical</em> approach.<br/>Business impact.</h1>
            <p className="hero-intro">I&apos;m Akhil Yuvraj — an MBA candidate exploring financial markets, business analysis and the ideas that turn into measurable outcomes.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#experience">Explore my work <ArrowUpRight size={17}/></a>
              <a className="text-link" href={`${assetBase}/Akhil-Yuvraj-Resume.docx`} download><Download size={16}/> Download resume</a>
            </div>
            <div className="hero-meta"><span><MapPin size={14}/> India</span><span><GraduationCap size={15}/> Lovely Professional University</span></div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-backdrop"/>
            <Image className="portrait" src={`${assetBase}/akhil-yuvraj.webp`} alt="Portrait of Akhil Yuvraj" width={760} height={900} priority/>
            <div className="portrait-label"><span className="label-dot"/> AKHIL YUVRAJ <small>FINANCE & BUSINESS</small></div>
            <div className="portrait-index">01 / PROFILE</div>
          </div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={17}/><span className="hero-bottom-line"/></div>
      </section>

      <section className="stats-strip">
        <div><strong>₹8,969</strong><span>Verified sales revenue</span></div>
        <div><strong>31</strong><span>Gift sets sold</span></div>
        <div><strong>25</strong><span>Courses completed</span></div>
        <div><strong>01</strong><span>Research publication</span></div>
      </section>

      <section className="section about-section" id="about">
        <SectionTitle eyebrow="A LITTLE ABOUT ME" title="Connecting numbers with business." number="01"/>
        <div className="about-grid">
          <p className="big-statement">I enjoy understanding <em>why</em> businesses perform the way they do — and using data, finance and practical execution to find better answers.</p>
          <div className="about-detail">
            <p>I am pursuing a Master of Business Administration at Lovely Professional University. My interests include financial markets, equity research, financial analysis and marketing.</p>
            <p>Alongside coursework, I have explored these interests through independent learning, academic research and a small venture where I handled product presentation, pricing, customer outreach and sales tracking.</p>
            <a className="inline-link" href={linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15}/></a>
          </div>
        </div>
        <div className="interest-row">
          <span>AREAS I&apos;M EXPLORING</span>
          <div><b>Financial Markets</b><b>Equity Research</b><b>Financial Modelling</b><b>Business Analytics</b><b>Marketing</b></div>
        </div>
      </section>

      <section className="section work-section" id="experience">
        <SectionTitle eyebrow="SELECTED EXPERIENCE" title="Learning by doing." number="02"/>
        <div className="project-card">
          <div className="project-top"><span className="project-type">01 / ENTREPRENEURSHIP · SEP–OCT 2026</span><span className="project-arrow"><ArrowUpRight/></span></div>
          <div className="project-content">
            <div><h3>Earth & Heaven</h3><p className="project-subtitle">Scented candle gift sets · Founder, Revenue Generation Model</p></div>
            <p className="project-description">Built and sold a gift set of three scented candles in jars, with printed thank-you packaging. Managed pricing, packaging, customer outreach and sales records.</p>
          </div>
          <div className="project-metrics">
            <div><strong>₹8,969</strong><span>Verified revenue</span></div>
            <div><strong>31</strong><span>Units sold</span></div>
            <div><strong>27</strong><span>UPI payments</span></div>
            <div><strong>3</strong><span>Price points / offers</span></div>
          </div>
          <div className="project-foot"><span>University Revenue Generation Model</span><span>Idea shortlisted for next stage · Oct 2026</span></div>
        </div>
        <div className="secondary-project">
          <div className="secondary-icon"><BriefcaseBusiness size={22}/></div>
          <div><span className="project-type">02 / ACADEMIC INDUSTRY VISIT</span><h3>Akal Industries, Phagwara</h3><p>Visited the plant to observe industrial operations and the working environment; co-authored the group industry visit report and contributed to the presentation.</p></div>
          <span className="secondary-date">PUNJAB</span>
        </div>
      </section>

      <section className="section research-section" id="research">
        <SectionTitle eyebrow="RESEARCH & PUBLICATION" title="Questions worth investigating." number="03"/>
        <div className="research-card">
          <div className="research-icon"><Microscope size={25}/></div>
          <div className="research-main">
            <span className="project-type">PEER-REVIEWED RESEARCH · OCTOBER 2026</span>
            <h3>Estimating the Cost of Capital of a Listed Indian Tyre Manufacturer</h3>
            <p>International Journal of Scientific Research in Engineering and Management (IJSREM), Volume 10, Issue 10.</p>
            <div className="research-meta"><span>ISSN 2582-3930</span><span>DOI: 10.55041/IJSREM67975</span></div>
            <a className="inline-link" href="https://doi.org/10.55041/IJSREM67975" target="_blank" rel="noreferrer">View publication <ExternalLink size={14}/></a>
          </div>
          <span className="research-year">2026</span>
        </div>
      </section>

      <section className="section education-section" id="education">
        <SectionTitle eyebrow="EDUCATION" title="Building the foundation." number="04"/>
        <div className="timeline">
          <div className="timeline-item current"><span className="timeline-year">2026 — PRESENT</span><div><h3>Master of Business Administration</h3><p>Lovely Professional University · Punjab, India</p><small>Expected completion: 2028</small></div><span className="timeline-status">IN PROGRESS</span></div>
          <div className="timeline-item"><span className="timeline-year">2025</span><div><h3>Bachelor of Arts</h3><p>Shibli Inter College · Maharaja Suheldev University, Uttar Pradesh</p><small>67%</small></div></div>
          <div className="timeline-item"><span className="timeline-year">2022</span><div><h3>Senior Secondary (XII) · Science – PCM</h3><p>Modern Academy · Gaya, Bihar · CBSE</p><small>65%</small></div></div>
          <div className="timeline-item"><span className="timeline-year">2020</span><div><h3>Secondary (X)</h3><p>DAV Public School · Gaya, Bihar · CBSE</p><small>69%</small></div></div>
        </div>
      </section>

      <section className="section cert-section" id="certifications">
        <SectionTitle eyebrow="CONTINUOUS LEARNING" title="Skills in progress, knowledge in practice." number="05"/>
        <div className="cert-grid">
          <div className="cert-panel">
            <div className="cert-heading"><div className="cert-logo">in</div><div><h3>LinkedIn Learning</h3><span>Finance, Accounting & Analytics · 14 courses</span></div></div>
            <p className="cert-intro">Selected learning across markets, accounting, financial modelling and analytics.</p>
            <ul>{courses.map((course) => <li key={course}>{course}</li>)}</ul>
          </div>
          <div className="cert-panel ey-panel">
            <div className="cert-heading"><div className="ey-logo">EY</div><div><h3>Ernst & Young</h3><span>eLearning certificates · 11 courses</span></div></div>
            <p className="cert-intro">Learning focused on AI literacy, productivity, responsible AI and design thinking.</p>
            <ul>{eyCourses.map((course) => <li key={course}>{course}</li>)}</ul>
          </div>
        </div>
        <p className="cert-note">Course names are listed from the resume. Add verified certificate or credential URLs before publishing if you want visitors to open individual certificates.</p>
      </section>

      <section className="section skills-section" id="skills">
        <SectionTitle eyebrow="CAPABILITIES" title="Tools, concepts & strengths." number="06"/>
        <div className="skills-grid">
          <div className="skill-block"><BarChart3/><h3>Finance & Analysis</h3><p>Financial statement analysis · Ratio analysis · Financial forecasting · Cost of capital analysis · Capital markets · Portfolio management fundamentals</p></div>
          <div className="skill-block"><ChartNoAxesCombined/><h3>Data & Tools</h3><p>MS Excel for Finance · Financial functions · Scenario analysis · Three-statement model · Power BI · Tableau</p></div>
          <div className="skill-block"><TrendingUp/><h3>Business & Marketing</h3><p>Entrepreneurship · Product selling · Pricing · Packaging · Product presentation · Sales and revenue tracking · Customer communication</p></div>
          <div className="skill-block"><Users/><h3>Professional</h3><p>Teamwork · Presentation · Financial reporting · Communication</p><div className="language-tags"><span>Hindi</span><span>English</span></div></div>
        </div>
      </section>

      <section className="closing" id="achievements">
        <div className="closing-top"><span className="eyebrow">WHAT'S NEXT?</span><span className="closing-star"><Sparkles size={24}/></span></div>
        <h2>Good work starts<br/>with a <em>conversation.</em></h2>
        <p>I&apos;m currently open to finance and marketing internship opportunities where I can learn, contribute and grow.</p>
        <div className="closing-actions"><a className="button button-light" href={`mailto:${email}`}>Get in touch <ArrowUpRight size={17}/></a><a className="closing-link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={14}/></a></div>
        <div className="contact-line"><span><Mail size={15}/>{email}</span><span><Phone size={15}/>+91 8210272434</span><span><MapPin size={15}/>India</span></div>
      </section>

      <footer><a className="brand footer-brand" href="#home">AY<span>.</span></a><span>Designed to keep learning visible.</span><span>© 2026 AKHIL YUVRAJ</span></footer>
    </main>
  );
}

import React, { useState } from "react";
import Navbar from "./navbaar";
import "./style.css";   // plain CSS file import

/* ---------- Small helpers ---------- */
const SectionTitle = ({ eyebrow, title, subtitle }) => (
  <div className="section-title">
    {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
    {title && <h2 className="section-heading">{title}</h2>}
    {subtitle && <p className="section-subtitle">{subtitle}</p>}
  </div>
);

/* =========================================================
   HERO SECTION
   ========================================================= */
const HeroSection = () => (
  <section
    id="home"
    className="hero-section"
    style={{
      backgroundImage: `url(${process.env.PUBLIC_URL}/hero.png)`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}
  >
    <div className="hero-container">
      {/* Left Column: Hero Content */}
      <div className="hero-content">
        <header className="hero-header">
          <h1 className="hero-title">
            Accelerating Your Business with Integrated Tech, BPM & Logistics Solutions.
          </h1>
          <p className="hero-subtitle">
            Dignisys bridges software development, process optimization, travel,
            logistics, BPO/KPO, and healthcare services — empowering organizations 
            to operate smarter, scale faster, and embrace an AI-ready future.
          </p>
        </header>

        <div className="hero-actions">
          <a className="btn-primary" href="#contact">
            Get In Touch →
          </a>
        </div>
      </div>
    </div>
  </section>
);

/* =========================================================
   ABOUT SECTION
   ========================================================= */
const AboutSection = () => (
  <section id="about" className="about-section">
    <div className="about-container">
      <p className="section-eyebrow">About Us</p>
      <div className="about-grid">
        <div>
          <h3 className="about-title">
            Dignisys is a start-up venture by a team of investors and
            professional with multitude of experience.
          </h3>
          <img
            src="/about-building.png"
            alt="Skyscrapers looking up"
            className="about-img"
          />
        </div>
        <div className="about-text">
          <p>
            Experience in technology, travel, logistics, shipping, software
            development, federal contracting, BPO management and technology
            enablers.
          </p>
          <p>
            Using this vast pool of knowledge and experience Dignisys has the
            skills and backing to deliver outstanding and consistent services to
            our business partners and clients, enabling them to expand their
            business and maximize their efficiencies to achieve their
            organizational mission &amp; goals. We say it&apos;s start of
            something big and you are welcome to join us in our journey.
          </p>
        </div>
      </div>
    </div>
  </section>
);

/* =========================================================
   COMPANY SUCCESS / STATS
   ========================================================= */
const Stat = ({ value, label }) => (
  <div className="stat-item">
    <div className="stat-value">{value}</div>
    <div className="stat-label">{label}</div>
  </div>
);

const StatsSection = () => (
  <section className="stats-section">
    <div className="stats-bg" />
    <div className="stats-container">
      <SectionTitle title="Company Success" />
      <div className="stats-grid">
        <Stat value="200" label="Custom Apps" />
        <Stat value="45" label="Happy Customers" />
        <Stat value="3560" label="Hours of Work" />
        <Stat value="750" label="Development Awards" />
      </div>
    </div>
  </section>
);

/* =========================================================
   SERVICES GRID
   ========================================================= */
const ServiceCard = ({ icon, title, desc }) => (
  <div className="service-card">
    <div className="service-icon">{icon}</div>
    <h4 className="service-title">{title}</h4>
    <p className="service-desc">{desc}</p>
    <button className="btn-secondary">
      Know More <span>→</span>
    </button>
  </div>
);

const ServicesSection = () => {
  const list = [
    { 
      icon: "🚚", 
      title: "Logistics", 
      desc: "Dignisys Limited. provide cutting technology offerings apart from providing a great and unique customer service and time savings products." 
    },
    { 
      icon: "✈️", 
      title: "Travels", 
      desc: "Dignisys Limited. is providing excellent Domestic and International Holidays travel based on your requirement on planning a honeymoon, solo trip.." 
    },
    { 
      icon: "🎧", 
      title: "BPO", 
      desc: "• Intelligent Finance Operations\n• Sourcing and Procurement\n• Supply Chain\n• Compliance as a Service." 
    },
    { 
      icon: "📋", 
      title: "KPO", 
      desc: "The scope of KPO business includes preparation of accounts, tax returns, computer aided simulation, engineering and development, financial services." 
    },
    { 
      icon: "🏥", 
      title: "Healthcare Services", 
      desc: "Healthcare is the maintenance or improvement of health via the prevention, diagnosis, treatment, amelioration, or cure of disease," 
    },
    { 
      icon: "💻", 
      title: "Software Solution", 
      desc: "The market is booming every day with continuous demand for creative and customised software development." 
    },
  ];
  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <SectionTitle
          title="Our Services"
          subtitle="Dignisys Limited. is newly startup providing cost effective timely services to different industries, enabling them to enhance their business and maximize their efficiencies to achieve their organizational mission & goals."
        />
        <div className="services-grid">
          {list.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
};

/* =========================================================
   WHY CHOOSE US
   ========================================================= */
const USPItem = ({ title, desc }) => (
  <div className="usp-item">
    <div className="usp-arrow">➜</div>
    <div>
      <h5 className="usp-title">{title}</h5>
      <p className="usp-desc">{desc}</p>
    </div>
  </div>
);

const WhyChooseUs = () => {
  const usps = [
    { title: "Broad Expertise & Versatility", desc: "Deep experience across technology, travel, logistics, shipping, software development, federal contracting, BPO & tech enablement." },
    { title: "Cost-Effective, Timely, and Efficient Services", desc: "Solutions that help clients enhance business operations and achieve objectives with efficiency." },
    { title: "Efficiency, Trust & Technology-Driven Execution", desc: "Clear communication, process optimization, and modern tech to maximize efficiency & reduce wastage." },
    { title: "Convenience, Affordability & 24/7 Support", desc: "Safe booking systems, affordable pricing and round-the-clock support." },
  ];
  return (
    <section id="industries" className="why-section">
      <div className="why-container">
        <div>
          <p className="section-eyebrow yellow">Our Key USP’s</p>
          <h3 className="why-title">Why Choose Us</h3>
        </div>
        <div className="usp-list">
          {usps.map((u) => (
            <USPItem key={u.title} {...u} />
          ))}
        </div>
      </div>
    </section>
  );
};

/* =========================================================
   TESTIMONIALS
   ========================================================= */
const Testimonials = () => {
  const data = [
    { 
      quote: "Working with Dignisys has been a game-changer for our business. Their team not only provided cost-effective solutions but also guided us through every step with professionalism and transparency. We've noticed a significant improvement in efficiency and customer satisfaction since partnering with them.", 
      name: "Johanna Kuphal", 
      avatar: "/Ellipse 2.png" 
    },
    { 
      quote: "Great communication, timely delivery and measurable impact on efficiency and customer satisfaction.", 
      name: "Rahul Verma", 
      avatar: "/Ellipse 2.png" 
    },
    { 
      quote: "Highly recommended for logistics & software—clear processes and reliable support 24/7.", 
      name: "Aisha Khan", 
      avatar: "/Ellipse 2.png" 
    },
  ];
  const [i, setI] = useState(0);
  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-container">
        <SectionTitle
          title="Testimonials"
          subtitle="Dignisys Limited. is newly startup providing cost effective timely services to different industries, enabling them to enhance their business and maximize their efficiencies to achieve their organizational mission & goals."
        />
        <div className="testimonial-wrapper">
          <button onClick={() => setI((i - 1 + data.length) % data.length)} className="testimonial-btn">←</button>
          <div className="testimonial-card">
            <div className="quote-mark quote-open">"</div>
            <p className="testimonial-text">{data[i].quote}</p>
            <div className="testimonial-author">
              <div className="author-name">{data[i].name}</div>
              <img src={data[i].avatar} alt={data[i].name} className="author-avatar" />
            </div>
            <div className="quote-mark quote-close">"</div>
          </div>
          <button onClick={() => setI((i + 1) % data.length)} className="testimonial-btn">→</button>
        </div>
      </div>
    </section>
  );
};

/* =========================================================
   CONTACT SECTION
   ========================================================= */
const Contacts = () => (
  <section 
    id="contact" 
    className="contact-section"
    style={{
      backgroundImage: `url(${process.env.PUBLIC_URL}/Maskgroup.png)`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}
  >
    <div className="contact-container">
      <div style={{visibility:"hidden"}}>
        <h2 className="contact-title">
          Optimize your IT infrastructure <br />
          <span>Get a free consultation today!</span>
        </h2>
      </div>
      <div className="contact-form">
        <form>
          <input type="text" placeholder="Name" className="form-input" />
          <input type="email" placeholder="Email ID" className="form-input" />
          <input type="tel" placeholder="Mobile No." className="form-input" />
          <input type="text" placeholder="Country" className="form-input" />
          <textarea placeholder="Message" rows="3" className="form-input"></textarea>
          <button type="submit" className="form-btn">Send Message →</button>
        </form>
      </div>
    </div>
  </section>
);

/* =========================================================
   FOOTER
   ========================================================= */
const Footer = () => (
  <footer className="footer">
    <div className="footer-container">
      <div>
        <img src="/logo.png" alt="Dignisys" className="footer-logo" />
      </div>
      <div>
        <h3>Important Links</h3>
        <ul>
          <li>Home</li><li>Product Engineering</li><li>About Us</li>
          <li>Mission & Vision</li><li>Leadership Team</li>
          <li>Career With Us</li><li>Contact Us</li>
        </ul>
      </div>
      <div>
        <h3>Our Services</h3>
        <ul>
          <li>Logistics</li><li>Travel</li><li>BPO</li>
          <li>KPO</li><li>Healthcare</li><li>Software Solution</li>
        </ul>
      </div>
      <div>
        <h3>Address</h3>
        <p><strong>USA:</strong><br/>8 The Green, STE R, Dover, DE 19901 <br/>+1 (512) 817-6065</p>
        <p><strong>INDIA:</strong><br/>A-401, Tower A, Bestech Business Tower, Mohali, Punjab <br/>+91 172-473-6486</p>
      </div>
    </div>
    <div className="footer-bottom">© {new Date().getFullYear()} Dignisys Limited. All Rights Reserved</div>
  </footer>
);

export default function Home() {
  return (
    <main className="app">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <ServicesSection />
      <WhyChooseUs />
      <Testimonials />
      <Contacts />
      <Footer />
    </main>
  );
}

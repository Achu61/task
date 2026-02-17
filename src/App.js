import React from "react";
import "./App.css";

function App() {
  return (
    <div className="main">

     

      <section className="hero">
        <h1>Our Work & Automation Solutions</h1>
        <p>
          Explore how we design AI chatbots, automation workflows, and digital
          solutions for businesses across Real Estate, Healthcare, MSMEs and
          Enterprises. Every project focuses on speed, intelligence, and
          customer engagement.
        </p>
      </section>

      <h2 className="section-title">Recent Projects & Implementations</h2>

      <div className="grid">

        <div className="card">
          <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d" alt="automation"/>
          <h3>WhatsApp Automation</h3>
          <p>Lead capture, instant replies and customer support bots.</p>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c" alt="ai support"/>
          <h3>AI Customer Support</h3>
          <p>24/7 automated responses powered by AI agents.</p>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c" alt="team"/>
          <h3>Team Integrations</h3>
          <p>CRM and dashboard integrations for business teams.</p>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984" alt="chatbot"/>
          <h3>Website Chatbots</h3>
          <p>Smart website assistants for conversions & engagement.</p>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085" alt="lead ai"/>
          <h3>Lead Generation AI</h3>
          <p>AI tools that collect and qualify potential clients.</p>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d" alt="analytics"/>
          <h3>Analytics Dashboard</h3>
          <p>Performance tracking and automation insights.</p>
        </div>

      </div>

      <footer className="footer">
        <p>
          We continuously innovate to deliver scalable chatbot and automation
          solutions that improve customer satisfaction and drive growth.
        </p>
      </footer>

    </div>
  );
}

export default App;

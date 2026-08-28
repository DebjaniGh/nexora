/**
 Hero     Mobile - 
    ┌──────────────────────────┐
    │      Hero content        │
    │                          │
    │      Hero visual         │
    └──────────────────────────┘
    Desktop -
┌──────────────────────────────────────────────────────────────┐    
│                                                              │
│  ENTERPRISE AI INFRASTRUCTURE        [server image/visual]   │
│                                                              │
│  Built for your most demanding                               │
│  workloads.                                                  │
│                                                              │
│  Power your AI workloads with                                │
│  enterprise-grade infrastructure.                            │
│                                                              │
│  [ Explore AI Servers ]                                      │
│                                                              │
└──────────────────────────────────────────────────────────────┘


 */
import serverVisual from "../../assets/server.png";
import "./Hero.css";

export function Hero() {
  return (
    <div className="hero-container">
      <div className="content">
        <h1>ENTERPRISE AI INFRASTRUCTURE</h1>
        <p className="eyebrow">Built for your most demanding workloads.</p>
        <div className="supporting-msg">
          <p>
            Power your AI workloads with enterprise-grade infrastructure.
            <br></br>Support your innovation engine with technology solutions
            that help you innovate, adapt, and grow.
          </p>
        </div>
        <a className="cta-btn" href="/ai-servers">
          Explore AI Servers
        </a>
      </div>
      <div className="visual">
        <img
          className="server-img"
          src={serverVisual}
          alt="decorative-image-of-a-datacenter"
        />
      </div>
    </div>
  );
}

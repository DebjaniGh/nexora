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
  const headLine = "ENTERPRISE AI INFRASTRUCTURE";
  const eyebrowMsg = "Built for your most demanding workloads.";
  const supportingMsg1 =
    "Power your AI workloads with enterprise-grade infrastructure. Support your innovation engine with technology solutions that help you innovate, adapt, and grow.";

  return (
    <div className="hero-container">
      <div className="content">
        <h1>{headLine}</h1>
        <div className="eyebrow">{eyebrowMsg}</div>
        <div className="supporting-msg">
          <p>{supportingMsg1}</p>
        </div>
        <button className="cta-btn">Explore AI Servers</button>
      </div>
      <div className="visual">
        <img className="server-img" src={serverVisual}></img>
      </div>
    </div>
  );
}

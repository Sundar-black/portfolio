import { type CSSProperties } from "react";
import {
  Activity,
  ArrowUpRight,
  BatteryFull,
  Bot,
  Check,
  ChevronRight,
  Code2,
  Database,
  Layers,
  MapPin,
  MessageCircle,
  Navigation,
  Radio,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Wifi,
} from "lucide-react";

function FlutterMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 48"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path d="M24 0H39L9 30 1 22Z" fill="#9cebf4" />
      <path d="M24 22H39L24 37 16 29Z" fill="#69cbe3" />
      <path d="m16 29 8 8 10 11H19L8 37Z" fill="#53a5e3" />
      <path d="m24 37-8-8-8 8 8 8Z" fill="#a0f5f1" />
    </svg>
  );
}

export function HeroArtwork() {
  return (
    <div className="hero-artwork hero-artwork--professional">
      <div className="portrait-composition">
        <div className="portrait-card">
          <div className="portrait-image-wrap">
            <img
              src="/me.png"
              alt="Sundareswaran B, Flutter and mobile application developer"
              width="1219"
              height="1536"
              loading="eager"
            />
          </div>
          <div className="portrait-card-bottom">
            <span>
              Sundareswaran B<small>Flutter Developer</small>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
function PhoneStatus() {
  return (
    <div className="phone-status">
      <span>9:41</span>
      <span>
        <Wifi size={10} />
        <BatteryFull size={13} />
      </span>
    </div>
  );
}

export function WorkflowArtwork({
  variant,
}: {
  variant: "about" | "experience";
}) {
  if (variant === "experience")
    return (
      <div
        className="visual-stage workflow-stage"
        role="img"
        aria-label="Animated development workflow: design, build, and ship"
      >
        <div className="stage-label">
          <span className="status-light" /> FROM IDEA TO IMPACT{" "}
          <span>02 / PROCESS</span>
        </div>
        <div className="workflow-canvas">
          <div className="workflow-track" />
          {[
            { icon: Layers, title: "Design", detail: "Every detail matters" },
            {
              icon: Code2,
              title: "Build",
              detail: "Clean. Reusable. Reliable.",
            },
            {
              icon: Smartphone,
              title: "Ship",
              detail: "Made for the real world",
            },
          ].map(({ icon: Icon, title, detail }, i) => (
            <div className={`workflow-step workflow-step-${i}`} key={title}>
              <span className="workflow-step-number">0{i + 1}</span>
              <Icon size={23} strokeWidth={1.5} />
              <div>
                <strong>{title}</strong>
                <small>{detail}</small>
              </div>
              <Check size={15} className="workflow-check" />
            </div>
          ))}
        </div>
        <div className="stage-bottom">
          <span>SMALL ITERATIONS. BETTER EXPERIENCES.</span>
          <span className="status-light" />
        </div>
      </div>
    );
  return (
    <div
      className="visual-stage build-stage"
      role="img"
      aria-label="Animated Flutter interface assembled from reusable components"
    >
      <div className="stage-label">
        <span className="status-light" /> FROM CODE TO CONNECTION{" "}
        <span>01 / CRAFT</span>
      </div>
      <div className="build-canvas">
        <div className="code-window">
          <div className="window-dots">
            <i />
            <i />
            <i />
            <span>little_details.dart</span>
          </div>
          <code>
            <span className="code-purple">class</span> ThoughtfulApp {"{"}
            <br />
            <br />
            &nbsp; experience: <span className="code-green">seamless</span>,
            <br />
            &nbsp; details: <span className="code-green">intentional</span>,
            <br />
            &nbsp; builtWith: <span className="code-green">Flutter</span>,<br />
            <br />
            {"}"}
            <span className="code-cursor">▌</span>
          </code>
        </div>
        <div className="mini-phone">
          <PhoneStatus />
          <FlutterMark />
          <div className="mini-phone-heading">
            Made to
            <br />
            feel right.
          </div>
          <div className="mini-widget">
            <span />
            <div />
            <ChevronRight size={12} />
          </div>
          <div className="mini-widget">
            <span />
            <div />
            <ChevronRight size={12} />
          </div>
          <div className="mini-phone-button">
            Hello, possibility. <ArrowUpRight size={12} />
          </div>
          <div className="phone-home" />
        </div>
        <div className="build-chip">
          <Check size={13} /> One codebase. Two platforms.
        </div>
      </div>
      <div className="stage-bottom">
        <span>ANDROID + iOS</span>
        <span>BUILT WITH FLUTTER ↗</span>
      </div>
    </div>
  );
}

const skillGroups = [
  {
    label: "INTERFACE",
    icon: Smartphone,
    skills: ["Dart", "Flutter", "Responsive UI"],
    color: "#b9f582",
  },
  {
    label: "ARCHITECTURE",
    icon: Layers,
    skills: ["Provider", "BLoC", "Clean Architecture"],
    color: "#b9a2ff",
  },
  {
    label: "CONNECTED DATA",
    icon: Database,
    skills: ["Firebase Auth", "Cloud Firestore", "REST APIs", "JSON"],
    color: "#83dfef",
  },
  {
    label: "DEVELOPER TOOLS",
    icon: Terminal,
    skills: ["Git", "GitHub", "Android Studio", "VS Code"],
    color: "#f0b6bd",
  },
];
export function StackArtwork({ activeSkill }: { activeSkill: string | null }) {
  return (
    <div className="visual-stage stack-stage">
      <div className="stage-label">
        <span className="status-light" /> A CONNECTED ECOSYSTEM{" "}
        <span>03 / STACK</span>
      </div>
      <div className="stack-canvas">
        <div className="stack-spine" aria-hidden="true" />
        {skillGroups.map(({ label, icon: Icon, skills, color }) => (
          <div
            key={label}
            className={`stack-layer ${activeSkill && skills.includes(activeSkill) ? "is-highlighted" : ""}`}
            style={{ "--layer-color": color } as CSSProperties}
          >
            <span className="stack-icon">
              <Icon size={22} strokeWidth={1.4} />
            </span>
            <div>
              <span>{label}</span>
              <strong>
                {activeSkill && skills.includes(activeSkill)
                  ? activeSkill
                  : skills.slice(0, 2).join(" + ")}
              </strong>
            </div>
            <ArrowUpRight size={17} />
          </div>
        ))}
      </div>
      <div className="stage-bottom">
        <span>THOUGHTFUL AT EVERY LAYER</span>
        <span>14 TOOLS / ONE VISION</span>
      </div>
    </div>
  );
}

function RideMap() {
  return (
    <svg
      className="ride-map"
      viewBox="0 0 500 350"
      fill="none"
      role="img"
      aria-label="Payanam route from pickup to destination with an animated car"
    >
      <defs>
        <pattern
          id="map-grid"
          width="58"
          height="58"
          patternUnits="userSpaceOnUse"
        >
          <path d="M58 0H0V58" stroke="#303a32" strokeWidth="1" />
        </pattern>
        <linearGradient
          id="map-route"
          x1="100"
          y1="260"
          x2="400"
          y2="70"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#90cc57" />
          <stop offset="1" stopColor="#d9ffa6" />
        </linearGradient>
      </defs>
      <rect x="25" y="15" width="450" height="315" rx="16" fill="#171f20" />
      <rect
        x="25"
        y="15"
        width="450"
        height="315"
        rx="16"
        fill="url(#map-grid)"
      />
      <path
        d="M25 175H475M230 15V330M25 300H475M410 15V330M25 58H475"
        stroke="#35413c"
        strokeWidth="11"
      />
      <path
        d="M25 175H475M230 15V330M25 300H475M410 15V330"
        stroke="#627469"
        strokeOpacity=".35"
        strokeDasharray="4 6"
      />
      <path
        d="M45 25C80 85 20 145 68 210S130 285 98 330"
        stroke="#31545a"
        strokeWidth="22"
      />
      <path
        d="M45 25C80 85 20 145 68 210S130 285 98 330"
        stroke="#47777a"
        strokeWidth="1"
      />
      {[
        [100, 80, 52, 62],
        [170, 82, 36, 57],
        [260, 78, 60, 60],
        [341, 78, 43, 60],
        [115, 200, 37, 67],
        [175, 205, 31, 54],
        [257, 211, 56, 58],
        [333, 210, 50, 57],
        [432, 206, 23, 62],
      ].map(([x, y, w, h], i) => (
        <g key={i}>
          <rect
            x={x + 4}
            y={y + 4}
            width={w}
            height={h}
            rx="5"
            fill="#0f1516"
          />
          <rect
            x={x}
            y={y}
            width={w}
            height={h}
            rx="5"
            fill={i === 2 || i === 5 ? "#2d4438" : "#25312f"}
            stroke="#3b4b42"
          />
          <path
            d={`M${x + 8} ${y + 10}h${w - 16}`}
            stroke="#5d7160"
            opacity=".5"
          />
        </g>
      ))}
      <path
        d="M115 269V175H350V58H410"
        stroke="#b9f582"
        strokeOpacity=".08"
        strokeWidth="20"
        strokeLinejoin="round"
      />
      <path
        className="route-line"
        d="M115 269V175H350V58H410"
        stroke="url(#map-route)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle
        cx="115"
        cy="269"
        r="13"
        fill="#b9f582"
        fillOpacity=".14"
        className="pickup-pulse"
      />
      <circle
        cx="115"
        cy="269"
        r="5"
        fill="#c6fa94"
        stroke="#171f20"
        strokeWidth="2"
      />
      <circle cx="410" cy="58" r="12" fill="#b9a2ff" fillOpacity=".2" />
      <circle cx="410" cy="58" r="5" fill="#c6b1ff" />
      <g className="map-car">
        <rect
          x="-11"
          y="-6"
          width="22"
          height="12"
          rx="4"
          fill="#d7ffa7"
          stroke="#121e15"
          strokeWidth="2"
        />
        <rect x="-4" y="-4" width="8" height="8" rx="2" fill="#3a5639" />
        <path d="M8-3V3" stroke="white" strokeWidth="2" />
      </g>
    </svg>
  );
}
function PayanamArtwork() {
  return (
    <div className="visual-stage project-stage payanam-stage">
      <div className="stage-label">
        <span className="status-light" /> PAYANAM{" "}
        <span>THE JOURNEY, REIMAGINED</span>
      </div>
      <div className="ride-canvas">
        <div className="map-topline">
          <span>
            <Navigation size={13} /> Your next journey.
          </span>
          <span className="live-label">
            <i /> LIVE TRACKING
          </span>
        </div>
        <div className="ride-map-wrap">
          <RideMap />
          <span className="map-label map-label-pickup">Pickup</span>
          <span className="map-label map-label-destination">Destination</span>
        </div>
        <div className="ride-summary">
          <span className="ride-icon">
            <Navigation size={20} />
          </span>
          <div>
            <strong>You’re on your way.</strong>
            <small>Pickup → Destination</small>
          </div>
          <span className="ride-status">
            LIVE <Radio size={13} />
          </span>
        </div>
      </div>
      <div className="stage-bottom ride-steps">
        <span>
          <i>01</i> Book
        </span>
        <span className="step-connector" />
        <span>
          <i>02</i> Track
        </span>
        <span className="step-connector" />
        <span>
          <i>03</i> Arrive
        </span>
      </div>
    </div>
  );
}
function AiArtwork() {
  return (
    <div
      className="visual-stage project-stage ai-stage"
      role="img"
      aria-label="BlackAI animated intelligence core connected to secure access, backend, and real-time sync"
    >
      <div className="stage-label">
        <span className="status-light" /> BLACKAI{" "}
        <span>INTELLIGENCE, CONNECTED</span>
      </div>
      <div className="ai-canvas">
        <svg
          className="ai-connections"
          viewBox="0 0 460 300"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M230 150 80 66M230 150 380 66M230 150 230 265"
            stroke="#9c84d2"
            strokeOpacity=".35"
          />
          <path
            className="data-flow"
            d="M80 66 230 150 380 66M230 150 230 265"
            stroke="#cbb7ff"
            strokeWidth="2"
            strokeDasharray="4 22"
          />
        </svg>
        <div className="ai-orb">
          <div />
          <div />
          <div />
          <Sparkles size={37} strokeWidth={1.1} />
        </div>
        <div className="ai-node ai-node-one">
          <ShieldCheck size={19} />
          <span>Secure access</span>
        </div>
        <div className="ai-node ai-node-two">
          <Database size={19} />
          <span>Connected backend</span>
        </div>
        <div className="ai-node ai-node-three">
          <Radio size={18} />
          <span>Real-time sync</span>
        </div>
        <span className="ai-orb-caption">THINK. CONNECT. CREATE.</span>
      </div>
      <div className="ai-prompt">
        <Bot size={18} />
        <span>A little intelligence. A lot of possibility.</span>
        <Sparkles size={16} />
      </div>
      <div className="stage-bottom">
        <span>ROLE-BASED. REAL-TIME. READY.</span>
        <span>PERSONAL PROJECT ↗</span>
      </div>
    </div>
  );
}
function ChatArtwork() {
  return (
    <div
      className="visual-stage project-stage chat-stage"
      role="img"
      aria-label="Chatviq animated conversation preview with delivered messages and typing indicator"
    >
      <div className="stage-label">
        <span className="status-light" /> CHATVIQ{" "}
        <span>CLOSER, IN REAL TIME</span>
      </div>
      <div className="chat-window">
        <div className="chat-header">
          <span className="chat-avatar">
            S<span />
          </span>
          <div>
            <strong>A little conversation</strong>
            <small>Always connected</small>
          </div>
          <MessageCircle size={18} />
        </div>
        <div className="chat-messages">
          <div className="chat-bubble bubble-one">
            Great ideas start with a hello.<span>9:41</span>
          </div>
          <div className="chat-bubble bubble-two">
            Then let’s build something great. ✨
            <span>
              9:41 <Check size={11} />
              <Check size={11} />
            </span>
          </div>
          <div className="chat-bubble bubble-three">
            One message. Endless possibilities.<span>9:42</span>
          </div>
          <div className="typing-indicator">
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="chat-input">
          <span>A connection away…</span>
          <span>
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
      <div className="stage-bottom">
        <span>
          <ShieldCheck size={12} /> PERSISTENT CONVERSATIONS
        </span>
        <span>
          <Radio size={12} /> INSTANT UPDATES
        </span>
      </div>
    </div>
  );
}
function MedicalArtwork() {
  return (
    <div
      className="visual-stage project-stage medical-stage"
      role="img"
      aria-label="EMR concept preview showing a patient record, appointment, and animated heartbeat"
    >
      <div className="stage-label">
        <span className="status-light" /> EMR APPLICATION{" "}
        <span>CARE, CONNECTED</span>
      </div>
      <div className="medical-canvas">
        <div className="medical-record">
          <div className="medical-header">
            <span className="medical-icon">
              <Activity size={24} />
            </span>
            <div>
              <strong>A clearer picture of care.</strong>
              <small>Patient overview · Concept preview</small>
            </div>
            <ShieldCheck size={18} />
          </div>
          <div className="medical-wave">
            <span>EVERY DETAIL. IN ONE PLACE.</span>
            <svg viewBox="0 0 360 90" fill="none" aria-hidden="true">
              <path
                d="M0 50H65L78 40 91 62 109 12 128 79 144 35 158 50H225L239 40 250 62 268 12 287 79 303 35 317 50H360"
                stroke="#f0b6bd"
                strokeOpacity=".2"
                strokeWidth="2"
              />
              <path
                className="heartbeat"
                d="M0 50H65L78 40 91 62 109 12 128 79 144 35 158 50H225L239 40 250 62 268 12 287 79 303 35 317 50H360"
                stroke="#f0b6bd"
                strokeWidth="2"
              />
            </svg>
          </div>
          <div className="record-row">
            <span>
              <span className="record-dot" />
              Appointments
            </span>
            <span>
              Organised <Check size={12} />
            </span>
          </div>
          <div className="record-row">
            <span>
              <span className="record-dot" />
              Consultation history
            </span>
            <span>
              Connected <Check size={12} />
            </span>
          </div>
          <div className="record-row">
            <span>
              <span className="record-dot" />
              Digital prescriptions
            </span>
            <span>
              Accessible <Check size={12} />
            </span>
          </div>
        </div>
        <div className="medical-badge">
          <ShieldCheck size={15} /> Better records. Better care.
        </div>
      </div>
      <div className="stage-bottom">
        <span>BUILT AROUND THE PATIENT</span>
        <span>
          <MapPin size={12} /> ALL IN ONE PLACE
        </span>
      </div>
    </div>
  );
}
export function ProjectArtwork({ project }: { project: string }) {
  if (project === "payanam") return <PayanamArtwork />;
  if (project === "blackai") return <AiArtwork />;
  if (project === "chatviq") return <ChatArtwork />;
  return <MedicalArtwork />;
}

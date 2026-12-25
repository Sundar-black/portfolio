import { useEffect, useRef } from "react";
import { Bell, CalendarCheck, Check, CheckCheck, CircleCheck, Mail, MessagesSquare, Workflow, Zap } from "lucide-react";

const actions = [
  { icon: CalendarCheck, label: "Booked", color: "#ffc2b0", path: "M250 145V180Q250 196 234 196H106Q90 196 90 212V248" },
  { icon: Mail, label: "Invite sent", color: "#ffc994", path: "M250 145V248" },
  { icon: Bell, label: "Reminder", color: "#edc4ec", path: "M250 145V180Q250 196 266 196H394Q410 196 410 212V248" },
];

function animateFlow(scene: HTMLElement) {
  const duration = 8400;
  const timing = { duration, iterations: Infinity };
  const animations = [
    scene.animate([{ opacity: 1, offset: 0 }, { opacity: 1, offset: 0.94 }, { opacity: 0 }], timing),
  ];
  for (const element of scene.querySelectorAll("[data-start]")) {
    const start = Number(element.getAttribute("data-start"));
    const hidden = {
      opacity: 0,
      transform: element.matches("path") ? "none" : "translateY(9px) scale(.92)",
    };
    animations.push(element.animate([
      { ...hidden, offset: 0 },
      { ...hidden, offset: start / duration, easing: "cubic-bezier(.2,.8,.25,1)" },
      { opacity: 1, transform: "none", offset: (start + 480) / duration },
      { opacity: 1, transform: "none" },
    ], timing));
  }
  return animations;
}

export function ChatArtwork() {
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = scene.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let animations: Animation[] = [];
    let visible = false;
    function sync() {
      animations.forEach(animation => animation.cancel());
      animations = visible && !reduced.matches ? animateFlow(target) : [];
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(target);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      animations.forEach(animation => animation.cancel());
    };
  }, []);

  return (
    <div className="visual-stage project-stage chat-stage" role="img"
      aria-label="Chatviq example. One chat message books a demo with Maya, sends an invitation and sets a reminder.">
      <div className="stage-label">
        <MessagesSquare size={15} /> CHATVIQ <span>CHAT AUTOMATION</span>
      </div>
      <div className="chat-window">
        <div className="flow-map" ref={scene}>
          <div className="flow-request" data-start="0">
            Book a demo with Maya on Friday at 3 PM. <CheckCheck />
          </div>
          <svg className="flow-lines" viewBox="0 0 500 400" preserveAspectRatio="none">
            {["M250 55V145", ...actions.map(action => action.path)].map((path, i) => (
              <g key={path}>
                <path d={path} />
                <path d={path} data-start={i === 0 ? 600 : 1560 + (i - 1) * 870} />
              </g>
            ))}
          </svg>
          <div className="flow-hub" data-start="970"><Zap fill="currentColor" /></div>
          <div className="flow-actions">
            {actions.map(({ icon: Icon, color, label }, i) => (
              <div className="flow-action" key={label}>
                <div className="flow-icon">
                  <Icon color={color} />
                  <Check className="flow-check" strokeWidth={3} data-start={2140 + i * 870} />
                </div>
                {label}
              </div>
            ))}
          </div>
          <div className="flow-result" data-start="4900">
            <CircleCheck /> All set! I’ll remind you 15 min before.
          </div>
        </div>
      </div>
      <div className="stage-bottom">
        <span><Workflow size={15} /> ONE MESSAGE</span>
        <span><Zap size={15} /> THREE ACTIONS</span>
      </div>
    </div>
  );
}

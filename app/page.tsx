"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

const services = [
  {
    number: "01",
    name: "Animation",
    display: "ANIM",
    blurb: "Worlds, characters, and images built to move.",
    detail:
      "We create expressive moving worlds, from the first visual idea through the final frame.",
    capabilities: ["Character & world animation", "Motion design", "Look development"],
    image:
      "https://cdn.buttercms.com/iNfyQ2mSFS0M6g0Ttdp4",
    tint: "animation",
  },
  {
    number: "02",
    name: "VFX",
    display: "VFX",
    blurb: "Invisible craft. Impossible things made believable.",
    detail:
      "We blend practical photography and digital craft to make the impossible feel present.",
    capabilities: ["Compositing & cleanup", "CG integration", "Visual development"],
    image:
      "https://images.red.com/stories/2023.11-redbull-vamos-vegas/07.jpg",
    tint: "vfx",
  },
  {
    number: "03",
    name: "Color",
    display: "COLOR",
    blurb: "A final world of tone, texture, and feeling.",
    detail:
      "We shape the final image with deliberate contrast, texture, and color.",
    capabilities: ["Color grading", "Look creation", "Finishing"],
    image:
      "https://dapp.expert/uploads/local/2025/09/jJtM5YxHsYEazvl2fbrSAtTzqNRGq7Fdc8tGtKiU.webp",
    tint: "color",
  },
];

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [openServiceIndex, setOpenServiceIndex] = useState<number | null>(null);
  const serviceDialogRef = useRef<HTMLDialogElement>(null);

  const moveTo = useCallback((index: number) => {
    setActiveIndex((index + services.length) % services.length);
  }, []);

  useEffect(() => {
    const dialog = serviceDialogRef.current;
    if (!dialog) return;

    if (openServiceIndex !== null && !dialog.open) dialog.showModal();
    if (openServiceIndex === null && dialog.open) dialog.close();
  }, [openServiceIndex]);

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (openServiceIndex !== null) return;
      if (event.key === "ArrowRight") moveTo(activeIndex + 1);
      if (event.key === "ArrowLeft") moveTo(activeIndex - 1);
    };

    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, [activeIndex, moveTo, openServiceIndex]);

  return (
    <main id="top">
      <section className="hero" id="services" aria-label="Studio services">
        <header className="site-header">
          <a className="brand" href="#top" aria-label="Visual Creatures home">
            <span className="brand-mark" aria-hidden="true">
              VC
            </span>
            <span className="brand-name">
              VISUAL
              <br />
              CREATURES
            </span>
          </a>

          <nav className="main-nav" aria-label="Services">
            {services.map((service, index) => (
              <button
                className={index === activeIndex ? "nav-link is-current" : "nav-link"}
                key={service.number}
                onClick={() => moveTo(index)}
                type="button"
              >
                {service.name}
              </button>
            ))}
            <a className="nav-link nav-link--about" href="#studio">
              About
            </a>
            
          </nav>

          <a className="contact-link" href="#contact">
            Let&apos;s work together <span aria-hidden="true">↗</span>
          </a>
        </header>

        <div
          className="service-deck"
          style={{ "--active-index": activeIndex } as CSSProperties}
        >
          {services.map((service, index) => (
            <div
              className={`service-panel service-panel--${service.tint}${
                index === activeIndex ? " is-active" : ""
              }`}
              key={service.number}
              onMouseEnter={() => moveTo(index)}
              style={{ "--panel-index": index } as CSSProperties}
            >
              <span className="panel-media" aria-hidden="true">
                <img src={service.image} alt="" />
              </span>
              <span className="panel-shade" aria-hidden="true" />
              <span className="panel-grain" aria-hidden="true" />
              <button
                aria-label={`Select ${service.name}`}
                aria-pressed={index === activeIndex}
                className="panel-select"
                onClick={() => moveTo(index)}
                onFocus={() => moveTo(index)}
                type="button"
              />
              <span className="panel-content">
                <span className="panel-topline">
                  <span>{service.number}</span>
                  <span className="panel-topline-rule" />
                  <span>STUDIO SERVICES</span>
                </span>
                <span className="panel-info">
                  <span className="panel-info-title">{service.name.toUpperCase()}</span>
                  <span className="panel-description">{service.blurb}</span>
                </span>
                <span className="panel-spacer" />
                <span className="panel-title-row">
                  <span className="panel-title">{service.display}</span>
                  <button
                    aria-label={`Explore ${service.name} services`}
                    aria-haspopup="dialog"
                    aria-expanded={openServiceIndex === index}
                    className="panel-arrow"
                    onClick={() => setOpenServiceIndex(index)}
                    type="button"
                  >
                    ↗
                  </button>
                </span>
              </span>
              <span className="panel-collapsed" aria-hidden="true">
                <span>{service.number}</span>
                <span>{service.name.toUpperCase()}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <dialog
        aria-labelledby="service-dialog-title"
        className="service-dialog"
        onCancel={(event) => {
          event.preventDefault();
          setOpenServiceIndex(null);
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const outsideDialog =
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom;
          if (outsideDialog) setOpenServiceIndex(null);
        }}
        ref={serviceDialogRef}
      >
        {openServiceIndex !== null && (
          <div className="service-dialog-content">
            <div className="service-dialog-topline">
              <span>{services[openServiceIndex].number}</span>
              <span>STUDIO SERVICES</span>
              <button
                aria-label="Close service details"
                className="service-dialog-close"
                onClick={() => setOpenServiceIndex(null)}
                type="button"
              >
                ×
              </button>
            </div>
            <p className="service-dialog-kicker">{services[openServiceIndex].name}</p>
            <h2 id="service-dialog-title">
              {services[openServiceIndex].display}
            </h2>
            <p className="service-dialog-copy">
              {services[openServiceIndex].detail}
            </p>
            <ul className="service-dialog-capabilities">
              {services[openServiceIndex].capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
          </div>
        )}
      </dialog>

      <footer className="site-footer" id="contact">
        <div className="footer-main">
          <h2>
            HAVE A GOOD
            <br />
            ONE IN MIND?
          </h2>
        </div>
        <div className="footer-bottom">
          <a className="footer-brand" href="#top">
            VISUAL CREATURES
          </a>
          <span>LOS ANGELES · WORLDWIDE</span>
          <a href="#services">BACK TO THE TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}

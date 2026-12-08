"use client";

import { useCallback, useEffect, useState, type CSSProperties } from "react";

const services = [
  {
    number: "01",
    name: "Animation",
    display: "ANIM",
    blurb: "Worlds, characters, and images built to move.",
    image:
      "https://cdn.buttercms.com/iNfyQ2mSFS0M6g0Ttdp4",
    tint: "animation",
  },
  {
    number: "02",
    name: "VFX",
    display: "VFX",
    blurb: "Invisible craft. Impossible things made believable.",
    image:
      "https://images.red.com/stories/2023.11-redbull-vamos-vegas/07.jpg",
    tint: "vfx",
  },
  {
    number: "03",
    name: "Color",
    display: "COLOR",
    blurb: "A final world of tone, texture, and feeling.",
    image:
      "https://dapp.expert/uploads/local/2025/09/jJtM5YxHsYEazvl2fbrSAtTzqNRGq7Fdc8tGtKiU.webp",
    tint: "color",
  },
];

const projects = [
  {
    title: "The long way home",
    type: "ANIMATION · SHORT FILM",
    index: "01",
    className: "project-frame--one",
  },
  {
    title: "Dust to daylight",
    type: "VFX · COMMERCIAL",
    index: "02",
    className: "project-frame--two",
  },
  {
    title: "A softer kind of blue",
    type: "COLOR · MUSIC VIDEO",
    index: "03",
    className: "project-frame--three",
  },
];

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(1);

  const moveTo = useCallback((index: number) => {
    setActiveIndex((index + services.length) % services.length);
  }, []);

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") moveTo(activeIndex + 1);
      if (event.key === "ArrowLeft") moveTo(activeIndex - 1);
    };

    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, [activeIndex, moveTo]);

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
            <button
              aria-label={`${service.number} ${service.name}: ${service.blurb}`}
              aria-pressed={index === activeIndex}
              className={`service-panel service-panel--${service.tint}${
                index === activeIndex ? " is-active" : ""
              }`}
              key={service.number}
              onClick={() => moveTo(index)}
              onFocus={() => moveTo(index)}
              onMouseEnter={() => moveTo(index)}
              style={{ "--panel-index": index } as CSSProperties}
              type="button"
            >
              <span className="panel-media" aria-hidden="true">
                <img src={service.image} alt="" />
              </span>
              <span className="panel-shade" aria-hidden="true" />
              <span className="panel-grain" aria-hidden="true" />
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
                  <span className="panel-arrow" aria-hidden="true">
                    ↗
                  </span>
                </span>
              
              </span>
              <span className="panel-collapsed" aria-hidden="true">
                <span>{service.number}</span>
                <span>{service.name.toUpperCase()}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="hero-bottom">
          <div className="slider-status" aria-live="polite">
            <span className="slider-status-current">0{activeIndex + 1}</span>
            <span className="slider-status-line" />
            <span>03</span>
          </div>
          <div className="slider-dots" role="group" aria-label="Choose a service">
            {services.map((service, index) => (
              <button
                aria-label={`Show ${service.name}`}
                aria-pressed={index === activeIndex}
                className={index === activeIndex ? "slider-dot is-current" : "slider-dot"}
                key={service.number}
                onClick={() => moveTo(index)}
                type="button"
              />
            ))}
          </div>
         
        </div>
      </section>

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

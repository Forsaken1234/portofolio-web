import type { ReactNode } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { setTheme, useTheme } from "./theme";

export const EMAIL = "christopherardell29@gmail.com";
export const GITHUB = "https://github.com/Forsaken1234";
export const CV = "/Christopher-Ardell-Iman-CV.pdf";
const LINKEDIN = "https://www.linkedin.com/in/余忠信-christopher-ardell-056404229";

export default function Layout({ children }: { children: ReactNode }) {
  const other = useTheme() === "dark" ? "light" : "dark";
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="wrap">
          <a className="name" href="/">Christopher Ardell Iman</a>
          <nav aria-label="Main">
            <a href="/#work">Work</a>
            <a href="/#experience">Experience</a>
            <a href="/#about">About</a>
            <a href={CV}>CV</a>
            <a href="#contact">Contact</a>
            <button className="theme" onClick={() => setTheme(other)} aria-label={`Use ${other} mode`} title={`Use ${other} mode`}>
              {other === "dark" ? <FiMoon aria-hidden="true" /> : <FiSun aria-hidden="true" />}
            </button>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer id="contact">
        <div className="wrap">
          <h2><span className="ink">Do you study how people decide? Write to me.</span></h2>
          <p className="invite">
            I’d love to hear from anyone working on how people read numbers, or decide with help from software. Questions about my work are welcome too.
          </p>
          <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p className="links">
            <a href={CV}>CV</a>
            <a href={LINKEDIN}>LinkedIn</a>
            <a href={GITHUB}>GitHub</a>
          </p>
        </div>
      </footer>
    </>
  );
}

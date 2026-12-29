import type { ReactNode } from "react";

export const EMAIL = "christopherardell29@gmail.com";
export const GITHUB = "https://github.com/Forsaken1234";
export const CV = "/Christopher-Ardell-Iman-CV.pdf";
const LINKEDIN = "https://www.linkedin.com/in/余忠信-christopher-ardell-056404229";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="wrap">
          <a className="name" href="/">Christopher Ardell Iman</a>
          <nav aria-label="Main">
            <a href="/#experience">Experience</a>
            <a href="/#work">Work</a>
            <a href="/#about">About</a>
            <a href={CV}>CV</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer id="contact">
        <div className="wrap">
          <h2>Contact</h2>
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

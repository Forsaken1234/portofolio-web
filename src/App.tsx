import { useEffect } from "react";
import { FiArrowRight } from "react-icons/fi";
import Home from "./Home";
import Layout from "./Layout";
import { Alpha, Ardell, Jift, Malware, Photobooth, Tsaitung } from "./Projects";

const projects = [
  { path: "/alpha", Page: Alpha, name: "Software for a restaurant group" },
  { path: "/tsaitung", Page: Tsaitung, name: "Software for a fresh produce supplier" },
  { path: "/jift", Page: Jift, name: "A household finance app" },
  { path: "/malware", Page: Malware, name: "Fooling a malware classifier" },
  { path: "/photobooth", Page: Photobooth, name: "A photo booth in the browser" },
  { path: "/ardell", Page: Ardell, name: "A property listings website" },
];

export default function App() {
  // The page is drawn after the browser first looks for the #section in the address, so go there now.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  const i = projects.findIndex((p) => location.pathname.startsWith(p.path));
  if (i < 0) return <Layout><Home /></Layout>;

  const { Page } = projects[i];
  const next = projects[(i + 1) % projects.length];
  return (
    <Layout>
      <Page />
      <nav className="wrap next" aria-label="Projects">
        <a href="/#work">All work</a>
        <a className="view" href={`${next.path}/`}>Next: {next.name} <FiArrowRight aria-hidden="true" /></a>
      </nav>
    </Layout>
  );
}

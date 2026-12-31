import { FiArrowRight } from "react-icons/fi";
import Board from "./Board";
import Hero from "./Hero";
import { ICONS, type Tool } from "./icons";
import { CV, GITHUB } from "./Layout";
import Picture from "./Picture";
import Showcase from "./Showcase";

const FULL = "(max-width: 860px) 130vw, 64vw";
const HALF = "(max-width: 860px) 92vw, 44vw";

// The same jobs, dates and facts as cv/cv.html, in the same order; Alpha shows its first six points here. Change both together. ** marks a result in bold.
type Job = { when: string; title: string; place: string; href?: string; colour?: string; did: string[] };
const jobs: Job[] = [
  {
    when: "March 2026 to now", title: "Associate full-\u2060stack engineer", place: "Alpha Dining Group", href: "/alpha/", colour: "gold",
    did: [
      "Led the development of a **new HR system for 700+ staff**, as its main developer. Its engine for shifts, leave, tax and insurance cut monthly payroll by about **three days**.",
      "Redesigned the payslip so staff can **see how their pay was worked out**. The old one showed only amounts; the new one also shows the calculation, where there is one.",
      "Helped build a guest survey platform used by **54 restaurants across 5 brands**, and the screens where stores read its **22,000+** responses from the first 10 weeks. About **50%** of non-members who answered later joined the loyalty programme.",
      "Cut HR’s time assigning, tracking and chasing training by over **60%**, as main developer of a company-wide platform launched in **four months**.",
      "Cut overtime checking by about **80%**, with people still in charge. The system finds overtime and flags missing pay data, and HR decides what to approve or fix.",
      "Let HR change **21 attendance, overtime and bonus rules** themselves, after they asked for different settings for groups such as part-time staff.",
    ],
  },
  {
    when: "August 2025 to February 2026", title: "Junior full-\u2060stack engineer", place: "Tsaitung (菜蟲農食)", href: "/tsaitung/", colour: "green",
    did: [
      "Cut the work of setting prices by hand by about **70%**, according to staff, by building most of a service that prices **1,000+ products** at once.",
      "Built much of the purchasing screen, where buyers can **see where each amount comes from**, change it and say why.",
      "Gave managers **sales trends by week and customer group** on one dashboard, building it from the API to the charts.",
    ],
  },
  {
    when: "July 2024 to July 2025", title: "Front-\u2060end engineer intern", place: "Tsaitung (菜蟲農食)", href: "/tsaitung/", colour: "green",
    did: [
      "Designed the **driver app** from start to finish, and built it with teammates. It suggests routes, lets drivers choose their own, and reports deliveries **over ten minutes** early or late.",
      "Helped restaurants solve about **80%** of common order problems without contacting support, going by their feedback, by building photo problem reports.",
      "Built **order placing, card payments and records** in the restaurants’ ordering app.",
    ],
  },
  {
    when: "March to July 2024", title: "English teacher", place: "康耘補習班",
    did: ["Taught reading, writing, listening and speaking, and tracked each student’s progress."],
  },
];
const courses = ["Research Methodology", "Social Psychology", "Multimedia Information Systems", "Data Science", "Software Engineering"];
const skills: [string, Tool[]][] = [
  ["Front end", ["TypeScript", "React", "Next.js", "Tailwind CSS", "React Query", "Flutter"]],
  ["Back end and data", ["Python", "C and C++", "FastAPI", "Node.js", "Express", "PostgreSQL", "MongoDB", "SQLAlchemy", "BigQuery"]],
  ["Machine learning", ["TensorFlow", "Keras", "scikit-learn", "pandas", "NumPy", "OpenCV"]],
  ["Testing and delivery", ["pytest", "Jest", "Playwright", "Docker", "GitHub Actions", "Google Cloud"]],
];
const hobbies = ["Swimming", "Running", "The gym", "Reading", "Investing in stocks and crypto"];
const languages = [["Indonesian", "First language"], ["English", "IELTS Academic 7.0"], ["Mandarin", "TOCFL B1"]];

function Jobs({ items }: { items: Job[] }) {
  return (
    <ol className="jobs">
      {items.map((j) => (
        <li key={j.when} className={j.colour}>
          <p className="when">{j.when}</p>
          <div>
            <h3>{j.title}</h3>
            <p className="meta">{j.href ? <a href={j.href}>{j.place}</a> : j.place}</p>
          </div>
          <ul className="points">{j.did.map((d) => <li key={d}>{d.split("**").map((s, i) => (i % 2 ? <strong key={i}>{s}</strong> : s))}</li>)}</ul>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

    <div className="wrap">
      <section className="case" id="work" aria-label="Work">
        <Showcase
          wide
          colour="gold"
          href="/alpha/"
          name="Alpha Dining Group"
          kind="Software for a restaurant group"
          story={[
            ["The problem", "Hiring, training, shifts and pay all depend on each other. A mistake in one place ends up on somebody’s payslip."],
            ["My part", "I wrote most of the payroll engine, and took the training platform live. I also automated contracts for new staff, and build shift planning, overtime and guest surveys with the team."],
            ["The result", "An approved interview becomes a contract by itself, and HR sees all training progress in one place. The time saved is our own estimate."],
          ]}
          tech={["TypeScript", "React", "Next.js", "Tailwind CSS", "React Query", "Python", "FastAPI", "PostgreSQL", "Google Cloud"]}
          live={<Board />}
        >
          Monthly payroll takes about <strong>three days less</strong>, and checking overtime is about <strong>80% less work</strong>.
        </Showcase>
        <Showcase
          wide
          colour="green"
          href="/tsaitung/"
          name="Tsaitung"
          kind="Software for a fresh produce supplier"
          story={[
            ["The problem", "Fresh produce spoils. Buy too much and it’s thrown away; buy too little and a restaurant goes without."],
            ["My part", "I built the service and screen that price more than 1,000 products. With the team, I built much of this purchasing screen, where buyers can change any suggested amount."],
            ["The result", "Buyers can see where each suggested amount comes from, and managers see sales trends on one dashboard. Both figures above come from user feedback."],
          ]}
          tech={["TypeScript", "React", "Next.js", "Python", "FastAPI", "MongoDB", "React Query", "Chakra UI"]}
          picture={<>
            <Picture name="ts-purchasing" w={2880} h={1920} alt="" sizes={FULL} />
            <Picture name="driver-1" w={780} h={1600} alt="" sizes="(max-width: 860px) 40vw, 20vw" phone />
          </>}
        >
          Pricing by hand takes about <strong>70% less work</strong>, and customers solve about <strong>80% of common order problems</strong> themselves.
        </Showcase>
        <p className="small">
          Alpha’s board is a working model I made for this page, drawn like the real screens. Tsaitung’s screens are real,
          with invented names and numbers, and labels I translated from Chinese.
        </p>
      </section>

      <section className="others">
        <h2>Other projects</h2>
        <div className="shows">
          <Showcase
            colour="grey"
            href="/malware/"
            name="Malware study"
            kind="Fooling an image classifier"
            code={`${GITHUB}/Adversarial-Attack-and-Defense-`}
            story={[
              ["The question", "Can a change too small to notice fool a model that sorts malware by its image?"],
              ["What I found", "Yes. It got 33 of 40 images right before the attack, and 4 of 40 after."],
              ["Its limit", "Only 40 test images, and I haven’t yet attacked the retrained model."],
            ]}
            picture={<><img src="/work/malware-before.png" width="364" height="364" alt="" /><img src="/work/malware-after.png" width="364" height="364" alt="" /></>}
            tech={["Python", "TensorFlow", "Keras", "OpenCV", "scikit-learn", "NumPy"]}
          >
            These two pictures <strong>look the same to us</strong>. To the model, they are{" "}
            <strong>different kinds of malware</strong>.
          </Showcase>

          <Showcase
            colour="coral"
            href="/photobooth/"
            name="PhotoboothCS"
            kind="A photo booth in the browser"
            code={`${GITHUB}/photobox-web`}
            story={[
              ["The problem", "On iPhones, the camera preview didn’t keep the shape the photo strip needed."],
              ["My part", "The camera, photo capture and download. A collaborator led the design."],
              ["What we chose", "Photos are never uploaded. They stay in the visitor’s browser."],
            ]}
            tech={["TypeScript", "React", "Material UI", "Framer Motion", "Vercel"]}
            picture={<>
            {[1, 2, 3].map((n) => (
              <Picture key={n} name={`booth-${n}`} w={780} h={1600} alt="" sizes="(max-width: 860px) 26vw, 13vw" phone />
            ))}
            </>}
          >
            A free photo booth that needs no app. <strong>More than 21,000 people</strong> visited it in
            its first month.
          </Showcase>

          <Showcase
            colour="indigo"
            href="/jift/"
            name="JIFT"
            kind="Household finance app"
            code={`${GITHUB}/smart-productivity`}
            story={[
              ["The problem", "A list of past spending doesn’t tell a household what next month will cost."],
              ["My part", "The budget tracker, its charts and alerts, and a model that learns inside the browser."],
              ["Its limit", "It needs more than six months of records before it can estimate anything."],
            ]}
            tech={["TypeScript", "React", "Next.js", "Convex", "TensorFlow.js", "Chakra UI", "Tailwind CSS", "Framer Motion", "Zod", "Vercel"]}
            picture={<Picture name="jift-landing" w={1684} h={1300} alt="" sizes={HALF} />}
          >
            JIFT shows a household <strong>where its money goes</strong> and helps it{" "}
            <strong>plan for next month</strong>. It was my university project, graded A.
          </Showcase>

          <Showcase
            colour="cyan"
            href="/ardell/"
            name="Ardell Estate"
            kind="Property listings"
            code="https://github.com/Christopheryu29/mern-realEstate-web"
            story={[
              ["The idea", "People can list a home with photos, or search for one to rent or buy."],
              ["How it works", "Visitors filter, sort by price, then write to the owner."],
              ["What I’d fix", "The form asks for bedrooms, but the database never saved them."],
            ]}
            tech={["React", "Node.js", "Express", "MongoDB", "Firebase", "Redux Toolkit", "Tailwind CSS"]}
            picture={<Picture name="ardell-search" w={1684} h={1300} alt="" sizes={HALF} />}
          >
            A website to <strong>list, search and ask about homes</strong>, with its own accounts, server and
            database.
          </Showcase>
        </div>
        <p className="small">The homes and prices shown for Ardell Estate are invented.</p>
      </section>

      <section className="resume" id="experience">
        <div className="heading-row">
          <h2>Experience</h2>
          <a className="view" href={CV}>Read my full CV <FiArrowRight aria-hidden="true" /></a>
        </div>
        <Jobs items={jobs} />
        <div className="learnt">
          <div>
            <h2>Education</h2>
            <h3>BSc, Computer Science and Information Engineering</h3>
            <p>National Taiwan University of Science and Technology</p>
            <p>2021 to 2025</p>
            <p className="grade">GPA 3.81 out of 4.3<br />EMI Outstanding Improvement Award</p>
            <h4>Key courses</h4>
            <ul>{courses.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div>
            <h2>Skills</h2>
            <div className="skills">
              {skills.map(([group, tools]) => (
                <div key={group}>
                  <h3>{group}</h3>
                  <ul>
                    {tools.map((t) => {
                      const Icon = ICONS[t];
                      return <li key={t}><Icon aria-hidden="true" />{t}</li>;
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <h3 className="speak">Languages</h3>
            <dl>
              {languages.map(([name, level]) => <div key={name}><dt>{name}</dt><dd>{level}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="resume" id="about">
        <div className="intro-row">
          <h2>About me</h2>
          <div className="aim">
            <p><span className="ink">
              I’m from <strong>Kisaran</strong>, a town in North Sumatra, Indonesia. I came to Taiwan to study two things:{" "}
              <strong>Chinese and computer science</strong>.
            </span></p>
            <p><span className="ink">Now I use both at work. I live in Taipei, and the screens I build are in Chinese.</span></p>
            <p><span className="ink">
              Next, I’d like to find out whether people <strong>decide better</strong> when a screen is open about what it
              doesn’t know.
            </span></p>
          </div>
          <div className="hobbies">
            <h3>Outside work</h3>
            <ul>{hobbies.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}

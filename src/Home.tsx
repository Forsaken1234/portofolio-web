import { Fragment, type CSSProperties } from "react";
import { FiArrowRight } from "react-icons/fi";
import Board from "./Board";
import Globe from "./Globe";
import { CV, GITHUB } from "./Layout";
import Picture from "./Picture";
import Showcase from "./Showcase";

// Plain words, with the two employers as links. Each word is its own element so it can light up on scroll.
type Word = string | [name: string, href: string, colour: string];
const statement: Word[] = [
  "At", ["Alpha Dining Group", "/alpha/", "gold"], "I build the software that helps restaurants hire, train, schedule and pay 700+ people. Before that, at",
  ["Tsaitung", "/tsaitung/", "green"], "I helped a vegetable supplier price 1,000+ products.",
];
const words = statement.flatMap<Word>((part) => (typeof part === "string" ? part.split(" ") : [part]));

const FULL = "(max-width: 860px) 130vw, 64vw";
const HALF = "(max-width: 860px) 92vw, 44vw";

// The same jobs, dates and facts as cv/cv.html, in the same order. Change both together. ** marks a result in bold.
type Job = { when: string; title: string; place: string; href?: string; colour?: string; did: string[] };
const jobs: Job[] = [
  {
    when: "March 2026 to now", title: "Associate full-\u2060stack engineer", place: "Alpha Dining Group", href: "/alpha/", colour: "gold",
    did: [
      "Cut about **three days** from monthly payroll for **700+ staff** by building the engine that handles shifts, leave, tax and insurance, as its main developer (**97%** of code changes).",
      "Cut the work of checking overtime by about **80%**. It used to take about a day, one record at a time; now the system finds it and sends it for approval.",
      "Helped HR **catch pay mistakes before payday**: the system flags missing or wrong data before pay is calculated, then locks what HR has confirmed.",
      "Took a company-wide training platform from early build to launch in **four months**, as its main developer (**90%** of code changes). HR now sees all progress in one place.",
      "Automated hiring contracts, with **500+** sent in about three months: an approved interview becomes a contract, goes to HR, then to the new hire to sign.",
      "Let HR change **21 attendance, overtime and bonus rules** without a developer.",
      "Showed stores **which guests became members** after a survey, and how soon.",
      "Automated the attendance and clock-in data sent to **BigQuery** for company reporting.",
      "Cut a payroll page’s database requests by **98%**, and wrote **2,500+ automated tests**.",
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
      "Helped restaurants solve about **80%** of common order problems without contacting support, going by their feedback, by building photo problem reports.",
      "Made late deliveries report themselves: the driver app opens a ticket when a driver is **over ten minutes** early or late.",
      "Cut the driver app’s build and reload times by **70%** in a two-week rebuild with the team.",
      "Built **order placing, card payments and records** in the restaurants’ ordering app.",
    ],
  },
  {
    when: "March to July 2024", title: "English teacher", place: "康耘補習班",
    did: ["Taught reading, writing, listening and speaking, and tracked each student’s progress."],
  },
];
const education: Job[] = [
  {
    when: "2021 to 2025", title: "BSc, Computer Science and Information Engineering", place: "National Taiwan University of Science and Technology",
    did: [
      "GPA **3.81** out of 4.3, and the EMI Outstanding Improvement Award.",
      "Courses include Research Methodology, Data Science, Multimedia Information Systems, Social Psychology and Software Engineering.",
    ],
  },
];
const skills = [
  ["Web and mobile", "TypeScript, React, Next.js, Tailwind CSS, Flutter"],
  ["Backend and data", "Python, FastAPI, Node.js, Express, PostgreSQL, MongoDB, Google Cloud, Docker"],
  ["Machine learning", "TensorFlow, scikit-learn, pandas"],
  ["Languages", "Indonesian (first language), English (IELTS Academic 7.0), Mandarin (TOCFL B1)"],
];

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
      <section className="hero">
        <Globe />
        <div className="wrap">
          <h1>
            <span>I build tools</span> <span>that help people</span> <span>make decisions.</span>
          </h1>
          <p>I’m Christopher, a full-stack engineer from Indonesia, working in Taipei.</p>
          <p className="actions">
            <a className="button" href="#work">See my work</a>
            <a className="button quiet" href={CV}>Download CV</a>
          </p>
        </div>
      </section>

    <div className="wrap">
      <section className="case" id="work" aria-label="Work">
        <h2 className="statement">
          {words.map((w, i) => (
            <Fragment key={i}>
              {typeof w === "string"
                ? <span style={{ "--i": i } as CSSProperties}>{w}</span>
                : <a href={w[1]} className={w[2]} style={{ "--i": i } as CSSProperties}>{w[0]}</a>}{" "}
            </Fragment>
          ))}
        </h2>
        <dl className="notes">
          <div><dt>Studied</dt><dd>Computer science, NTUST</dd></div>
          <div><dt>Speaks</dt><dd>Indonesian, English, Mandarin</dd></div>
          <div><dt>About the screens</dt><dd>Alpha’s board is a working model I made for this page, drawn like the real screens. The others are real, with invented names and numbers, and labels I translated from Chinese.</dd></div>
        </dl>
        <Showcase
          wide
          colour="gold"
          href="/alpha/"
          name="Alpha Dining Group"
          kind="Software for a restaurant group"
          story={[
            ["The problem", "Hiring, training, shifts and pay all depend on each other. A mistake in one place ends up on somebody’s payslip."],
            ["My part", "I wrote most of the payroll engine, and took the training platform live. I also automated contracts for new staff, and build shift planning, overtime and guest surveys with the team."],
            ["The result", "Monthly payroll takes about three days less, and checking overtime takes about 80% less work. An approved interview now becomes a contract by itself."],
          ]}
          tech={["TypeScript", "React", "Next.js", "Tailwind CSS", "React Query", "Python", "FastAPI", "PostgreSQL", "Google Cloud"]}
          live={<Board />}
        >
          I help build the software that <strong>hires, trains, schedules and pays</strong> more than 700 restaurant staff.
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
            ["The result", "Going by user feedback, pricing by hand takes about 70% less work, and customers solve about 80% of common order problems themselves."],
          ]}
          tech={["TypeScript", "React", "Next.js", "Python", "FastAPI", "MongoDB", "React Query", "Chakra UI"]}
          picture={<>
            <Picture name="ts-purchasing" w={2880} h={1920} alt="" sizes={FULL} />
            <Picture name="driver-1" w={780} h={1600} alt="" sizes="(max-width: 860px) 40vw, 20vw" phone />
          </>}
        >
          I helped build the tools staff use to <strong>buy, price and deliver</strong> vegetables to restaurants every day.
        </Showcase>
      </section>

      <section className="others">
        <h2>Other projects</h2>
        <div className="shows">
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

      <section className="resume" id="about">
        <div className="intro-row">
          <h2>About me</h2>
          <p className="aim">
            I’m interested in what happens when a screen shows its own gaps. If people can see what a number leaves out,
            do they decide better? <strong>That’s what I’d like to study next.</strong>
          </p>
        </div>
        <div className="heading-row">
          <h2>Experience</h2>
          <a className="view" href={CV}>Read my full CV <FiArrowRight aria-hidden="true" /></a>
        </div>
        <Jobs items={jobs} />
        <h2>Education</h2>
        <Jobs items={education} />
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </section>
    </div>
    </>
  );
}

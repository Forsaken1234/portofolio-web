import Compare from "./Compare";
import Decisions from "./Decisions";
import Forecast from "./Forecast";
import Globe from "./Globe";
import { CV, GITHUB } from "./Layout";
import Listings from "./Listings";
import Picture from "./Picture";
import Showcase from "./Showcase";
import Strip from "./Strip";

const HALF = "(max-width: 860px) 92vw, 44vw";

const jobs = [
  { when: "March 2026 to now", title: "Associate full-\u2060stack engineer", place: "Alpha Brothmaster", did: [] },
  {
    when: "August 2025 to February 2026",
    title: "Full-stack engineer",
    place: "Tsaitung (菜蟲農食), Taipei",
    did: [
      "Built the pricing service and its screen for more than 1,000 products. Staff told us it cut manual pricing work by about 70%.",
      "Added sales analytics, from the API to the charts.",
      "Showed buyers the breakdown behind each amount they need to buy.",
    ],
  },
  {
    when: "July 2024 to July 2025",
    title: "Front-end engineer intern",
    place: "Tsaitung (菜蟲農食), Taipei",
    did: [
      "Built much of the restaurant ordering app: orders, card payments and records.",
      "Built problem reporting, which let customers solve about 80% of common issues themselves, going by their feedback.",
      "Built the driver app’s delivery steps and much of the supplier purchasing screen.",
    ],
  },
  {
    when: "March to July 2024",
    title: "English teacher",
    place: "康耘補習班, Taipei",
    did: ["Taught reading, writing, listening and speaking, and tracked each student’s progress."],
  },
];

const facts = [
  ["Now", "Associate full-stack engineer, Alpha Brothmaster"],
  ["Before", "Tsaitung, 2024 to 2026"],
  ["Studied", "Computer science, NTUST"],
  ["Speaks", "Indonesian, English, Mandarin"],
];

const skills = [
  ["Front end", "TypeScript, React, Next.js, React Query, Chakra UI, Material UI, Tailwind CSS"],
  ["Back end and data", "Python, FastAPI, Node.js, MongoDB, PostgreSQL, Google Cloud, Docker"],
  ["Machine learning", "TensorFlow, TensorFlow.js, scikit-learn"],
];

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

      <dl className="wrap facts">
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      <section className="case" id="experience">
        <div className="wrap">
          <h2>Experience</h2>
          <ol className="jobs">
            {jobs.map((j) => (
              <li key={j.when}>
                <p className="when">{j.when}</p>
                <div>
                  <h3>{j.title}</h3>
                  <p className="meta">{j.place}</p>
                </div>
                {j.did.length > 0 && (
                  <ul className="points">
                    {j.did.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="case" id="work">
        <div className="wrap">
          <h2>Work</h2>
          <div className="shows">
            <Showcase
              colour="green"
              href="/tsaitung/"
              name="Tsaitung"
              kind="Software for a fresh produce supplier"
              story={[
                ["The problem", "Fresh produce spoils. Buy too much and it’s thrown away; buy too little and a restaurant goes without."],
                ["My part", "I built the service and screen that price more than 1,000 products. With the team, I built much of the purchasing screen, where buyers can change any suggested amount, and the delivery steps drivers follow."],
                ["The result", "Going by user feedback, pricing by hand takes about 70% less work, and customers solve about 80% of common order problems themselves."],
                ["What I learned", "My first sum for the cost of waste was wrong, and the same mistake sat in two places. A calculation that important should live in one."],
              ]}
              demo={<Decisions />}
              tryLabel="Try being the buyer"
              note="The prices, amounts and suppliers shown are invented."
              tech={["TypeScript", "React", "Next.js", "Python", "FastAPI", "MongoDB", "React Query", "Chakra UI"]}
              picture={<>
                <Picture name="ts-pricing" w={3360} h={1700} alt="" sizes={HALF} />
                <Picture name="ts-purchasing" w={2880} h={1920} alt="" sizes={HALF} />
              </>}
            >
              Tsaitung supplies vegetables to restaurants. I helped build the tools its staff use to{" "}
              <strong>buy, price and deliver</strong> them every day.
            </Showcase>

            <Showcase
              colour="indigo"
              href="/jift/"
              name="JIFT"
              kind="Household finance app"
              code={`${GITHUB}/smart-productivity`}
              story={[
                ["The problem", "A list of past spending doesn’t tell a household what next month will cost."],
                ["My part", "I built a budget tracker with weekly, monthly and yearly charts, alerts for expensive periods, and a model that learns from the household’s own records inside the browser."],
                ["Its limit", "It needs more than six months of records before it can estimate anything, so a new household gets no help at first."],
              ]}
              demo={<Forecast />}
              tryLabel="Try a forecast"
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
                ["The question", "Can a change too small to notice fool a model that sorts malware by how it looks as an image?"],
                ["What I found", "Yes. The model got 33 of 40 images right before the attack, and 4 of 40 after it."],
                ["Its limit", "It’s a small test with 40 images. I retrained the model on attacked images, but haven’t yet tested that version against the attack."],
              ]}
              demo={<Compare />}
              tech={["Python", "TensorFlow", "Keras", "OpenCV", "scikit-learn", "NumPy"]}
            >
              The two halves of this picture <strong>look the same to us</strong>. To the model, they are{" "}
              <strong>different kinds of malware</strong>.
            </Showcase>

            <Showcase
              colour="coral"
              href="/photobooth/"
              name="PhotoboothCS"
              kind="A photo booth in the browser"
              code={`${GITHUB}/photobox-web`}
              story={[
                ["The problem", "On iPhones, the camera preview didn’t keep the landscape shape that the photo strip needed."],
                ["My part", "I built the camera, photo capture and download. I first tried rotating the video, then replaced that with a fixed frame that works the same everywhere. A collaborator led the design."],
                ["What we chose", "Photos are never uploaded. Everything happens in the visitor’s own browser."],
              ]}
              demo={<Strip />}
              tryLabel="Try taking photos"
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
              colour="gold"
              href="/ardell/"
              name="Ardell Estate"
              kind="Property listings"
              code="https://github.com/Christopheryu29/mern-realEstate-web"
              story={[
                ["The idea", "People can list a home with photos, or search for one to rent or buy."],
                ["How it works", "Visitors filter by parking, furniture or offers, sort by price, then write to the owner. Only the owner can change or delete a listing."],
                ["What I’d fix", "The form asks for bedrooms, but the database never saved them, so homes showed “undefined bed”. I would test one listing from the form to the page."],
              ]}
              demo={<Listings />}
              tryLabel="Try a search"
              note="The homes and prices shown are invented."
              tech={["React", "Node.js", "Express", "MongoDB", "Firebase", "Redux Toolkit", "Tailwind CSS"]}
              picture={<Picture name="ardell-search" w={1684} h={1300} alt="" sizes={HALF} />}
            >
              A website to <strong>list, search and ask about homes</strong>, with its own accounts, server and
              database.
            </Showcase>
          </div>
        </div>
      </section>

      <section className="case" id="about">
        <div className="wrap side">
          <div>
            <h2>About</h2>
            <p className="lead">
              I’m from North Sumatra, Indonesia. I moved to Taiwan in 2021 to study computer science, and stayed to work.
            </p>
            <p className="actions">
              <a className="button quiet" href={CV}>Full CV</a>
            </p>
          </div>
          <ul className="rows">
            <li>
              <span>Education</span>
              <div>
                <h3>BSc, Computer Science and Information Engineering</h3>
                <p className="meta">National Taiwan University of Science and Technology, 2021 to 2025. GPA 3.81 out of 4.3</p>
              </div>
            </li>
            <li>
              <span>Languages</span>
              <p>Indonesian (first language), English (IELTS 7.0), Mandarin (TOCFL B1)</p>
            </li>
            {skills.map(([k, v]) => (
              <li key={k}>
                <span>{k}</span>
                <p>{v}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
